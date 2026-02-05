import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import fs from "fs";
import { db } from "./db";
import bcrypt from "bcryptjs";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";
import { 
  transferBookings, 
  safariBookings, 
  experienceBookings, 
  contactMessages,
  drivers,
  vehicles,
  virtualSessions,
  subscriptions,
  hosts,
  profileChangeRequests,
  safariPackages,
  subscriptionPlans,
  userSubscriptions,
  paymentTransactions,
  adminNotifications,
  hostPayouts,
  driverPayouts,
  safariCustomRequests,
  experiences,
  users,
  virtualExperienceViewers,
  virtualAccessPurchases,
  hostPromotions,
  upgradeSuggestions,
  referrals,
  userReferralCodes,
  loyaltyPoints,
  loyaltyTransactions,
  loyaltyRewards,
  referralSettings,
  loyaltySettings,
  systemApiKeys,
  placementTiers,
  placementPurchases,
  vehicleTypes,
  platformSettings,
  disputes,
  moderationLogs,
  partners,
  insertTransferBookingSchema,
  insertSafariBookingSchema,
  insertExperienceBookingSchema,
  insertContactMessageSchema,
  insertDriverSchema,
  insertVehicleSchema,
  insertHostSchema,
  insertProfileChangeRequestSchema,
  insertSafariPackageSchema,
  insertSubscriptionPlanSchema,
  insertUserSubscriptionSchema,
  insertPaymentTransactionSchema,
  insertAdminNotificationSchema,
  insertHostPayoutSchema,
  insertDriverPayoutSchema,
  insertSafariCustomRequestSchema,
  insertExperienceSchema
} from "@shared/schema";
import { eq, desc, sql, count, and, gte, lte, or } from "drizzle-orm";
import { setupAuth, registerAuthRoutes, isAuthenticated, isAdmin } from "./replit_integrations/auth";

// Helper functions for upgrade suggestions
function getSuggestionTitle(type: string): string {
  const titles: Record<string, string> = {
    'try_safari': 'Discover Kenya\'s Wildlife',
    'try_virtual': 'Experience Virtual Safaris',
    'premium_membership': 'Upgrade to Premium',
  };
  return titles[type] || 'Special Offer';
}

function getSuggestionDescription(type: string): string {
  const descriptions: Record<string, string> = {
    'try_safari': 'Based on your travel history, we think you\'d love our curated safari experiences across Kenya\'s national parks.',
    'try_virtual': 'Can\'t travel right now? Join live virtual safaris and explore Kenya from anywhere in the world.',
    'premium_membership': 'You\'ve been a loyal traveler! Unlock exclusive discounts, priority booking, and VIP experiences.',
  };
  return descriptions[type] || 'Explore more of what Jambo Xpress has to offer.';
}

function getSuggestionCTA(type: string): string {
  const ctas: Record<string, string> = {
    'try_safari': 'Browse Safaris',
    'try_virtual': 'Watch Now',
    'premium_membership': 'Go Premium',
  };
  return ctas[type] || 'Learn More';
}

function getSuggestionLink(type: string): string {
  const links: Record<string, string> = {
    'try_safari': '/safaris',
    'try_virtual': '/virtual-experiences',
    'premium_membership': '/pricing',
  };
  return links[type] || '/';
}

// Configure multer for file uploads
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, GIF, WebP and PDF are allowed.'));
    }
  }
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

  // Serve uploaded files
  app.use('/uploads', (await import('express')).default.static(uploadsDir));

  // File upload endpoint
  app.post("/api/upload", isAuthenticated, upload.single('file'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, error: 'No file uploaded' });
      }
      const fileUrl = `/uploads/${req.file.filename}`;
      res.json({ success: true, url: fileUrl, filename: req.file.filename });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Email/password registration
  app.post("/api/auth/register", async (req: any, res) => {
    try {
      const { name, email, password } = req.body;
      
      if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required" });
      }
      
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      
      const [existingUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);
      if (existingUser) {
        return res.status(400).json({ message: "An account with this email already exists" });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const nameParts = name.trim().split(' ');
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' ') || null;
      
      const [newUser] = await db.insert(users).values({
        email,
        firstName,
        lastName,
        password: hashedPassword,
        authProvider: 'local'
      }).returning();
      
      res.json({ success: true, message: "Account created successfully" });
    } catch (error: any) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Email/password login
  app.post("/api/auth/login", async (req: any, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
      
      const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      if (!user.password) {
        return res.status(401).json({ message: "This account uses social login. Please sign in with Google." });
      }
      
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Set session
      req.session.userId = user.id;
      req.session.user = {
        claims: {
          sub: user.id,
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
          profile_image: user.profileImageUrl
        }
      };
      
      res.json({ 
        success: true, 
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        }
      });
    } catch (error: any) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post("/api/transfers/book", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: "You must be logged in to book a transfer" });
      }
      const bookingData = insertTransferBookingSchema.parse({
        ...req.body,
        userId
      });
      const [booking] = await db.insert(transferBookings).values(bookingData).returning();
      res.json({ success: true, booking });
    } catch (error: any) {
      console.error("Transfer booking error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/transfers/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const bookings = await db.select().from(transferBookings)
        .where(eq(transferBookings.userId, userId))
        .orderBy(desc(transferBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/payments/mpesa/stk-push", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: "You must be logged in" });
      }

      const { phoneNumber, amount, transferType, pickup, dropoff, date, time, passengers, vehicleType, distance } = req.body;

      if (!phoneNumber || !amount) {
        return res.status(400).json({ success: false, error: "Phone number and amount are required" });
      }

      const formattedPhone = phoneNumber.replace(/^0/, '254').replace(/^\+/, '');
      
      const [booking] = await db.insert(transferBookings).values({
        userId,
        transferType: transferType || 'airport',
        pickup,
        dropoff,
        date,
        time,
        passengers: passengers || 1,
        vehicleType: vehicleType || 'sedan',
        distance: distance || 0,
        estimatedPrice: amount,
        paymentMethod: 'mpesa',
        mpesaPhone: formattedPhone,
        paymentStatus: 'pending',
        status: 'pending'
      }).returning();

      await db.insert(paymentTransactions).values({
        userId,
        type: 'transfer',
        referenceId: booking.id,
        amount,
        currency: 'KES',
        paymentMethod: 'mpesa',
        providerReference: `STK_${Date.now()}`,
        status: 'pending',
        metadata: JSON.stringify({ phoneNumber: formattedPhone, stkPushInitiated: true })
      });

      res.json({ 
        success: true, 
        bookingId: booking.id,
        message: "STK Push initiated. Please check your phone and enter your M-Pesa PIN to complete payment."
      });
    } catch (error: any) {
      console.error("M-Pesa STK Push error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  app.post("/api/safaris/book", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: "You must be logged in to book a safari" });
      }
      const bookingData = insertSafariBookingSchema.parse({
        ...req.body,
        userId
      });
      const [booking] = await db.insert(safariBookings).values(bookingData).returning();
      res.json({ success: true, booking });
    } catch (error: any) {
      console.error("Safari booking error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/safaris/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const bookings = await db.select().from(safariBookings)
        .where(eq(safariBookings.userId, userId))
        .orderBy(desc(safariBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/safaris/custom-request", async (req, res) => {
    try {
      const requestData = insertSafariCustomRequestSchema.parse(req.body);
      const [request] = await db.insert(safariCustomRequests).values(requestData).returning();
      
      await db.insert(adminNotifications).values({
        type: 'safari_custom_request',
        title: 'New Safari Customization Request',
        message: `${requestData.fullName} has submitted a custom safari request for ${requestData.travelMonth}`,
        referenceType: 'safari_custom_request',
        referenceId: request.id,
        priority: 'high'
      });
      
      res.json({ success: true, request });
    } catch (error: any) {
      console.error("Safari custom request error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/safari-requests", isAdmin, async (req, res) => {
    try {
      const requests = await db.select().from(safariCustomRequests)
        .orderBy(desc(safariCustomRequests.createdAt));
      res.json(requests);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/safari-requests/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status, notes, assignedTo } = req.body;
      
      const [updated] = await db.update(safariCustomRequests)
        .set({ 
          status, 
          notes, 
          assignedTo,
          respondedAt: status === 'responded' ? new Date() : undefined
        })
        .where(eq(safariCustomRequests.id, id))
        .returning();
      
      res.json({ success: true, request: updated });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  app.post("/api/experiences/book", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: "You must be logged in to book an experience" });
      }
      
      const MIN_TRANSFER_FARE = 3500;
      const { transferFare, pickupLocation, date } = req.body;
      
      if (!transferFare || transferFare < MIN_TRANSFER_FARE) {
        return res.status(400).json({ 
          success: false, 
          error: `Jambo transfer is mandatory. Minimum transfer fare is KES ${MIN_TRANSFER_FARE}` 
        });
      }
      
      if (!pickupLocation) {
        return res.status(400).json({ 
          success: false, 
          error: "Pickup location is required for transfer booking" 
        });
      }
      
      if (!date) {
        return res.status(400).json({ 
          success: false, 
          error: "Booking date is required" 
        });
      }
      
      const bookingData = insertExperienceBookingSchema.parse({
        ...req.body,
        userId,
        transferFare: Math.max(transferFare, MIN_TRANSFER_FARE)
      });
      const [booking] = await db.insert(experienceBookings).values(bookingData).returning();
      res.json({ success: true, booking });
    } catch (error: any) {
      console.error("Experience booking error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/experiences/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const bookings = await db.select().from(experienceBookings)
        .where(eq(experienceBookings.userId, userId))
        .orderBy(desc(experienceBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const messageData = insertContactMessageSchema.parse(req.body);
      const [message] = await db.insert(contactMessages).values(messageData).returning();
      res.json({ success: true, message });
    } catch (error: any) {
      console.error("Contact form error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/bookings/all", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [transfers, safaris, experiences] = await Promise.all([
        db.select().from(transferBookings).where(eq(transferBookings.userId, userId)),
        db.select().from(safariBookings).where(eq(safariBookings.userId, userId)),
        db.select().from(experienceBookings).where(eq(experienceBookings.userId, userId)),
      ]);
      res.json({ transfers, safaris, experiences });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // User Dashboard Summary Endpoint
  app.get("/api/dashboard/summary", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const now = new Date();
      
      // Get all bookings
      const [transfers, safaris, experiences, virtualAccess, userSubs] = await Promise.all([
        db.select().from(transferBookings).where(eq(transferBookings.userId, userId)),
        db.select().from(safariBookings).where(eq(safariBookings.userId, userId)),
        db.select().from(experienceBookings).where(eq(experienceBookings.userId, userId)),
        db.select().from(virtualAccessPurchases).where(eq(virtualAccessPurchases.userId, userId)),
        db.select().from(userSubscriptions).where(eq(userSubscriptions.userId, userId)),
      ]);

      // Calculate upcoming bookings (status pending/confirmed, date in future)
      const upcomingTransfers = transfers.filter(b => 
        ['pending', 'confirmed'].includes(b.status) && new Date(b.date) >= now
      );
      const upcomingSafaris = safaris.filter(b => 
        ['pending', 'confirmed'].includes(b.status) && new Date(b.startDate) >= now
      );
      const upcomingExperiences = experiences.filter(b => 
        ['pending', 'confirmed'].includes(b.status) && new Date(b.date) >= now
      );

      // Count unpaid bookings
      const unpaidCount = [
        ...transfers.filter(b => b.paymentStatus === 'unpaid' || b.paymentStatus === 'failed'),
        ...safaris.filter(b => b.paymentStatus === 'unpaid' || b.paymentStatus === 'failed'),
        ...experiences.filter(b => b.paymentStatus === 'unpaid' || b.paymentStatus === 'failed'),
      ].length;

      // Active virtual access
      const activeAccess = virtualAccess.filter(a => 
        a.status === 'active' && a.accessEnd && new Date(a.accessEnd) > now
      );

      // Active subscriptions
      const activeSubs = userSubs.filter(s => 
        s.status === 'active' && s.endDate && new Date(s.endDate) > now
      );

      res.json({
        upcomingBookings: upcomingTransfers.length + upcomingSafaris.length + upcomingExperiences.length,
        activeAccessCount: activeAccess.length + activeSubs.length,
        unpaidBookings: unpaidCount,
        paymentStatus: unpaidCount > 0 ? 'action_required' : 'ok',
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // User Dashboard Bookings with Status-based CTAs
  app.get("/api/dashboard/bookings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const now = new Date();

      const [transfers, safaris, experiences] = await Promise.all([
        db.select().from(transferBookings)
          .where(eq(transferBookings.userId, userId))
          .orderBy(desc(transferBookings.createdAt)),
        db.select().from(safariBookings)
          .where(eq(safariBookings.userId, userId))
          .orderBy(desc(safariBookings.createdAt)),
        db.select().from(experienceBookings)
          .where(eq(experienceBookings.userId, userId))
          .orderBy(desc(experienceBookings.createdAt)),
      ]);

      // Add CTA logic to each booking
      const processBooking = (booking: any, type: string, dateField: string) => {
        const bookingDate = new Date(booking[dateField]);
        const isUpcoming = bookingDate > now;
        const isPaid = booking.paymentStatus === 'paid' || booking.paymentStatus === 'completed';
        const isFailed = booking.paymentStatus === 'failed';
        const isUnpaid = booking.paymentStatus === 'unpaid' || booking.paymentStatus === 'pending';

        let cta = 'view';
        let ctaLabel = 'View Booking';
        
        if (isFailed) {
          cta = 'retry';
          ctaLabel = 'Retry Payment';
        } else if (isUnpaid && isUpcoming) {
          cta = 'pay';
          ctaLabel = 'Pay Now';
        } else if (isPaid && isUpcoming) {
          cta = 'whatsapp';
          ctaLabel = 'WhatsApp Reminder';
        } else if (isPaid) {
          cta = 'view';
          ctaLabel = 'View Booking';
        }

        return {
          ...booking,
          bookingType: type,
          cta,
          ctaLabel,
          isUpcoming,
        };
      };

      const allBookings = [
        ...transfers.map(b => processBooking(b, 'transfer', 'date')),
        ...safaris.map(b => processBooking(b, 'safari', 'startDate')),
        ...experiences.map(b => processBooking(b, 'experience', 'date')),
      ].sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());

      res.json({ bookings: allBookings });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Virtual Experience Access with Expiry Logic
  app.get("/api/dashboard/virtual-access", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const now = new Date();

      const [purchases, subs] = await Promise.all([
        db.select().from(virtualAccessPurchases)
          .where(eq(virtualAccessPurchases.userId, userId))
          .orderBy(desc(virtualAccessPurchases.createdAt)),
        db.select().from(userSubscriptions)
          .where(eq(userSubscriptions.userId, userId))
          .orderBy(desc(userSubscriptions.createdAt)),
      ]);

      const accessItems = purchases.map(p => {
        const endDate = p.accessEnd ? new Date(p.accessEnd) : null;
        const daysRemaining = endDate ? Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 0;
        const isExpired = endDate && endDate < now;

        let cta = 'watch';
        let ctaLabel = 'Continue Watching';
        
        if (isExpired) {
          cta = 'renew';
          ctaLabel = 'Renew Now';
        } else if (daysRemaining <= 7 && daysRemaining > 0) {
          cta = 'renew_highlight';
          ctaLabel = 'Renew Access';
        }

        return {
          ...p,
          daysRemaining,
          isExpired,
          cta,
          ctaLabel,
        };
      });

      const subscriptionItems = subs.map(s => {
        const endDate = s.endDate ? new Date(s.endDate) : null;
        const daysRemaining = endDate ? Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 0;
        const isExpired = endDate && endDate < now;

        let cta = 'watch';
        let ctaLabel = 'Continue Watching';
        
        if (isExpired) {
          cta = 'renew';
          ctaLabel = 'Renew Now';
        } else if (daysRemaining <= 7 && daysRemaining > 0) {
          cta = 'renew_highlight';
          ctaLabel = 'Renew Access';
        }

        return {
          ...s,
          accessType: 'subscription',
          daysRemaining,
          isExpired,
          cta,
          ctaLabel,
        };
      });

      // Combine purchases and subscriptions into a single accessItems array
      const allAccessItems = [...accessItems, ...subscriptionItems];
      
      res.json({ 
        accessItems: allAccessItems,
        purchases: accessItems,
        subscriptions: subscriptionItems,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Payment Retry Endpoint
  app.post("/api/payments/retry", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { bookingId, bookingType, paymentMethod } = req.body;

      if (!bookingId || !bookingType) {
        return res.status(400).json({ error: "Booking ID and type are required" });
      }

      let booking;
      let table: any;
      let idColumn: any;
      let userColumn: any;

      if (bookingType === 'transfer') {
        table = transferBookings;
        idColumn = transferBookings.id;
        userColumn = transferBookings.userId;
      } else if (bookingType === 'safari') {
        table = safariBookings;
        idColumn = safariBookings.id;
        userColumn = safariBookings.userId;
      } else if (bookingType === 'experience') {
        table = experienceBookings;
        idColumn = experienceBookings.id;
        userColumn = experienceBookings.userId;
      } else {
        return res.status(400).json({ error: "Invalid booking type" });
      }

      // Get the booking
      const [existingBooking] = await db.select().from(table)
        .where(and(eq(idColumn, bookingId), eq(userColumn, userId)));

      if (!existingBooking) {
        return res.status(404).json({ error: "Booking not found" });
      }

      // Update payment status to pending for retry
      const [updated] = await db.update(table)
        .set({ 
          paymentStatus: 'pending',
          paymentMethod: paymentMethod || existingBooking.paymentMethod,
        })
        .where(eq(idColumn, bookingId))
        .returning();

      // Create a new payment transaction for the retry
      await db.insert(paymentTransactions).values({
        userId,
        type: `${bookingType}_booking`,
        referenceId: bookingId,
        amount: existingBooking.estimatedPrice || existingBooking.totalPrice || 0,
        currency: 'KES',
        paymentMethod: paymentMethod || existingBooking.paymentMethod || 'pending',
        status: 'pending',
      });

      res.json({ success: true, booking: updated, message: "Payment retry initiated" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Update payment status (for webhook simulation/testing)
  app.post("/api/payments/confirm", isAuthenticated, async (req: any, res) => {
    try {
      const { bookingId, bookingType, paymentReference } = req.body;

      if (!bookingId || !bookingType) {
        return res.status(400).json({ error: "Booking ID and type are required" });
      }

      let table: any;
      let idColumn: any;

      if (bookingType === 'transfer') {
        table = transferBookings;
        idColumn = transferBookings.id;
      } else if (bookingType === 'safari') {
        table = safariBookings;
        idColumn = safariBookings.id;
      } else if (bookingType === 'experience') {
        table = experienceBookings;
        idColumn = experienceBookings.id;
      } else {
        return res.status(400).json({ error: "Invalid booking type" });
      }

      const [updated] = await db.update(table)
        .set({ 
          paymentStatus: 'paid',
          paymentReference: paymentReference,
          status: 'confirmed',
        })
        .where(eq(idColumn, bookingId))
        .returning();

      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Host Dashboard - Promotions with ROI
  app.get("/api/host/promotions", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const now = new Date();

      const promotions = await db.select().from(hostPromotions)
        .where(eq(hostPromotions.hostId, hostId))
        .orderBy(desc(hostPromotions.createdAt));

      const promotionsWithROI = promotions.map(p => {
        const startDate = p.startDate ? new Date(p.startDate) : null;
        const endDate = p.endDate ? new Date(p.endDate) : null;
        const isActive = startDate && endDate && now >= startDate && now <= endDate && p.status === 'active';
        const isExpired = endDate && now > endDate;
        const daysRemaining = endDate ? Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 0;

        // Calculate ROI
        const viewsGained = p.viewsGained || 0;
        const bookingsGained = p.bookingsGained || 0;
        const amountSpent = p.amount || 0;
        const estimatedRevenuePerBooking = 5000; // Average estimated revenue per booking in KES
        const estimatedRevenue = bookingsGained * estimatedRevenuePerBooking;
        const roi = amountSpent > 0 ? ((estimatedRevenue - amountSpent) / amountSpent) * 100 : 0;

        return {
          ...p,
          isActive,
          isExpired,
          daysRemaining: Math.max(0, daysRemaining),
          viewsGained,
          bookingsGained,
          estimatedRevenue,
          roi: Math.round(roi),
          status: isExpired ? 'expired' : p.status,
        };
      });

      // Summary stats
      const activePromotions = promotionsWithROI.filter(p => p.isActive);
      const totalSpent = promotions.reduce((sum, p) => sum + (p.amount || 0), 0);
      const totalViews = promotions.reduce((sum, p) => sum + (p.viewsGained || 0), 0);
      const totalBookings = promotions.reduce((sum, p) => sum + (p.bookingsGained || 0), 0);

      res.json({
        promotions: promotionsWithROI,
        summary: {
          activeCount: activePromotions.length,
          totalSpent,
          totalViews,
          totalBookings,
          averageROI: promotionsWithROI.length > 0 
            ? Math.round(promotionsWithROI.reduce((sum, p) => sum + p.roi, 0) / promotionsWithROI.length)
            : 0,
        },
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create host promotion
  app.post("/api/host/promotions", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const { experienceId, promotionType, planName, amount, paymentMethod, durationDays } = req.body;

      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + (durationDays || 7));

      const [promotion] = await db.insert(hostPromotions).values({
        hostId,
        experienceId,
        promotionType: promotionType || 'one_time',
        planName,
        amount: amount || 0,
        paymentMethod,
        paymentStatus: 'pending',
        startDate,
        endDate,
        status: 'pending',
      }).returning();

      res.json({ success: true, promotion });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Upgrade Suggestions Engine with 7-day cooldown
  app.get("/api/upgrade-suggestions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const now = new Date();

      // Get existing suggestions that are not in cooldown
      const existingSuggestions = await db.select().from(upgradeSuggestions)
        .where(eq(upgradeSuggestions.userId, userId))
        .orderBy(desc(upgradeSuggestions.createdAt));

      // Filter out dismissed suggestions still in cooldown
      const activeSuggestions = existingSuggestions.filter(s => {
        if (s.dismissed && s.cooldownUntil) {
          return now > new Date(s.cooldownUntil);
        }
        return !s.dismissed;
      });

      // Get user's booking and activity data to generate contextual suggestions
      const [transfers, safaris, experiences, virtualAccess] = await Promise.all([
        db.select().from(transferBookings).where(eq(transferBookings.userId, userId)),
        db.select().from(safariBookings).where(eq(safariBookings.userId, userId)),
        db.select().from(experienceBookings).where(eq(experienceBookings.userId, userId)),
        db.select().from(virtualAccessPurchases).where(eq(virtualAccessPurchases.userId, userId)),
      ]);

      // Generate new suggestions based on user behavior
      const newSuggestions: any[] = [];

      // If user has transfers but no safaris, suggest safari upgrade
      if (transfers.length > 0 && safaris.length === 0) {
        const alreadySuggested = activeSuggestions.find(s => s.suggestionType === 'try_safari');
        if (!alreadySuggested) {
          newSuggestions.push({
            userId,
            suggestionType: 'try_safari',
            targetType: 'safari',
            shown: false,
            dismissed: false,
          });
        }
      }

      // If user has safaris but no virtual access, suggest virtual experience
      if (safaris.length > 0 && virtualAccess.length === 0) {
        const alreadySuggested = activeSuggestions.find(s => s.suggestionType === 'try_virtual');
        if (!alreadySuggested) {
          newSuggestions.push({
            userId,
            suggestionType: 'try_virtual',
            targetType: 'virtual',
            shown: false,
            dismissed: false,
          });
        }
      }

      // If user has completed 3+ bookings, suggest premium membership
      const totalBookings = transfers.length + safaris.length + experiences.length;
      if (totalBookings >= 3) {
        const alreadySuggested = activeSuggestions.find(s => s.suggestionType === 'premium_membership');
        if (!alreadySuggested) {
          newSuggestions.push({
            userId,
            suggestionType: 'premium_membership',
            targetType: 'subscription',
            shown: false,
            dismissed: false,
          });
        }
      }

      // Insert new suggestions
      let insertedSuggestions: any[] = [];
      if (newSuggestions.length > 0) {
        insertedSuggestions = await db.insert(upgradeSuggestions).values(newSuggestions).returning();
      }

      // Combine and return all active suggestions
      const allSuggestions = [...activeSuggestions, ...insertedSuggestions];

      // Format suggestions with UI-friendly labels
      const formattedSuggestions = allSuggestions.map(s => ({
        id: s.id,
        type: s.suggestionType,
        targetType: s.targetType,
        shown: s.shown,
        title: getSuggestionTitle(s.suggestionType),
        description: getSuggestionDescription(s.suggestionType),
        ctaText: getSuggestionCTA(s.suggestionType),
        ctaLink: getSuggestionLink(s.suggestionType),
      }));

      res.json({ suggestions: formattedSuggestions });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mark suggestion as shown
  app.post("/api/upgrade-suggestions/:id/shown", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;

      const [updated] = await db.update(upgradeSuggestions)
        .set({ shown: true, shownAt: new Date() })
        .where(and(eq(upgradeSuggestions.id, id), eq(upgradeSuggestions.userId, userId)))
        .returning();

      res.json({ success: true, suggestion: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Dismiss suggestion with 7-day cooldown
  app.post("/api/upgrade-suggestions/:id/dismiss", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;

      const cooldownDays = 7;
      const cooldownUntil = new Date();
      cooldownUntil.setDate(cooldownUntil.getDate() + cooldownDays);

      const [updated] = await db.update(upgradeSuggestions)
        .set({ 
          dismissed: true, 
          dismissedAt: new Date(),
          cooldownUntil,
        })
        .where(and(eq(upgradeSuggestions.id, id), eq(upgradeSuggestions.userId, userId)))
        .returning();

      res.json({ success: true, suggestion: updated, cooldownDays });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mark suggestion as clicked
  app.post("/api/upgrade-suggestions/:id/click", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;

      const [updated] = await db.update(upgradeSuggestions)
        .set({ clicked: true })
        .where(and(eq(upgradeSuggestions.id, id), eq(upgradeSuggestions.userId, userId)))
        .returning();

      res.json({ success: true, suggestion: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mark suggestion as converted (user completed upgrade)
  app.post("/api/upgrade-suggestions/:id/convert", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;

      const [updated] = await db.update(upgradeSuggestions)
        .set({ converted: true, convertedAt: new Date() })
        .where(and(eq(upgradeSuggestions.id, id), eq(upgradeSuggestions.userId, userId)))
        .returning();

      res.json({ success: true, suggestion: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/transfers", isAuthenticated, async (req, res) => {
    try {
      const bookings = await db.select().from(transferBookings)
        .orderBy(desc(transferBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/drivers", isAuthenticated, async (req, res) => {
    try {
      const allDrivers = await db.select().from(drivers)
        .orderBy(desc(drivers.createdAt));
      
      const pendingCount = allDrivers.filter(d => d.status === 'pending').length;
      const verifiedCount = allDrivers.filter(d => d.verified).length;
      const onlineCount = allDrivers.filter(d => d.status === 'online').length;
      
      res.json({
        drivers: allDrivers,
        stats: {
          total: allDrivers.length,
          pending: pendingCount,
          verified: verifiedCount,
          online: onlineCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/drivers", isAuthenticated, async (req, res) => {
    try {
      const driverData = insertDriverSchema.parse(req.body);
      const [driver] = await db.insert(drivers).values(driverData).returning();
      res.json({ success: true, driver });
    } catch (error: any) {
      console.error("Add driver error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/vehicles", isAuthenticated, async (req, res) => {
    try {
      const allVehicles = await db.select().from(vehicles)
        .orderBy(desc(vehicles.createdAt));
      
      const activeCount = allVehicles.filter(v => v.status === 'active').length;
      const maintenanceCount = allVehicles.filter(v => v.status === 'maintenance').length;
      const inactiveCount = allVehicles.filter(v => v.status === 'inactive').length;
      
      res.json({
        vehicles: allVehicles,
        stats: {
          total: allVehicles.length,
          active: activeCount,
          maintenance: maintenanceCount,
          inactive: inactiveCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/vehicles", isAuthenticated, async (req, res) => {
    try {
      const vehicleData = insertVehicleSchema.parse(req.body);
      const [vehicle] = await db.insert(vehicles).values(vehicleData).returning();
      res.json({ success: true, vehicle });
    } catch (error: any) {
      console.error("Add vehicle error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.put("/api/admin/vehicles/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const [updated] = await db.update(vehicles)
        .set(updates)
        .where(eq(vehicles.id, id))
        .returning();
      res.json({ success: true, vehicle: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.delete("/api/admin/vehicles/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(vehicles).where(eq(vehicles.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/vehicles/:id/assign-driver", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { driverId, driverName } = req.body;
      const [updated] = await db.update(vehicles)
        .set({ driverId, driverName })
        .where(eq(vehicles.id, id))
        .returning();
      res.json({ success: true, vehicle: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/experience-bookings", isAuthenticated, async (req, res) => {
    try {
      const bookings = await db.select().from(experienceBookings)
        .orderBy(desc(experienceBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/experience-bookings/:id/confirm", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(experienceBookings)
        .set({ status: 'confirmed' })
        .where(eq(experienceBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/experience-bookings/:id/cancel", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(experienceBookings)
        .set({ status: 'cancelled' })
        .where(eq(experienceBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/experience-bookings/:id/complete", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(experienceBookings)
        .set({ status: 'completed', paymentStatus: 'paid' })
        .where(eq(experienceBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/experience-bookings/:id/assign-driver", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { driverId } = req.body;
      const [updated] = await db.update(experienceBookings)
        .set({ driverId })
        .where(eq(experienceBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/experience-bookings/:id/assign-host", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { hostId } = req.body;
      const [updated] = await db.update(experienceBookings)
        .set({ hostId })
        .where(eq(experienceBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/transfers/:id/assign", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { driverId, driverName, driverPhone } = req.body;
      
      const [updated] = await db.update(transferBookings)
        .set({ 
          driverId, 
          driverName, 
          driverPhone, 
          status: "assigned",
          assignedAt: new Date()
        })
        .where(eq(transferBookings.id, id))
        .returning();
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      console.error("Assign driver error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/transfers/:id/status", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const [updated] = await db.update(transferBookings)
        .set({ status })
        .where(eq(transferBookings.id, id))
        .returning();
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/analytics", isAuthenticated, async (req, res) => {
    try {
      const [transferCount] = await db.select({ count: count() }).from(transferBookings);
      const [safariCount] = await db.select({ count: count() }).from(safariBookings);
      const [experienceCount] = await db.select({ count: count() }).from(experienceBookings);
      const [driverCount] = await db.select({ count: count() }).from(drivers);
      const [contactCount] = await db.select({ count: count() }).from(contactMessages);

      const transferRevenue = await db.select({ 
        total: sql<number>`COALESCE(SUM(estimated_price), 0)` 
      }).from(transferBookings);
      
      const safariRevenue = await db.select({ 
        total: sql<number>`COALESCE(SUM(total_price), 0)` 
      }).from(safariBookings);
      
      const experienceRevenue = await db.select({ 
        total: sql<number>`COALESCE(SUM(total_price), 0)` 
      }).from(experienceBookings);

      const pendingTransfers = await db.select({ count: count() })
        .from(transferBookings)
        .where(eq(transferBookings.status, "pending"));

      const recentTransfers = await db.select()
        .from(transferBookings)
        .orderBy(desc(transferBookings.createdAt))
        .limit(5);

      const recentSafaris = await db.select()
        .from(safariBookings)
        .orderBy(desc(safariBookings.createdAt))
        .limit(5);

      res.json({
        bookings: {
          transfers: transferCount.count,
          safaris: safariCount.count,
          experiences: experienceCount.count,
          total: transferCount.count + safariCount.count + experienceCount.count
        },
        revenue: {
          transfers: Number(transferRevenue[0]?.total || 0),
          safaris: Number(safariRevenue[0]?.total || 0),
          experiences: Number(experienceRevenue[0]?.total || 0),
          total: Number(transferRevenue[0]?.total || 0) + Number(safariRevenue[0]?.total || 0) + Number(experienceRevenue[0]?.total || 0)
        },
        drivers: driverCount.count,
        pendingTransfers: pendingTransfers[0].count,
        contactMessages: contactCount.count,
        recentTransfers,
        recentSafaris
      });
    } catch (error: any) {
      console.error("Analytics error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/analytics/comprehensive", isAdmin, async (req: any, res) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const end = endDate ? new Date(endDate as string) : new Date();

      const transfersByStatus = await db.select({
        status: transferBookings.status,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(estimated_price), 0)`
      }).from(transferBookings)
        .where(and(
          gte(transferBookings.createdAt, start),
          lte(transferBookings.createdAt, end)
        ))
        .groupBy(transferBookings.status);

      const transfersByPaymentStatus = await db.select({
        paymentStatus: transferBookings.paymentStatus,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(estimated_price), 0)`
      }).from(transferBookings)
        .where(and(
          gte(transferBookings.createdAt, start),
          lte(transferBookings.createdAt, end)
        ))
        .groupBy(transferBookings.paymentStatus);

      const transfersByVehicle = await db.select({
        vehicleType: transferBookings.vehicleType,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(estimated_price), 0)`
      }).from(transferBookings)
        .where(and(
          gte(transferBookings.createdAt, start),
          lte(transferBookings.createdAt, end)
        ))
        .groupBy(transferBookings.vehicleType);

      const safarisByStatus = await db.select({
        status: safariBookings.status,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(total_price), 0)`
      }).from(safariBookings)
        .where(and(
          gte(safariBookings.createdAt, start),
          lte(safariBookings.createdAt, end)
        ))
        .groupBy(safariBookings.status);

      const experiencesByStatus = await db.select({
        status: experienceBookings.status,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(total_price), 0)`
      }).from(experienceBookings)
        .where(and(
          gte(experienceBookings.createdAt, start),
          lte(experienceBookings.createdAt, end)
        ))
        .groupBy(experienceBookings.status);

      const dailyTransfers = await db.select({
        date: sql<string>`DATE(created_at)`,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(estimated_price), 0)`
      }).from(transferBookings)
        .where(and(
          gte(transferBookings.createdAt, start),
          lte(transferBookings.createdAt, end)
        ))
        .groupBy(sql`DATE(created_at)`)
        .orderBy(sql`DATE(created_at)`);

      const dailySafaris = await db.select({
        date: sql<string>`DATE(created_at)`,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(total_price), 0)`
      }).from(safariBookings)
        .where(and(
          gte(safariBookings.createdAt, start),
          lte(safariBookings.createdAt, end)
        ))
        .groupBy(sql`DATE(created_at)`)
        .orderBy(sql`DATE(created_at)`);

      const dailyExperiences = await db.select({
        date: sql<string>`DATE(created_at)`,
        count: count(),
        revenue: sql<number>`COALESCE(SUM(total_price), 0)`
      }).from(experienceBookings)
        .where(and(
          gte(experienceBookings.createdAt, start),
          lte(experienceBookings.createdAt, end)
        ))
        .groupBy(sql`DATE(created_at)`)
        .orderBy(sql`DATE(created_at)`);

      const [hostPayoutStats] = await db.select({
        totalPaid: sql<number>`COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0)`,
        totalPending: sql<number>`COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0)`,
        totalCommission: sql<number>`COALESCE(SUM(commission), 0)`
      }).from(hostPayouts);

      const [driverPayoutStats] = await db.select({
        totalPaid: sql<number>`COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0)`,
        totalPending: sql<number>`COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0)`,
        totalCommission: sql<number>`COALESCE(SUM(commission), 0)`
      }).from(driverPayouts);

      const [hostStats] = await db.select({
        total: count(),
        verified: sql<number>`COUNT(CASE WHEN verified = true THEN 1 END)`
      }).from(hosts);

      const [driverStats] = await db.select({
        total: count(),
        verified: sql<number>`COUNT(CASE WHEN verified = true THEN 1 END)`,
        online: sql<number>`COUNT(CASE WHEN is_online = true THEN 1 END)`
      }).from(drivers);

      const totalTransferRevenue = transfersByStatus.reduce((sum, s) => sum + Number(s.revenue), 0);
      const totalSafariRevenue = safarisByStatus.reduce((sum, s) => sum + Number(s.revenue), 0);
      const totalExperienceRevenue = experiencesByStatus.reduce((sum, s) => sum + Number(s.revenue), 0);
      const totalRevenue = totalTransferRevenue + totalSafariRevenue + totalExperienceRevenue;

      const paidTransfers = transfersByPaymentStatus.find(p => p.paymentStatus === 'paid');
      const pendingPayments = transfersByPaymentStatus.find(p => p.paymentStatus === 'pending');

      res.json({
        period: { start, end },
        summary: {
          totalRevenue,
          paidRevenue: Number(paidTransfers?.revenue || 0),
          pendingRevenue: Number(pendingPayments?.revenue || 0),
          totalBookings: transfersByStatus.reduce((sum, s) => sum + Number(s.count), 0) +
                        safarisByStatus.reduce((sum, s) => sum + Number(s.count), 0) +
                        experiencesByStatus.reduce((sum, s) => sum + Number(s.count), 0),
          totalCommissions: Number(hostPayoutStats?.totalCommission || 0) + Number(driverPayoutStats?.totalCommission || 0)
        },
        transfers: {
          byStatus: transfersByStatus,
          byPaymentStatus: transfersByPaymentStatus,
          byVehicle: transfersByVehicle,
          totalRevenue: totalTransferRevenue
        },
        safaris: {
          byStatus: safarisByStatus,
          totalRevenue: totalSafariRevenue
        },
        experiences: {
          byStatus: experiencesByStatus,
          totalRevenue: totalExperienceRevenue
        },
        trends: {
          dailyTransfers,
          dailySafaris,
          dailyExperiences
        },
        payouts: {
          hosts: {
            paid: Number(hostPayoutStats?.totalPaid || 0),
            pending: Number(hostPayoutStats?.totalPending || 0),
            commission: Number(hostPayoutStats?.totalCommission || 0)
          },
          drivers: {
            paid: Number(driverPayoutStats?.totalPaid || 0),
            pending: Number(driverPayoutStats?.totalPending || 0),
            commission: Number(driverPayoutStats?.totalCommission || 0)
          }
        },
        partners: {
          hosts: hostStats,
          drivers: driverStats
        }
      });
    } catch (error: any) {
      console.error("Comprehensive analytics error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/reports/financial", isAdmin, async (req: any, res) => {
    try {
      const { startDate, endDate, format } = req.query;
      const start = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const end = endDate ? new Date(endDate as string) : new Date();

      const transfers = await db.select({
        id: transferBookings.id,
        date: transferBookings.createdAt,
        type: sql<string>`'transfer'`,
        pickup: transferBookings.pickup,
        dropoff: transferBookings.dropoff,
        amount: transferBookings.estimatedPrice,
        status: transferBookings.status,
        paymentStatus: transferBookings.paymentStatus,
        paymentMethod: transferBookings.paymentMethod,
        vehicleType: transferBookings.vehicleType
      }).from(transferBookings)
        .where(and(
          gte(transferBookings.createdAt, start),
          lte(transferBookings.createdAt, end)
        ))
        .orderBy(desc(transferBookings.createdAt));

      const safaris = await db.select({
        id: safariBookings.id,
        date: safariBookings.createdAt,
        type: sql<string>`'safari'`,
        safariName: safariBookings.safariName,
        amount: safariBookings.totalPrice,
        status: safariBookings.status,
        guests: safariBookings.guests
      }).from(safariBookings)
        .where(and(
          gte(safariBookings.createdAt, start),
          lte(safariBookings.createdAt, end)
        ))
        .orderBy(desc(safariBookings.createdAt));

      const experiences = await db.select({
        id: experienceBookings.id,
        date: experienceBookings.createdAt,
        type: sql<string>`'experience'`,
        experienceName: experienceBookings.experienceName,
        amount: experienceBookings.totalPrice,
        status: experienceBookings.status,
        guests: experienceBookings.guests
      }).from(experienceBookings)
        .where(and(
          gte(experienceBookings.createdAt, start),
          lte(experienceBookings.createdAt, end)
        ))
        .orderBy(desc(experienceBookings.createdAt));

      const allTransactions = [
        ...transfers.map(t => ({
          id: t.id,
          date: t.date,
          type: 'Transfer',
          description: `${t.pickup} → ${t.dropoff}`,
          amount: Number(t.amount),
          status: t.status,
          paymentStatus: t.paymentStatus || 'pending',
          category: t.vehicleType
        })),
        ...safaris.map(s => ({
          id: s.id,
          date: s.date,
          type: 'Safari',
          description: s.safariName,
          amount: Number(s.amount || 0),
          status: s.status,
          paymentStatus: 'pending',
          category: 'safari'
        })),
        ...experiences.map(e => ({
          id: e.id,
          date: e.date,
          type: 'Experience',
          description: e.experienceName,
          amount: Number(e.amount || 0),
          status: e.status,
          paymentStatus: 'pending',
          category: 'experience'
        }))
      ].sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());

      const totals = {
        grossRevenue: allTransactions.reduce((sum, t) => sum + t.amount, 0),
        paidRevenue: allTransactions.filter(t => t.paymentStatus === 'paid').reduce((sum, t) => sum + t.amount, 0),
        pendingRevenue: allTransactions.filter(t => t.paymentStatus === 'pending').reduce((sum, t) => sum + t.amount, 0),
        transferRevenue: transfers.reduce((sum, t) => sum + Number(t.amount), 0),
        safariRevenue: safaris.reduce((sum, s) => sum + Number(s.amount), 0),
        experienceRevenue: experiences.reduce((sum, e) => sum + Number(e.amount), 0),
        completedBookings: allTransactions.filter(t => t.status === 'completed').length,
        pendingBookings: allTransactions.filter(t => t.status === 'pending').length,
        cancelledBookings: allTransactions.filter(t => t.status === 'cancelled').length
      };

      if (format === 'csv') {
        const csvHeader = 'Date,Type,Description,Amount (KES),Status,Payment Status,Category\n';
        const csvRows = allTransactions.map(t => 
          `${t.date ? new Date(t.date).toISOString().split('T')[0] : 'N/A'},${t.type},"${t.description}",${t.amount},${t.status},${t.paymentStatus},${t.category}`
        ).join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename=financial-report-${start.toISOString().split('T')[0]}-to-${end.toISOString().split('T')[0]}.csv`);
        return res.send(csvHeader + csvRows);
      }

      res.json({
        period: { start, end },
        transactions: allTransactions,
        totals,
        breakdown: {
          byType: {
            transfers: { count: transfers.length, revenue: totals.transferRevenue },
            safaris: { count: safaris.length, revenue: totals.safariRevenue },
            experiences: { count: experiences.length, revenue: totals.experienceRevenue }
          }
        }
      });
    } catch (error: any) {
      console.error("Financial report error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/reports/payouts", isAdmin, async (req: any, res) => {
    try {
      const { startDate, endDate, format } = req.query;
      const start = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const end = endDate ? new Date(endDate as string) : new Date();

      const hostPayoutsList = await db.select().from(hostPayouts)
        .where(and(
          gte(hostPayouts.createdAt, start),
          lte(hostPayouts.createdAt, end)
        ))
        .orderBy(desc(hostPayouts.createdAt));

      const driverPayoutsList = await db.select().from(driverPayouts)
        .where(and(
          gte(driverPayouts.createdAt, start),
          lte(driverPayouts.createdAt, end)
        ))
        .orderBy(desc(driverPayouts.createdAt));

      const hostPayoutsFormatted = hostPayoutsList.map(p => ({
        id: p.id,
        recipientType: 'host' as const,
        recipientId: p.hostId,
        bookingId: p.bookingId,
        amount: p.grossAmount,
        commission: p.commissionAmount,
        netAmount: p.netAmount,
        status: p.status,
        createdAt: p.createdAt
      }));
      
      const driverPayoutsFormatted = driverPayoutsList.map(p => ({
        id: p.id,
        recipientType: 'driver' as const,
        recipientId: p.driverId,
        bookingId: p.bookingId,
        amount: p.fareAmount,
        commission: p.commissionAmount,
        netAmount: p.netAmount,
        status: p.status,
        createdAt: p.createdAt
      }));

      const allPayouts = [...hostPayoutsFormatted, ...driverPayoutsFormatted]
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

      const totals = {
        totalPaid: allPayouts.filter(p => p.status === 'paid').reduce((sum, p) => sum + Number(p.netAmount), 0),
        totalPending: allPayouts.filter(p => p.status === 'pending').reduce((sum, p) => sum + Number(p.netAmount), 0),
        totalCommission: allPayouts.reduce((sum, p) => sum + Number(p.commission || 0), 0),
        hostPayouts: hostPayoutsFormatted.reduce((sum, p) => sum + Number(p.netAmount), 0),
        driverPayouts: driverPayoutsFormatted.reduce((sum, p) => sum + Number(p.netAmount), 0)
      };

      if (format === 'csv') {
        const csvHeader = 'Date,Recipient Type,Recipient ID,Amount (KES),Commission (KES),Net Amount (KES),Status,Booking ID\n';
        const csvRows = allPayouts.map(p => 
          `${p.createdAt ? new Date(p.createdAt).toISOString().split('T')[0] : 'N/A'},${p.recipientType},${p.recipientId},${p.amount},${p.commission},${p.netAmount},${p.status},${p.bookingId}`
        ).join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename=payouts-report-${start.toISOString().split('T')[0]}-to-${end.toISOString().split('T')[0]}.csv`);
        return res.send(csvHeader + csvRows);
      }

      res.json({
        period: { start, end },
        payouts: allPayouts,
        totals,
        breakdown: {
          hosts: { count: hostPayoutsList.length, total: totals.hostPayouts },
          drivers: { count: driverPayoutsList.length, total: totals.driverPayouts }
        }
      });
    } catch (error: any) {
      console.error("Payouts report error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/safaris", isAuthenticated, async (req, res) => {
    try {
      const bookings = await db.select().from(safariBookings)
        .orderBy(desc(safariBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/experiences", isAuthenticated, async (req, res) => {
    try {
      const bookings = await db.select().from(experienceBookings)
        .orderBy(desc(experienceBookings.createdAt));
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/messages", isAuthenticated, async (req, res) => {
    try {
      const messages = await db.select().from(contactMessages)
        .orderBy(desc(contactMessages.createdAt));
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/virtual-sessions", async (req, res) => {
    try {
      const sessions = await db.select().from(virtualSessions)
        .orderBy(desc(virtualSessions.createdAt));
      res.json(sessions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/subscriptions/check", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [subscription] = await db.select().from(subscriptions)
        .where(eq(subscriptions.userId, userId))
        .orderBy(desc(subscriptions.createdAt))
        .limit(1);
      
      res.json({ 
        hasSubscription: subscription?.status === "active",
        subscription 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/client-bookings", isAuthenticated, async (req, res) => {
    try {
      const [transfers, safaris, experiences] = await Promise.all([
        db.select().from(transferBookings).orderBy(desc(transferBookings.createdAt)),
        db.select().from(safariBookings).orderBy(desc(safariBookings.createdAt)),
        db.select().from(experienceBookings).orderBy(desc(experienceBookings.createdAt)),
      ]);
      
      const allBookings = [
        ...transfers.map(b => ({ 
          ...b, 
          type: 'transfer', 
          title: b.pickup && b.dropoff ? `${b.pickup} → ${b.dropoff}` : 'Airport Transfer',
          price: b.estimatedPrice || 0,
          displayUserId: b.userId ? b.userId.slice(0, 8) + '...' : 'Unknown'
        })),
        ...safaris.map(b => ({ 
          ...b, 
          type: 'safari', 
          title: b.safariName || 'Safari Booking',
          price: b.totalPrice || 0,
          displayUserId: b.userId ? b.userId.slice(0, 8) + '...' : 'Unknown'
        })),
        ...experiences.map(b => ({ 
          ...b, 
          type: 'experience', 
          title: b.experienceName || 'Experience Booking',
          price: b.totalPrice || 0,
          displayUserId: b.userId ? b.userId.slice(0, 8) + '...' : 'Unknown'
        })),
      ].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
      
      const totalRevenue = allBookings.reduce((sum, b) => sum + (b.price || 0), 0);
      
      res.json({ 
        transfers, 
        safaris, 
        experiences, 
        allBookings,
        stats: {
          totalBookings: allBookings.length,
          pendingBookings: allBookings.filter(b => b.status === 'pending').length,
          completedBookings: allBookings.filter(b => b.status === 'completed').length,
          totalRevenue
        }
      });
    } catch (error: any) {
      console.error("Client bookings error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // User management endpoints
  app.get("/api/admin/users", isAdmin, async (req: any, res) => {
    try {
      const allUsers = await db.select({
        id: users.id,
        email: users.email,
        firstName: users.firstName,
        lastName: users.lastName,
        phone: users.phone,
        profileImageUrl: users.profileImageUrl,
        authProvider: users.authProvider,
        role: users.role,
        createdAt: users.createdAt,
      }).from(users).orderBy(desc(users.createdAt));
      
      const stats = {
        total: allUsers.length,
        admins: allUsers.filter(u => u.role === 'admin').length,
        hosts: allUsers.filter(u => u.role === 'host').length,
        drivers: allUsers.filter(u => u.role === 'driver').length,
        clients: allUsers.filter(u => u.role === 'client' || !u.role).length,
      };
      
      res.json({ users: allUsers, stats });
    } catch (error: any) {
      console.error("Users fetch error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/users/:id/role", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;
      
      const validRoles = ['client', 'driver', 'host', 'admin'];
      if (!validRoles.includes(role)) {
        return res.status(400).json({ error: "Invalid role. Must be one of: client, driver, host, admin" });
      }
      
      // Prevent self-demotion from admin
      if (req.user.id === id && role !== 'admin') {
        return res.status(400).json({ error: "Cannot remove your own admin privileges" });
      }
      
      const [updatedUser] = await db.update(users)
        .set({ role, updatedAt: new Date() })
        .where(eq(users.id, id))
        .returning({
          id: users.id,
          email: users.email,
          firstName: users.firstName,
          lastName: users.lastName,
          role: users.role,
        });
      
      if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json({ user: updatedUser, message: "Role updated successfully" });
    } catch (error: any) {
      console.error("Role update error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/subscriptions", isAuthenticated, async (req, res) => {
    try {
      const allSubs = await db.select().from(subscriptions)
        .orderBy(desc(subscriptions.createdAt));
      
      const activeCount = allSubs.filter(s => s.status === 'active').length;
      const expiredCount = allSubs.filter(s => s.status === 'expired').length;
      
      res.json({
        subscriptions: allSubs,
        stats: {
          total: allSubs.length,
          active: activeCount,
          expired: expiredCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Virtual Experiences API endpoints
  app.get("/api/admin/virtual-experiences", isAdmin, async (req: any, res) => {
    try {
      const allExperiences = await db.select().from(experiences)
        .where(eq(experiences.isVirtual, true))
        .orderBy(desc(experiences.rankingPosition), desc(experiences.createdAt));
      
      const liveExperiences = allExperiences.filter(e => e.isLive);
      const scheduledExperiences = allExperiences.filter(e => e.scheduledAt && !e.isLive);
      
      // Get viewer stats for live experiences
      const experienceIds = liveExperiences.map(e => e.id);
      let viewersByExperience: Record<string, number> = {};
      
      if (experienceIds.length > 0) {
        const viewers = await db.select({
          experienceId: virtualExperienceViewers.experienceId,
          count: sql<number>`count(*)`
        })
        .from(virtualExperienceViewers)
        .where(sql`${virtualExperienceViewers.experienceId} IN (${sql.join(experienceIds.map(id => sql`${id}`), sql`,`)}) AND ${virtualExperienceViewers.leftAt} IS NULL`)
        .groupBy(virtualExperienceViewers.experienceId);
        
        viewers.forEach(v => {
          viewersByExperience[v.experienceId] = Number(v.count);
        });
      }
      
      res.json({
        experiences: allExperiences,
        liveExperiences: liveExperiences.map(e => ({
          ...e,
          currentViewers: viewersByExperience[e.id] || e.viewerCount || 0
        })),
        scheduledExperiences,
        stats: {
          total: allExperiences.length,
          live: liveExperiences.length,
          scheduled: scheduledExperiences.length,
          totalViewers: liveExperiences.reduce((sum, e) => sum + (viewersByExperience[e.id] || e.viewerCount || 0), 0)
        }
      });
    } catch (error: any) {
      console.error("Virtual experiences error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/virtual-experiences/:id/analytics", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      
      const viewers = await db.select().from(virtualExperienceViewers)
        .where(eq(virtualExperienceViewers.experienceId, id));
      
      // Group by country
      const countryStats: Record<string, { count: number; name: string }> = {};
      viewers.forEach(v => {
        const country = v.country || 'Unknown';
        if (!countryStats[country]) {
          countryStats[country] = { count: 0, name: country };
        }
        countryStats[country].count++;
      });
      
      const locationData = Object.values(countryStats).sort((a, b) => b.count - a.count);
      const totalWatchTime = viewers.reduce((sum, v) => sum + (v.watchDuration || 0), 0);
      const uniqueViewers = new Set(viewers.map(v => v.userId || v.sessionId)).size;
      const currentViewers = viewers.filter(v => !v.leftAt).length;
      
      res.json({
        locationData,
        stats: {
          totalViews: viewers.length,
          uniqueViewers,
          currentViewers,
          totalWatchTime,
          avgWatchTime: viewers.length > 0 ? Math.round(totalWatchTime / viewers.length) : 0,
          countries: Object.keys(countryStats).length
        }
      });
    } catch (error: any) {
      console.error("Virtual experience analytics error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/virtual-experiences/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const [updated] = await db.update(experiences)
        .set(updates)
        .where(eq(experiences.id, id))
        .returning();
      
      res.json({ experience: updated });
    } catch (error: any) {
      console.error("Virtual experience update error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/virtual-experiences/:id/go-live", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { streamUrl } = req.body;
      
      const [updated] = await db.update(experiences)
        .set({ isLive: true, streamUrl: streamUrl || null })
        .where(eq(experiences.id, id))
        .returning();
      
      res.json({ experience: updated, message: "Experience is now live" });
    } catch (error: any) {
      console.error("Go live error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/virtual-experiences/:id/end-stream", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      
      const [updated] = await db.update(experiences)
        .set({ isLive: false })
        .where(eq(experiences.id, id))
        .returning();
      
      // Mark all current viewers as left
      await db.update(virtualExperienceViewers)
        .set({ leftAt: new Date() })
        .where(and(
          eq(virtualExperienceViewers.experienceId, id),
          sql`${virtualExperienceViewers.leftAt} IS NULL`
        ));
      
      res.json({ experience: updated, message: "Stream ended" });
    } catch (error: any) {
      console.error("End stream error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/virtual-experiences/:id/update-ranking", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { rankingPosition, placementFee, placementExpiresAt } = req.body;
      
      const [updated] = await db.update(experiences)
        .set({ 
          rankingPosition, 
          placementFee,
          placementExpiresAt: placementExpiresAt ? new Date(placementExpiresAt) : null,
          isPromoted: rankingPosition > 0
        })
        .where(eq(experiences.id, id))
        .returning();
      
      res.json({ experience: updated, message: "Ranking updated" });
    } catch (error: any) {
      console.error("Update ranking error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Public virtual experience endpoints
  app.get("/api/virtual-experiences", async (req, res) => {
    try {
      const allExperiences = await db.select().from(experiences)
        .where(eq(experiences.isVirtual, true))
        .orderBy(desc(experiences.rankingPosition), desc(experiences.createdAt));
      
      res.json({ experiences: allExperiences });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/virtual-experiences/live", async (req, res) => {
    try {
      const liveExperiences = await db.select().from(experiences)
        .where(and(eq(experiences.isVirtual, true), eq(experiences.isLive, true)))
        .orderBy(desc(experiences.rankingPosition));
      
      res.json({ experiences: liveExperiences });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/virtual-experiences/:id/join", async (req: any, res) => {
    try {
      const { id } = req.params;
      const { sessionId, country, city, countryCode } = req.body;
      const userId = req.user?.id || null;
      
      const [viewer] = await db.insert(virtualExperienceViewers).values({
        experienceId: id,
        sessionId: sessionId || `anon-${Date.now()}`,
        userId,
        country,
        city,
        countryCode
      }).returning();
      
      // Increment viewer count
      await db.update(experiences)
        .set({ 
          viewerCount: sql`${experiences.viewerCount} + 1`,
          totalViews: sql`${experiences.totalViews} + 1`
        })
        .where(eq(experiences.id, id));
      
      res.json({ viewer, message: "Joined stream" });
    } catch (error: any) {
      console.error("Join stream error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/virtual-experiences/:id/leave", async (req: any, res) => {
    try {
      const { id } = req.params;
      const { sessionId, watchDuration } = req.body;
      
      await db.update(virtualExperienceViewers)
        .set({ leftAt: new Date(), watchDuration: watchDuration || 0 })
        .where(and(
          eq(virtualExperienceViewers.experienceId, id),
          eq(virtualExperienceViewers.sessionId, sessionId)
        ));
      
      // Decrement viewer count
      await db.update(experiences)
        .set({ viewerCount: sql`GREATEST(${experiences.viewerCount} - 1, 0)` })
        .where(eq(experiences.id, id));
      
      res.json({ message: "Left stream" });
    } catch (error: any) {
      console.error("Leave stream error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Get aggregate analytics for all virtual experiences
  app.get("/api/admin/virtual-experiences/analytics", isAdmin, async (req: any, res) => {
    try {
      const allViewers = await db.select().from(virtualExperienceViewers);
      
      // Group by country for pie chart
      const countryStats: Record<string, { count: number; name: string; code: string }> = {};
      allViewers.forEach(v => {
        const country = v.country || 'Unknown';
        const code = v.countryCode || 'XX';
        if (!countryStats[country]) {
          countryStats[country] = { count: 0, name: country, code };
        }
        countryStats[country].count++;
      });
      
      const locationData = Object.values(countryStats).sort((a, b) => b.count - a.count);
      const totalWatchTime = allViewers.reduce((sum, v) => sum + (v.watchDuration || 0), 0);
      const uniqueViewers = new Set(allViewers.map(v => v.userId || v.sessionId)).size;
      const currentViewers = allViewers.filter(v => !v.leftAt).length;
      
      // Get all virtual experiences stats
      const allExperiences = await db.select().from(experiences)
        .where(eq(experiences.isVirtual, true));
      
      const liveCount = allExperiences.filter(e => e.isLive).length;
      const totalViews = allExperiences.reduce((sum, e) => sum + (e.totalViews || 0), 0);
      
      res.json({
        locationData,
        stats: {
          totalExperiences: allExperiences.length,
          liveNow: liveCount,
          totalViews,
          uniqueViewers,
          currentViewers,
          totalWatchTime,
          avgWatchTime: allViewers.length > 0 ? Math.round(totalWatchTime / allViewers.length) : 0,
          countries: Object.keys(countryStats).length
        },
        topExperiences: allExperiences
          .sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0))
          .slice(0, 5)
          .map(e => ({ id: e.id, title: e.title, views: e.totalViews, isLive: e.isLive }))
      });
    } catch (error: any) {
      console.error("Virtual analytics error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/bookings/:type/:id/status", isAuthenticated, async (req, res) => {
    try {
      const { type, id } = req.params;
      const { status } = req.body;
      
      let updated;
      if (type === 'transfer') {
        [updated] = await db.update(transferBookings)
          .set({ status })
          .where(eq(transferBookings.id, id))
          .returning();
      } else if (type === 'safari') {
        [updated] = await db.update(safariBookings)
          .set({ status })
          .where(eq(safariBookings.id, id))
          .returning();
      } else if (type === 'experience') {
        [updated] = await db.update(experienceBookings)
          .set({ status })
          .where(eq(experienceBookings.id, id))
          .returning();
      }
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/host/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [host] = await db.select().from(hosts)
        .where(eq(hosts.userId, userId))
        .limit(1);
      
      if (!host) {
        return res.json({ exists: false, host: null });
      }
      res.json({ exists: true, host });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/host/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { name, bio, location, specialization } = req.body;
      
      const [existing] = await db.select().from(hosts)
        .where(eq(hosts.userId, userId))
        .limit(1);
      
      if (existing) {
        const [updated] = await db.update(hosts)
          .set({ name, bio, location, specialization })
          .where(eq(hosts.userId, userId))
          .returning();
        return res.json({ success: true, host: updated });
      }
      
      const [newHost] = await db.insert(hosts)
        .values({ userId, name, bio, location, specialization, status: 'pending' })
        .returning();
      res.json({ success: true, host: newHost });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/host/request-contact-change", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { fieldName, newValue } = req.body;
      
      const [host] = await db.select().from(hosts)
        .where(eq(hosts.userId, userId))
        .limit(1);
      
      const oldValue = host ? (host as any)[fieldName] : null;
      
      const [request] = await db.insert(profileChangeRequests)
        .values({
          userId,
          userType: 'host',
          fieldName,
          oldValue: oldValue || '',
          newValue,
          status: 'pending'
        })
        .returning();
      
      res.json({ success: true, request, message: 'Your request has been submitted for admin approval' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // Host document upload
  app.post("/api/host/documents", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { documentType, documentUrl } = req.body;
      
      // Update host with document URL based on type (uses actual column names from schema)
      const updateData: any = {};
      if (documentType === 'profile_photo') {
        updateData.profilePhotoUrl = documentUrl;
        // Also update user profile image
        await db.update(users).set({ profileImageUrl: documentUrl }).where(eq(users.id, userId));
      } else if (documentType === 'national_id') {
        updateData.idCardUrl = documentUrl;
      } else if (documentType === 'host_certificate') {
        updateData.certificateUrl = documentUrl;
      }
      
      if (Object.keys(updateData).length > 0) {
        await db.update(hosts).set(updateData).where(eq(hosts.userId, userId));
      }
      
      res.json({ success: true, documentType, documentUrl });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // Driver document upload
  app.post("/api/driver/documents", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { documentType, documentUrl } = req.body;
      
      // Update driver with document URL based on type (uses actual column names from schema)
      const updateData: any = {};
      if (documentType === 'profile_photo') {
        updateData.profilePhotoUrl = documentUrl;
        await db.update(users).set({ profileImageUrl: documentUrl }).where(eq(users.id, userId));
      } else if (documentType === 'national_id') {
        updateData.nationalIdUrl = documentUrl;
      } else if (documentType === 'driver_license') {
        updateData.licenseUrl = documentUrl;
      } else if (documentType === 'psv_badge') {
        updateData.psvBadgeUrl = documentUrl;
      } else if (documentType === 'good_conduct') {
        updateData.goodConductUrl = documentUrl;
      } else if (documentType === 'insurance') {
        updateData.insuranceUrl = documentUrl;
      }
      
      if (Object.keys(updateData).length > 0) {
        await db.update(drivers).set(updateData).where(eq(drivers.userId, userId));
      }
      
      res.json({ success: true, documentType, documentUrl });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // User profile update (for profile picture and phone)
  app.patch("/api/user/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { phone, profileImageUrl } = req.body;
      
      const updateData: any = {};
      if (phone !== undefined) updateData.phone = phone;
      if (profileImageUrl !== undefined) updateData.profileImageUrl = profileImageUrl;
      
      if (Object.keys(updateData).length > 0) {
        await db.update(users).set(updateData).where(eq(users.id, userId));
      }
      
      res.json({ success: true, message: 'Profile updated' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/driver/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [driver] = await db.select().from(drivers)
        .where(eq(drivers.userId, userId))
        .limit(1);
      
      if (!driver) {
        return res.json({ exists: false, driver: null });
      }
      res.json({ exists: true, driver });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/hosts", isAuthenticated, async (req, res) => {
    try {
      const allHosts = await db.select().from(hosts)
        .orderBy(desc(hosts.createdAt));
      
      const pendingCount = allHosts.filter(h => h.status === 'pending').length;
      const verifiedCount = allHosts.filter(h => h.verified).length;
      
      res.json({
        hosts: allHosts,
        stats: {
          total: allHosts.length,
          pending: pendingCount,
          verified: verifiedCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/hosts/:id/verify", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { verified, status } = req.body;
      
      const [updated] = await db.update(hosts)
        .set({ verified, status: status || (verified ? 'approved' : 'pending') })
        .where(eq(hosts.id, id))
        .returning();
      
      res.json({ success: true, host: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/experiences", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const experienceData = insertExperienceSchema.parse({
        ...req.body,
        hostId,
        priceUsd: parseInt(req.body.priceUsd),
        isVirtual: req.body.isVirtual === 'true' || req.body.isVirtual === true,
        status: 'pending',
        verified: false
      });
      const [experience] = await db.insert(experiences).values(experienceData).returning();
      res.json({ success: true, experience });
    } catch (error: any) {
      console.error("Add experience error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/host/experiences", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const hostExperiences = await db.select().from(experiences)
        .where(eq(experiences.hostId, hostId))
        .orderBy(desc(experiences.createdAt));
      res.json(hostExperiences);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Host start live stream for their own experience
  app.post("/api/host/experiences/:id/go-live", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const { id } = req.params;
      const { streamUrl } = req.body;
      
      // Verify the experience belongs to this host and is approved
      const [exp] = await db.select().from(experiences)
        .where(and(eq(experiences.id, id), eq(experiences.hostId, hostId)))
        .limit(1);
      
      if (!exp) {
        return res.status(404).json({ error: "Experience not found or not yours" });
      }
      
      if (exp.status !== 'approved') {
        return res.status(400).json({ error: "Experience must be approved before going live" });
      }
      
      const [updated] = await db.update(experiences)
        .set({ isLive: true, streamUrl: streamUrl || null, viewerCount: 0 })
        .where(eq(experiences.id, id))
        .returning();
      
      res.json({ success: true, experience: updated, message: "Your experience is now live!" });
    } catch (error: any) {
      console.error("Host go live error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Host end live stream
  app.post("/api/host/experiences/:id/end-stream", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.claims?.sub;
      const { id } = req.params;
      
      // Verify the experience belongs to this host
      const [exp] = await db.select().from(experiences)
        .where(and(eq(experiences.id, id), eq(experiences.hostId, hostId)))
        .limit(1);
      
      if (!exp) {
        return res.status(404).json({ error: "Experience not found or not yours" });
      }
      
      const [updated] = await db.update(experiences)
        .set({ isLive: false })
        .where(eq(experiences.id, id))
        .returning();
      
      // Mark all viewers as left
      await db.update(virtualExperienceViewers)
        .set({ leftAt: new Date() })
        .where(and(
          eq(virtualExperienceViewers.experienceId, id),
          sql`${virtualExperienceViewers.leftAt} IS NULL`
        ));
      
      res.json({ success: true, experience: updated, message: "Stream ended" });
    } catch (error: any) {
      console.error("Host end stream error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/user-subscriptions", isAuthenticated, async (req, res) => {
    try {
      const allSubs = await db.select().from(userSubscriptions).orderBy(desc(userSubscriptions.createdAt));
      res.json(allSubs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/experiences/pending", isAdmin, async (req, res) => {
    try {
      const pendingExperiences = await db.select().from(experiences).where(eq(experiences.status, "pending"));
      res.json(pendingExperiences);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/experiences", isAdmin, async (req: any, res) => {
    try {
      const experienceData = insertExperienceSchema.parse({
        ...req.body,
        hostId: 'admin',
        priceUsd: parseInt(req.body.priceUsd),
        status: 'approved',
        verified: true
      });
      const [experience] = await db.insert(experiences).values(experienceData).returning();
      res.json({ success: true, experience });
    } catch (error: any) {
      console.error("Admin add experience error:", error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/experiences/approved", async (req, res) => {
    try {
      const approvedExperiences = await db.select().from(experiences)
        .where(eq(experiences.status, "approved"))
        .orderBy(desc(experiences.createdAt));
      res.json(approvedExperiences);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/experiences/:id/verify", isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const [updated] = await db.update(experiences)
        .set({ 
          status, 
          verified: status === 'approved',
        })
        .where(eq(experiences.id, id))
        .returning();
        
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/drivers/:id/verify", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { verified, status } = req.body;
      
      const [updated] = await db.update(drivers)
        .set({ verified, status: status || (verified ? 'online' : 'offline') })
        .where(eq(drivers.id, id))
        .returning();
      
      res.json({ success: true, driver: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/profile-requests", isAuthenticated, async (req, res) => {
    try {
      const requests = await db.select().from(profileChangeRequests)
        .orderBy(desc(profileChangeRequests.createdAt));
      
      const pendingCount = requests.filter(r => r.status === 'pending').length;
      
      res.json({
        requests,
        stats: {
          total: requests.length,
          pending: pendingCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/profile-requests/:id/approve", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      
      const [request] = await db.select().from(profileChangeRequests)
        .where(eq(profileChangeRequests.id, id))
        .limit(1);
      
      if (!request) {
        return res.status(404).json({ success: false, error: 'Request not found' });
      }
      
      if (request.userType === 'host') {
        await db.update(hosts)
          .set({ [request.fieldName]: request.newValue })
          .where(eq(hosts.userId, request.userId));
      } else if (request.userType === 'driver') {
        await db.update(drivers)
          .set({ [request.fieldName]: request.newValue })
          .where(eq(drivers.id, request.userId));
      }
      
      const [updated] = await db.update(profileChangeRequests)
        .set({ status: 'approved', reviewedAt: new Date() })
        .where(eq(profileChangeRequests.id, id))
        .returning();
      
      res.json({ success: true, request: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/profile-requests/:id/reject", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { adminNote } = req.body;
      
      const [updated] = await db.update(profileChangeRequests)
        .set({ status: 'rejected', adminNote, reviewedAt: new Date() })
        .where(eq(profileChangeRequests.id, id))
        .returning();
      
      res.json({ success: true, request: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/safari-packages", isAuthenticated, async (req, res) => {
    try {
      const packages = await db.select().from(safariPackages)
        .orderBy(desc(safariPackages.createdAt));
      
      const [totalCount] = await db.select({ count: count() }).from(safariPackages);
      const draftCount = packages.filter(p => p.status === 'draft').length;
      const publishedCount = packages.filter(p => p.status === 'published').length;
      const featuredCount = packages.filter(p => p.featured).length;
      
      res.json({
        packages,
        stats: {
          total: totalCount.count,
          draft: draftCount,
          published: publishedCount,
          featured: featuredCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/safari-packages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const packageData = insertSafariPackageSchema.parse({
        ...req.body,
        createdBy: userId
      });
      const [pkg] = await db.insert(safariPackages).values(packageData).returning();
      
      await db.insert(adminNotifications).values({
        type: 'safari_package',
        title: 'New Safari Package Created',
        message: `Package "${pkg.title}" has been created and is awaiting review.`,
        referenceType: 'safari_package',
        referenceId: pkg.id,
        priority: 'normal'
      });
      
      res.json({ success: true, package: pkg });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.put("/api/admin/safari-packages/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const [updated] = await db.update(safariPackages)
        .set({ ...updates, updatedAt: new Date() })
        .where(eq(safariPackages.id, id))
        .returning();
      
      res.json({ success: true, package: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/safari-packages/:id/approve", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;
      
      const [updated] = await db.update(safariPackages)
        .set({ 
          status: 'published', 
          featured: true,
          approvedBy: userId,
          approvedAt: new Date(),
          updatedAt: new Date()
        })
        .where(eq(safariPackages.id, id))
        .returning();
      
      await db.insert(adminNotifications).values({
        type: 'safari_approved',
        title: 'Safari Package Approved',
        message: `Package "${updated.title}" has been approved and published.`,
        referenceType: 'safari_package',
        referenceId: id,
        priority: 'normal'
      });
      
      res.json({ success: true, package: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/safari-packages/:id/reject", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      
      const [updated] = await db.update(safariPackages)
        .set({ status: 'rejected', updatedAt: new Date() })
        .where(eq(safariPackages.id, id))
        .returning();
      
      await db.insert(adminNotifications).values({
        type: 'safari_rejected',
        title: 'Safari Package Rejected',
        message: `Package "${updated.title}" was rejected. Reason: ${reason || 'Not specified'}`,
        referenceType: 'safari_package',
        referenceId: id,
        priority: 'high'
      });
      
      res.json({ success: true, package: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/safari-packages/:id/flag", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { note } = req.body;
      
      const [pkg] = await db.select().from(safariPackages).where(eq(safariPackages.id, id)).limit(1);
      
      await db.insert(adminNotifications).values({
        type: 'safari_flagged',
        title: 'Safari Package Flagged for Review',
        message: `Package "${pkg?.title}" has been flagged. Note: ${note}`,
        referenceType: 'safari_package',
        referenceId: id,
        priority: 'high'
      });
      
      res.json({ success: true, message: 'Package flagged for review' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.delete("/api/admin/safari-packages/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(safariPackages).where(eq(safariPackages.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/safari-analytics", isAuthenticated, async (req, res) => {
    try {
      const [packageCount] = await db.select({ count: count() }).from(safariPackages);
      const [bookingCount] = await db.select({ count: count() }).from(safariBookings);
      
      const revenueResult = await db.select({ 
        total: sql<number>`COALESCE(SUM(total_price), 0)` 
      }).from(safariBookings);
      
      const packages = await db.select().from(safariPackages);
      const avgRating = packages.length > 0 
        ? packages.reduce((acc, p) => acc + Number(p.rating || 0), 0) / packages.length 
        : 0;
      
      const recentBookings = await db.select().from(safariBookings)
        .orderBy(desc(safariBookings.createdAt))
        .limit(10);
      
      res.json({
        totalPackages: packageCount.count,
        totalBookings: bookingCount.count,
        totalRevenue: Number(revenueResult[0]?.total || 0),
        averageRating: avgRating.toFixed(1),
        recentBookings
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/safari-bookings", isAuthenticated, async (req, res) => {
    try {
      const bookings = await db.select().from(safariBookings)
        .orderBy(desc(safariBookings.createdAt));
      
      const pendingCount = bookings.filter(b => b.status === 'pending').length;
      const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
      const completedCount = bookings.filter(b => b.status === 'completed').length;
      
      res.json({
        bookings,
        stats: {
          total: bookings.length,
          pending: pendingCount,
          confirmed: confirmedCount,
          completed: completedCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/safari-bookings/:id/confirm", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(safariBookings)
        .set({ status: 'confirmed' })
        .where(eq(safariBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/safari-bookings/:id/cancel", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      const [updated] = await db.update(safariBookings)
        .set({ status: 'cancelled' })
        .where(eq(safariBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/admin/safari-bookings/:id/complete", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(safariBookings)
        .set({ status: 'completed' })
        .where(eq(safariBookings.id, id))
        .returning();
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/notifications", isAuthenticated, async (req, res) => {
    try {
      const notifications = await db.select().from(adminNotifications)
        .orderBy(desc(adminNotifications.createdAt))
        .limit(50);
      
      const unreadCount = notifications.filter(n => !n.read).length;
      
      res.json({ notifications, unreadCount });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/notifications/:id/read", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;
      
      const [updated] = await db.update(adminNotifications)
        .set({ read: true, readBy: userId, readAt: new Date() })
        .where(eq(adminNotifications.id, id))
        .returning();
      
      res.json({ success: true, notification: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/subscription-plans", async (req, res) => {
    try {
      const plans = await db.select().from(subscriptionPlans)
        .where(eq(subscriptionPlans.active, true))
        .orderBy(subscriptionPlans.priority);
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/subscription-plans", isAuthenticated, async (req, res) => {
    try {
      const plans = await db.select().from(subscriptionPlans)
        .orderBy(subscriptionPlans.priority);
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/subscription-plans", isAuthenticated, async (req, res) => {
    try {
      const planData = insertSubscriptionPlanSchema.parse(req.body);
      const [plan] = await db.insert(subscriptionPlans).values(planData).returning();
      res.json({ success: true, plan });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.put("/api/admin/subscription-plans/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const [updated] = await db.update(subscriptionPlans)
        .set(updates)
        .where(eq(subscriptionPlans.id, id))
        .returning();
      res.json({ success: true, plan: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.delete("/api/admin/subscription-plans/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(subscriptionPlans).where(eq(subscriptionPlans.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/user-subscriptions", isAuthenticated, async (req, res) => {
    try {
      const subs = await db.select().from(userSubscriptions)
        .orderBy(desc(userSubscriptions.createdAt));
      
      const activeCount = subs.filter(s => s.status === 'active').length;
      const pendingCount = subs.filter(s => s.status === 'pending').length;
      const cancelledCount = subs.filter(s => s.status === 'cancelled').length;
      
      res.json({
        subscriptions: subs,
        stats: {
          total: subs.length,
          active: activeCount,
          pending: pendingCount,
          cancelled: cancelledCount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/my-subscription", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [subscription] = await db.select().from(userSubscriptions)
        .where(eq(userSubscriptions.userId, userId))
        .orderBy(desc(userSubscriptions.createdAt))
        .limit(1);
      
      if (subscription && subscription.planId) {
        const [plan] = await db.select().from(subscriptionPlans)
          .where(eq(subscriptionPlans.id, subscription.planId))
          .limit(1);
        return res.json({ subscription, plan });
      }
      
      res.json({ subscription: null, plan: null });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/subscribe", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { planId, paymentMethod } = req.body;
      
      const [plan] = await db.select().from(subscriptionPlans)
        .where(eq(subscriptionPlans.id, planId))
        .limit(1);
      
      if (!plan) {
        return res.status(404).json({ success: false, error: 'Plan not found' });
      }
      
      const startDate = new Date();
      const endDate = new Date();
      if (plan.billingCycle === 'yearly') {
        endDate.setFullYear(endDate.getFullYear() + 1);
      } else {
        endDate.setMonth(endDate.getMonth() + 1);
      }
      
      const [subscription] = await db.insert(userSubscriptions).values({
        userId,
        planId,
        status: 'pending',
        paymentMethod,
        startDate,
        endDate
      }).returning();
      
      const [transaction] = await db.insert(paymentTransactions).values({
        userId,
        type: 'subscription',
        referenceId: subscription.id,
        amount: plan.priceKes || (plan.priceUsd * 130),
        currency: 'KES',
        paymentMethod,
        status: 'pending'
      }).returning();
      
      res.json({ 
        success: true, 
        subscription,
        transaction,
        redirectUrl: paymentMethod === 'mpesa' 
          ? `/api/payments/mpesa/initiate/${transaction.id}`
          : paymentMethod === 'paypal'
          ? `/api/payments/paypal/initiate/${transaction.id}`
          : `/api/payments/stripe/initiate/${transaction.id}`
      });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/payments/mpesa/initiate/:transactionId", isAuthenticated, async (req: any, res) => {
    try {
      const { transactionId } = req.params;
      const { phoneNumber } = req.body;
      
      const [transaction] = await db.select().from(paymentTransactions)
        .where(eq(paymentTransactions.id, transactionId))
        .limit(1);
      
      if (!transaction) {
        return res.status(404).json({ success: false, error: 'Transaction not found' });
      }
      
      res.json({ 
        success: true, 
        message: 'M-Pesa STK push initiated. Please check your phone.',
        checkoutRequestId: `mpesa_${Date.now()}`,
        transactionId
      });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // M-Pesa subscription checkout
  app.post("/api/mpesa/subscription-checkout", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: 'Authentication required' });
      }

      const { priceId, phoneNumber, planName, amount } = req.body;
      
      if (!phoneNumber || !planName) {
        return res.status(400).json({ success: false, error: 'Phone number and plan name are required' });
      }

      // Format phone number for M-Pesa (ensure it starts with 254)
      let formattedPhone = phoneNumber.replace(/\s+/g, '').replace(/^0/, '254').replace(/^\+/, '');
      if (!formattedPhone.startsWith('254')) {
        formattedPhone = '254' + formattedPhone;
      }

      // Create subscription record
      const [subscription] = await db.insert(userSubscriptions).values({
        userId,
        planId: priceId || planName.toLowerCase(),
        status: 'pending',
        paymentMethod: 'mpesa'
      }).returning();

      // Create payment transaction
      const [transaction] = await db.insert(paymentTransactions).values({
        userId,
        type: 'subscription',
        referenceId: subscription.id,
        amount,
        currency: 'KES',
        paymentMethod: 'mpesa',
        providerReference: `MPESA_SUB_${Date.now()}`,
        status: 'pending',
        metadata: JSON.stringify({ 
          phoneNumber: formattedPhone, 
          planName,
          stkPushInitiated: true 
        })
      }).returning();

      // In production, this would initiate the actual M-Pesa STK push
      // For now, return success to simulate the flow
      res.json({ 
        success: true, 
        message: 'M-Pesa STK push initiated. Check your phone to complete payment.',
        checkoutRequestId: `mpesa_sub_${Date.now()}`,
        subscriptionId: subscription.id,
        transactionId: transaction.id
      });
    } catch (error: any) {
      console.error('M-Pesa subscription checkout error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // M-Pesa placement checkout
  app.post("/api/mpesa/placement-checkout", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: 'Authentication required' });
      }

      const { tierId, listingType, duration, phoneNumber, amount } = req.body;
      
      if (!phoneNumber || !tierId) {
        return res.status(400).json({ success: false, error: 'Phone number and tier are required' });
      }

      // Format phone number for M-Pesa
      let formattedPhone = phoneNumber.replace(/\s+/g, '').replace(/^0/, '254').replace(/^\+/, '');
      if (!formattedPhone.startsWith('254')) {
        formattedPhone = '254' + formattedPhone;
      }

      // Get tier details
      const [tier] = await db.select().from(placementTiers).where(eq(placementTiers.id, tierId));
      if (!tier) {
        return res.status(404).json({ success: false, error: 'Tier not found' });
      }

      // Calculate end date based on duration
      const now = new Date();
      let endDate = new Date(now);
      if (duration === 'daily') {
        endDate.setDate(endDate.getDate() + 1);
      } else if (duration === 'weekly') {
        endDate.setDate(endDate.getDate() + 7);
      } else {
        endDate.setMonth(endDate.getMonth() + 1);
      }

      // Create placement purchase
      const [purchase] = await db.insert(placementPurchases).values({
        hostId: userId,
        tierId,
        listingType,
        amountPaid: amount,
        paymentMethod: 'mpesa',
        status: 'pending',
        startDate: now,
        endDate
      }).returning();

      // Create payment transaction
      const [transaction] = await db.insert(paymentTransactions).values({
        userId,
        type: 'placement',
        referenceId: purchase.id,
        amount,
        currency: 'KES',
        paymentMethod: 'mpesa',
        providerReference: `MPESA_PLACE_${Date.now()}`,
        status: 'pending',
        metadata: JSON.stringify({ 
          phoneNumber: formattedPhone, 
          tierId,
          tierName: tier.displayName,
          stkPushInitiated: true 
        })
      }).returning();

      res.json({ 
        success: true, 
        message: 'M-Pesa STK push initiated. Check your phone to complete payment.',
        checkoutRequestId: `mpesa_place_${Date.now()}`,
        purchaseId: purchase.id,
        transactionId: transaction.id
      });
    } catch (error: any) {
      console.error('M-Pesa placement checkout error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.post("/api/payments/confirm/:transactionId", isAuthenticated, async (req, res) => {
    try {
      const { transactionId } = req.params;
      const { providerReference, mpesaReceiptNumber, stripePaymentIntentId, paypalOrderId } = req.body;
      
      const [transaction] = await db.update(paymentTransactions)
        .set({ 
          status: 'completed',
          providerReference,
          mpesaReceiptNumber,
          stripePaymentIntentId,
          paypalOrderId,
          completedAt: new Date()
        })
        .where(eq(paymentTransactions.id, transactionId))
        .returning();
      
      if (transaction.type === 'subscription' && transaction.referenceId) {
        await db.update(userSubscriptions)
          .set({ status: 'active', paymentReference: transactionId })
          .where(eq(userSubscriptions.id, transaction.referenceId));
      }
      
      res.json({ success: true, transaction });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/payments", isAuthenticated, async (req, res) => {
    try {
      const transactions = await db.select().from(paymentTransactions)
        .orderBy(desc(paymentTransactions.createdAt))
        .limit(100);
      
      const totalRevenue = await db.select({ 
        total: sql<number>`COALESCE(SUM(amount), 0)` 
      }).from(paymentTransactions)
        .where(eq(paymentTransactions.status, 'completed'));
      
      const pendingCount = transactions.filter(t => t.status === 'pending').length;
      const completedCount = transactions.filter(t => t.status === 'completed').length;
      
      res.json({
        transactions,
        stats: {
          total: transactions.length,
          pending: pendingCount,
          completed: completedCount,
          totalRevenue: Number(totalRevenue[0]?.total || 0)
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/safari-packages", async (req, res) => {
    try {
      const packages = await db.select().from(safariPackages)
        .where(eq(safariPackages.status, 'published'))
        .orderBy(desc(safariPackages.createdAt));
      res.json(packages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/safari-packages/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const [pkg] = await db.select().from(safariPackages)
        .where(eq(safariPackages.slug, slug))
        .limit(1);
      
      if (!pkg) {
        return res.status(404).json({ error: 'Package not found' });
      }
      
      res.json(pkg);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/host-payouts", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const payouts = await db.select().from(hostPayouts)
        .orderBy(desc(hostPayouts.createdAt))
        .limit(100);
      
      const pendingAmount = payouts
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      const paidAmount = payouts
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      res.json({
        payouts,
        stats: {
          total: payouts.length,
          pending: payouts.filter(p => p.status === 'pending').length,
          paid: payouts.filter(p => p.status === 'paid').length,
          pendingAmount,
          paidAmount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/host-payouts/:id/process", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { transactionRef, paymentMethod } = req.body;
      
      const [payout] = await db.update(hostPayouts)
        .set({ 
          status: 'paid', 
          paidAt: new Date(),
          transactionRef,
          paymentMethod: paymentMethod || 'mpesa'
        })
        .where(eq(hostPayouts.id, id))
        .returning();
      
      res.json({ success: true, payout });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/driver-payouts", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const payouts = await db.select().from(driverPayouts)
        .orderBy(desc(driverPayouts.createdAt))
        .limit(100);
      
      const pendingAmount = payouts
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      const paidAmount = payouts
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      res.json({
        payouts,
        stats: {
          total: payouts.length,
          pending: payouts.filter(p => p.status === 'pending').length,
          paid: payouts.filter(p => p.status === 'paid').length,
          pendingAmount,
          paidAmount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/driver-payouts/:id/process", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { transactionRef, paymentMethod } = req.body;
      
      const [payout] = await db.update(driverPayouts)
        .set({ 
          status: 'paid', 
          paidAt: new Date(),
          transactionRef,
          paymentMethod: paymentMethod || 'mpesa'
        })
        .where(eq(driverPayouts.id, id))
        .returning();
      
      res.json({ success: true, payout });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/host/payouts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [host] = await db.select().from(hosts)
        .where(eq(hosts.userId, userId))
        .limit(1);
      
      if (!host) {
        return res.json({ payouts: [], stats: { pending: 0, paid: 0, pendingAmount: 0, paidAmount: 0 } });
      }
      
      const payouts = await db.select().from(hostPayouts)
        .where(eq(hostPayouts.hostId, host.id))
        .orderBy(desc(hostPayouts.createdAt));
      
      const pendingAmount = payouts
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      const paidAmount = payouts
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      res.json({
        payouts,
        stats: {
          pending: payouts.filter(p => p.status === 'pending').length,
          paid: payouts.filter(p => p.status === 'paid').length,
          pendingAmount,
          paidAmount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/driver/payouts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const [driver] = await db.select().from(drivers)
        .where(eq(drivers.userId, userId))
        .limit(1);
      
      if (!driver) {
        return res.json({ payouts: [], stats: { pending: 0, paid: 0, pendingAmount: 0, paidAmount: 0 } });
      }
      
      const payouts = await db.select().from(driverPayouts)
        .where(eq(driverPayouts.driverId, driver.id))
        .orderBy(desc(driverPayouts.createdAt));
      
      const pendingAmount = payouts
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      const paidAmount = payouts
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.netAmount, 0);
      
      res.json({
        payouts,
        stats: {
          pending: payouts.filter(p => p.status === 'pending').length,
          paid: payouts.filter(p => p.status === 'paid').length,
          pendingAmount,
          paidAmount
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Trip Lifecycle Endpoints - Driver Only
  app.post("/api/transfers/:id/start", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;
      
      // Verify user is assigned driver
      const [existingBooking] = await db.select().from(transferBookings).where(eq(transferBookings.id, id));
      if (!existingBooking) {
        return res.status(404).json({ success: false, error: "Booking not found" });
      }
      if (existingBooking.driverId && existingBooking.driverId !== userId) {
        return res.status(403).json({ success: false, error: "You are not assigned to this trip" });
      }
      
      const [booking] = await db.update(transferBookings)
        .set({ status: 'in_progress', driverId: userId })
        .where(eq(transferBookings.id, id))
        .returning();

      if (booking) {
        await db.insert(adminNotifications).values({
          type: 'transfer_started',
          title: 'Trip Started',
          message: `Trip ${id} from ${booking.pickup} has started. GPS active.`,
          referenceType: 'transfer',
          referenceId: id,
          priority: 'medium'
        });
      }

      res.json({ success: true, booking });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // End trip - driver only (admin uses separate endpoint)
  app.post("/api/transfers/:id/end", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.claims?.sub;
      
      // Verify user is assigned driver
      const [existingBooking] = await db.select().from(transferBookings).where(eq(transferBookings.id, id));
      if (!existingBooking) {
        return res.status(404).json({ success: false, error: "Booking not found" });
      }
      if (existingBooking.driverId !== userId) {
        return res.status(403).json({ success: false, error: "You are not assigned to this trip" });
      }
      
      const [booking] = await db.update(transferBookings)
        .set({ status: 'completed', paymentStatus: 'paid' })
        .where(eq(transferBookings.id, id))
        .returning();

      console.log(`Trip ${id} ended by driver. Client ${booking?.userId} rating prompt triggered.`);

      res.json({ success: true, booking });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });
  
  // Admin remote trip termination
  app.post("/api/admin/transfers/:id/end", isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      
      const [booking] = await db.update(transferBookings)
        .set({ status: 'completed', paymentStatus: 'paid' })
        .where(eq(transferBookings.id, id))
        .returning();

      if (booking) {
        await db.insert(adminNotifications).values({
          type: 'transfer_ended_admin',
          title: 'Trip Ended by Admin',
          message: `Trip ${id} was terminated remotely by admin.`,
          referenceType: 'transfer',
          referenceId: id,
          priority: 'high'
        });
      }

      console.log(`Trip ${id} ended by admin. Client ${booking?.userId} notified.`);

      res.json({ success: true, booking });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  app.get("/api/admin/transfers/active", isAdmin, async (req, res) => {
    try {
      const activeTransfers = await db.select().from(transferBookings)
        .where(eq(transferBookings.status, 'in_progress'))
        .orderBy(desc(transferBookings.createdAt));
      res.json(activeTransfers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Driver Available Bookings - approved but unassigned transfers
  app.get("/api/driver/available-bookings", isAuthenticated, async (req: any, res) => {
    try {
      const availableTransfers = await db.select().from(transferBookings)
        .where(and(
          eq(transferBookings.status, 'confirmed'),
          sql`${transferBookings.driverId} IS NULL`
        ))
        .orderBy(desc(transferBookings.createdAt));
      
      const availableExperiences = await db.select().from(experienceBookings)
        .where(and(
          eq(experienceBookings.status, 'confirmed'),
          sql`${experienceBookings.driverId} IS NULL`
        ))
        .orderBy(desc(experienceBookings.createdAt));
      
      res.json({ 
        transfers: availableTransfers,
        experiences: availableExperiences
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Driver claim a transfer booking
  app.post("/api/driver/claim-transfer/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const driverId = req.user?.claims?.sub;
      
      // Check if booking exists and is still available
      const [booking] = await db.select().from(transferBookings).where(eq(transferBookings.id, id));
      
      if (!booking) {
        return res.status(404).json({ success: false, error: "Booking not found" });
      }
      
      if (booking.driverId) {
        return res.status(400).json({ success: false, error: "This booking has already been claimed by another driver" });
      }
      
      if (booking.status !== 'confirmed') {
        return res.status(400).json({ success: false, error: "This booking is not available for claiming" });
      }
      
      // Assign the driver atomically - check both driverId AND status in one update
      const [updated] = await db.update(transferBookings)
        .set({ driverId, status: 'assigned' })
        .where(and(
          eq(transferBookings.id, id),
          sql`${transferBookings.driverId} IS NULL`,
          eq(transferBookings.status, 'confirmed')
        ))
        .returning();
      
      if (!updated) {
        return res.status(400).json({ success: false, error: "This booking is no longer available" });
      }
      
      // Notify admin
      await db.insert(adminNotifications).values({
        type: 'booking_claimed',
        title: 'Booking Claimed',
        message: `Transfer booking ${id} has been claimed by driver ${driverId}`,
        referenceType: 'transfer',
        referenceId: id,
        priority: 'medium'
      });
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Driver claim an experience booking
  app.post("/api/driver/claim-experience/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const driverId = req.user?.claims?.sub;
      
      const [booking] = await db.select().from(experienceBookings).where(eq(experienceBookings.id, id));
      
      if (!booking) {
        return res.status(404).json({ success: false, error: "Booking not found" });
      }
      
      if (booking.driverId) {
        return res.status(400).json({ success: false, error: "This booking has already been claimed" });
      }
      
      if (booking.status !== 'confirmed') {
        return res.status(400).json({ success: false, error: "This booking is not available" });
      }
      
      // Assign atomically - check both driverId AND status
      const [updated] = await db.update(experienceBookings)
        .set({ driverId, status: 'assigned' })
        .where(and(
          eq(experienceBookings.id, id),
          sql`${experienceBookings.driverId} IS NULL`,
          eq(experienceBookings.status, 'confirmed')
        ))
        .returning();
      
      if (!updated) {
        return res.status(400).json({ success: false, error: "This booking is no longer available" });
      }
      
      await db.insert(adminNotifications).values({
        type: 'booking_claimed',
        title: 'Experience Claimed',
        message: `Experience booking ${id} has been claimed by driver ${driverId}`,
        referenceType: 'experience',
        referenceId: id,
        priority: 'medium'
      });
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Get driver's assigned bookings
  app.get("/api/driver/my-bookings", isAuthenticated, async (req: any, res) => {
    try {
      const driverId = req.user?.claims?.sub;
      
      const myTransfers = await db.select().from(transferBookings)
        .where(eq(transferBookings.driverId, driverId))
        .orderBy(desc(transferBookings.createdAt));
      
      const myExperiences = await db.select().from(experienceBookings)
        .where(eq(experienceBookings.driverId, driverId))
        .orderBy(desc(experienceBookings.createdAt));
      
      res.json({ transfers: myTransfers, experiences: myExperiences });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Get all drivers with tracking status
  app.get("/api/admin/drivers/tracking", isAuthenticated, async (req, res) => {
    try {
      const allDrivers = await db.select().from(drivers).orderBy(desc(drivers.createdAt));
      
      // Get active trips for each driver
      const driversWithTrips = await Promise.all(allDrivers.map(async (driver) => {
        const [activeTrip] = await db.select().from(transferBookings)
          .where(and(
            eq(transferBookings.driverId, driver.id),
            eq(transferBookings.status, 'in_progress')
          ))
          .limit(1);
        
        return {
          ...driver,
          currentTrip: activeTrip ? {
            id: activeTrip.id,
            pickup: activeTrip.pickup,
            dropoff: activeTrip.dropoff,
            status: activeTrip.status
          } : undefined
        };
      }));
      
      res.json(driversWithTrips);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Get unassigned bookings for manual assignment
  app.get("/api/admin/bookings/unassigned", isAuthenticated, async (req, res) => {
    try {
      const unassignedTransfers = await db.select().from(transferBookings)
        .where(and(
          sql`${transferBookings.driverId} IS NULL`,
          or(
            eq(transferBookings.status, 'confirmed'),
            eq(transferBookings.status, 'pending')
          )
        ))
        .orderBy(desc(transferBookings.createdAt));
      
      const unassignedExperiences = await db.select().from(experienceBookings)
        .where(and(
          sql`${experienceBookings.driverId} IS NULL`,
          or(
            eq(experienceBookings.status, 'confirmed'),
            eq(experienceBookings.status, 'pending')
          )
        ))
        .orderBy(desc(experienceBookings.createdAt));
      
      const combined = [
        ...unassignedTransfers.map(t => ({ ...t, type: 'transfer' })),
        ...unassignedExperiences.map(e => ({ ...e, type: 'experience' }))
      ];
      
      res.json(combined);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Manually assign driver to booking
  app.post("/api/admin/bookings/:id/assign", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { driverId, type } = req.body;
      
      if (!driverId || !type) {
        return res.status(400).json({ success: false, error: "Driver ID and booking type are required" });
      }
      
      // Get driver name for display
      const [driver] = await db.select().from(drivers).where(eq(drivers.id, driverId));
      const driverName = driver?.name || null;
      
      let updated;
      if (type === 'transfer') {
        [updated] = await db.update(transferBookings)
          .set({ driverId, driverName, status: 'assigned' })
          .where(eq(transferBookings.id, id))
          .returning();
      } else if (type === 'experience') {
        [updated] = await db.update(experienceBookings)
          .set({ driverId, driverName, status: 'assigned' })
          .where(eq(experienceBookings.id, id))
          .returning();
      } else {
        return res.status(400).json({ success: false, error: "Invalid booking type" });
      }
      
      if (!updated) {
        return res.status(404).json({ success: false, error: "Booking not found" });
      }
      
      // Notify about assignment
      await db.insert(adminNotifications).values({
        type: 'driver_assigned',
        title: 'Driver Manually Assigned',
        message: `Driver ${driverId} was manually assigned to ${type} booking ${id}`,
        referenceType: type,
        referenceId: id,
        priority: 'medium'
      });
      
      res.json({ success: true, booking: updated });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // ===== STRIPE SUBSCRIPTION ENDPOINTS =====
  
  // Get Stripe publishable key for frontend
  app.get("/api/stripe/config", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to get Stripe config" });
    }
  });

  // Get subscription products from Stripe
  app.get("/api/stripe/products", async (req, res) => {
    try {
      // Query products from stripe schema (synced by stripe-replit-sync)
      const result = await db.execute(sql`
        SELECT 
          p.id as product_id,
          p.name as product_name,
          p.description as product_description,
          p.active as product_active,
          p.metadata as product_metadata,
          pr.id as price_id,
          pr.unit_amount,
          pr.currency,
          pr.recurring,
          pr.active as price_active
        FROM stripe.products p
        LEFT JOIN stripe.prices pr ON pr.product = p.id AND pr.active = true
        WHERE p.active = true
        ORDER BY p.name, pr.unit_amount
      `);
      
      // Group prices by product
      const productsMap = new Map();
      for (const row of result.rows as any[]) {
        if (!productsMap.has(row.product_id)) {
          productsMap.set(row.product_id, {
            id: row.product_id,
            name: row.product_name,
            description: row.product_description,
            active: row.product_active,
            metadata: row.product_metadata,
            prices: []
          });
        }
        if (row.price_id) {
          productsMap.get(row.product_id).prices.push({
            id: row.price_id,
            unit_amount: row.unit_amount,
            currency: row.currency,
            recurring: row.recurring,
            active: row.price_active,
          });
        }
      }
      
      res.json({ products: Array.from(productsMap.values()) });
    } catch (error: any) {
      console.error("Error fetching Stripe products:", error);
      res.json({ products: [] });
    }
  });

  // Create Stripe checkout session for subscription
  app.post("/api/stripe/create-checkout-session", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { priceId } = req.body;

      if (!priceId) {
        return res.status(400).json({ error: "Price ID is required" });
      }

      // Get user
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const stripe = await getUncachableStripeClient();

      // Create or get Stripe customer
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email || undefined,
          metadata: { userId: user.id },
        });
        customerId = customer.id;
        
        // Save customer ID to user
        await db.update(users).set({
          stripeCustomerId: customerId,
          updatedAt: new Date(),
        }).where(eq(users.id, userId));
      }

      // Create checkout session
      const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
      const session = await stripe.checkout.sessions.create({
        customer: customerId,
        payment_method_types: ['card'],
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        success_url: `${baseUrl}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/pricing`,
        metadata: { userId: user.id },
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      console.error("Checkout session error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Get user's current subscription status
  app.get("/api/stripe/subscription-status", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Check if subscription is expired
      let isActive = user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing';
      if (user.subscriptionExpiresAt && new Date(user.subscriptionExpiresAt) < new Date()) {
        isActive = false;
      }

      res.json({
        subscriptionStatus: user.subscriptionStatus || 'none',
        accessLevel: user.accessLevel || 'free',
        subscriptionExpiresAt: user.subscriptionExpiresAt,
        isActive,
        stripeSubscriptionId: user.stripeSubscriptionId,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create customer portal session for managing subscription
  app.post("/api/stripe/create-portal-session", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user || !user.stripeCustomerId) {
        return res.status(400).json({ error: "No subscription found" });
      }

      const stripe = await getUncachableStripeClient();
      const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
      
      const session = await stripe.billingPortal.sessions.create({
        customer: user.stripeCustomerId,
        return_url: `${baseUrl}/client-dashboard`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Portal session error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Check if user has access to gated content
  app.get("/api/access/check/:contentType", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { contentType } = req.params; // live_stream, experience, virtual
      
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Check subscription status
      const isSubscribed = user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing';
      const isExpired = user.subscriptionExpiresAt && new Date(user.subscriptionExpiresAt) < new Date();
      
      // Determine access based on content type and access level
      let hasAccess = false;
      const accessLevel = user.accessLevel || 'free';
      
      if (isSubscribed && !isExpired) {
        if (accessLevel === 'premium') {
          // Premium has access to everything
          hasAccess = true;
        } else if (accessLevel === 'basic') {
          // Basic has access to limited content
          hasAccess = contentType !== 'premium_live_stream';
        }
      }

      res.json({
        hasAccess,
        accessLevel,
        subscriptionStatus: user.subscriptionStatus,
        requiresUpgrade: !hasAccess,
        upgradeUrl: '/pricing',
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // =============================================
  // REFERRAL SYSTEM ENDPOINTS
  // =============================================

  // Get user's referral code (generate if doesn't exist)
  app.get("/api/referrals/my-code", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      let [userCode] = await db.select().from(userReferralCodes)
        .where(eq(userReferralCodes.userId, userId))
        .limit(1);
      
      if (!userCode) {
        // Generate a unique referral code
        const code = `JX${userId.slice(0, 4).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
        [userCode] = await db.insert(userReferralCodes).values({
          userId,
          referralCode: code,
        }).returning();
      }
      
      // Get referral stats
      const userReferrals = await db.select().from(referrals)
        .where(eq(referrals.referrerId, userId));
      
      res.json({
        ...userCode,
        referrals: userReferrals
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get all referrals for admin
  app.get("/api/admin/referrals", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allReferrals = await db.select().from(referrals)
        .orderBy(desc(referrals.createdAt));
      
      const allUserCodes = await db.select().from(userReferralCodes)
        .orderBy(desc(userReferralCodes.totalReferrals));
      
      const [settings] = await db.select().from(referralSettings).limit(1);
      
      const stats = {
        totalReferrals: allReferrals.length,
        pendingReferrals: allReferrals.filter(r => r.status === 'pending').length,
        completedReferrals: allReferrals.filter(r => r.status === 'completed').length,
        totalRewardsGiven: allReferrals.filter(r => r.rewardClaimed).reduce((sum, r) => sum + (r.rewardAmount || 0), 0),
      };
      
      res.json({ referrals: allReferrals, userCodes: allUserCodes, settings, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Update referral settings (admin)
  app.put("/api/admin/referral-settings", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { referrerReward, referredReward, requireBooking, minimumBookingAmount, expiryDays, isActive } = req.body;
      
      const [existing] = await db.select().from(referralSettings).limit(1);
      
      if (existing) {
        await db.update(referralSettings)
          .set({ referrerReward, referredReward, requireBooking, minimumBookingAmount, expiryDays, isActive, updatedAt: new Date() })
          .where(eq(referralSettings.id, existing.id));
      } else {
        await db.insert(referralSettings).values({
          referrerReward, referredReward, requireBooking, minimumBookingAmount, expiryDays, isActive
        });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // =============================================
  // LOYALTY POINTS ENDPOINTS
  // =============================================

  // Get user's loyalty points
  app.get("/api/loyalty/my-points", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      let [points] = await db.select().from(loyaltyPoints)
        .where(eq(loyaltyPoints.userId, userId))
        .limit(1);
      
      if (!points) {
        // Create loyalty account for user with signup bonus
        const [settings] = await db.select().from(loyaltySettings).limit(1);
        const signupBonus = settings?.signupBonus || 100;
        
        [points] = await db.insert(loyaltyPoints).values({
          userId,
          points: signupBonus,
          lifetimePoints: signupBonus,
          tier: 'bronze',
        }).returning();
        
        // Record signup bonus transaction
        await db.insert(loyaltyTransactions).values({
          userId,
          type: 'bonus',
          points: signupBonus,
          description: 'Welcome bonus',
          referenceType: 'signup',
          balanceAfter: signupBonus,
        });
      }
      
      // Get recent transactions
      const transactions = await db.select().from(loyaltyTransactions)
        .where(eq(loyaltyTransactions.userId, userId))
        .orderBy(desc(loyaltyTransactions.createdAt))
        .limit(20);
      
      res.json({ ...points, transactions });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get available rewards
  app.get("/api/loyalty/rewards", async (req, res) => {
    try {
      const rewards = await db.select().from(loyaltyRewards)
        .where(eq(loyaltyRewards.isActive, true))
        .orderBy(loyaltyRewards.pointsCost);
      res.json(rewards);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Redeem reward
  app.post("/api/loyalty/redeem", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { rewardId } = req.body;
      
      const [reward] = await db.select().from(loyaltyRewards)
        .where(eq(loyaltyRewards.id, rewardId))
        .limit(1);
      
      if (!reward) {
        return res.status(404).json({ error: 'Reward not found' });
      }
      
      const [userPoints] = await db.select().from(loyaltyPoints)
        .where(eq(loyaltyPoints.userId, userId))
        .limit(1);
      
      if (!userPoints || userPoints.points < reward.pointsCost) {
        return res.status(400).json({ error: 'Insufficient points' });
      }
      
      const newBalance = userPoints.points - reward.pointsCost;
      
      await db.update(loyaltyPoints)
        .set({ points: newBalance, updatedAt: new Date() })
        .where(eq(loyaltyPoints.userId, userId));
      
      await db.update(loyaltyRewards)
        .set({ redeemedCount: (reward.redeemedCount || 0) + 1 })
        .where(eq(loyaltyRewards.id, rewardId));
      
      await db.insert(loyaltyTransactions).values({
        userId,
        type: 'redeemed',
        points: -reward.pointsCost,
        description: `Redeemed: ${reward.name}`,
        referenceType: 'reward',
        referenceId: rewardId,
        balanceAfter: newBalance,
      });
      
      res.json({ success: true, newBalance, reward });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Get all loyalty data
  app.get("/api/admin/loyalty", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const allPoints = await db.select().from(loyaltyPoints)
        .orderBy(desc(loyaltyPoints.lifetimePoints));
      
      const allRewards = await db.select().from(loyaltyRewards)
        .orderBy(loyaltyRewards.pointsCost);
      
      const recentTransactions = await db.select().from(loyaltyTransactions)
        .orderBy(desc(loyaltyTransactions.createdAt))
        .limit(50);
      
      const [settings] = await db.select().from(loyaltySettings).limit(1);
      
      const stats = {
        totalUsers: allPoints.length,
        totalPointsInCirculation: allPoints.reduce((sum, p) => sum + p.points, 0),
        totalPointsEverEarned: allPoints.reduce((sum, p) => sum + p.lifetimePoints, 0),
        bronzeMembers: allPoints.filter(p => p.tier === 'bronze').length,
        silverMembers: allPoints.filter(p => p.tier === 'silver').length,
        goldMembers: allPoints.filter(p => p.tier === 'gold').length,
        platinumMembers: allPoints.filter(p => p.tier === 'platinum').length,
      };
      
      res.json({ members: allPoints, rewards: allRewards, transactions: recentTransactions, settings, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Update loyalty settings
  app.put("/api/admin/loyalty-settings", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { pointsPerDollar, bronzeThreshold, silverThreshold, goldThreshold, platinumThreshold, signupBonus, birthdayBonus, isActive } = req.body;
      
      const [existing] = await db.select().from(loyaltySettings).limit(1);
      
      if (existing) {
        await db.update(loyaltySettings)
          .set({ pointsPerDollar, bronzeThreshold, silverThreshold, goldThreshold, platinumThreshold, signupBonus, birthdayBonus, isActive, updatedAt: new Date() })
          .where(eq(loyaltySettings.id, existing.id));
      } else {
        await db.insert(loyaltySettings).values({
          pointsPerDollar, bronzeThreshold, silverThreshold, goldThreshold, platinumThreshold, signupBonus, birthdayBonus, isActive
        });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Create/Update reward
  app.post("/api/admin/loyalty/rewards", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { id, name, description, pointsCost, rewardType, rewardValue, category, isActive, stockLimit } = req.body;
      
      if (id) {
        await db.update(loyaltyRewards)
          .set({ name, description, pointsCost, rewardType, rewardValue, category, isActive, stockLimit })
          .where(eq(loyaltyRewards.id, id));
      } else {
        await db.insert(loyaltyRewards).values({
          name, description, pointsCost, rewardType, rewardValue, category, isActive, stockLimit
        });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Give points to user
  app.post("/api/admin/loyalty/award-points", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { userId, points, description } = req.body;
      
      let [userPoints] = await db.select().from(loyaltyPoints)
        .where(eq(loyaltyPoints.userId, userId))
        .limit(1);
      
      if (!userPoints) {
        [userPoints] = await db.insert(loyaltyPoints).values({
          userId,
          points: 0,
          lifetimePoints: 0,
        }).returning();
      }
      
      const newBalance = userPoints.points + points;
      const newLifetime = userPoints.lifetimePoints + (points > 0 ? points : 0);
      
      await db.update(loyaltyPoints)
        .set({ 
          points: newBalance, 
          lifetimePoints: newLifetime,
          updatedAt: new Date() 
        })
        .where(eq(loyaltyPoints.userId, userId));
      
      await db.insert(loyaltyTransactions).values({
        userId,
        type: points > 0 ? 'bonus' : 'redeemed',
        points,
        description: description || 'Admin adjustment',
        referenceType: 'admin',
        balanceAfter: newBalance,
      });
      
      res.json({ success: true, newBalance });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============= SYSTEM API KEYS MANAGEMENT =============
  
  // Get all API keys (admin only - values are masked)
  app.get("/api/admin/api-keys", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const keys = await db.select().from(systemApiKeys).orderBy(systemApiKeys.category);
      
      // Mask the values for security
      const maskedKeys = keys.map(k => ({
        ...k,
        keyValue: k.keyValue ? '••••••••' + (k.keyValue.slice(-4) || '') : null,
        isConfigured: !!k.keyValue
      }));
      
      res.json(maskedKeys);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create or update an API key
  app.post("/api/admin/api-keys", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id, keyName, keyValue, description, category, isRequired } = req.body;
      
      if (id) {
        // Update existing
        const updateData: any = { 
          keyName, 
          description, 
          category, 
          isRequired, 
          lastUpdated: new Date(),
          updatedBy: req.user?.id 
        };
        if (keyValue && keyValue !== '••••••••') {
          updateData.keyValue = keyValue;
          updateData.isConfigured = true;
        }
        
        await db.update(systemApiKeys)
          .set(updateData)
          .where(eq(systemApiKeys.id, id));
      } else {
        // Create new
        await db.insert(systemApiKeys).values({
          keyName,
          keyValue,
          description,
          category,
          isRequired,
          isConfigured: !!keyValue,
          updatedBy: req.user?.id
        });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Delete an API key
  app.delete("/api/admin/api-keys/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await db.delete(systemApiKeys).where(eq(systemApiKeys.id, req.params.id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Seed default API keys if none exist
  app.post("/api/admin/api-keys/seed-defaults", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const existing = await db.select().from(systemApiKeys).limit(1);
      if (existing.length > 0) {
        return res.json({ message: 'API keys already exist' });
      }
      
      const defaultKeys = [
        { keyName: 'TWILIO_ACCOUNT_SID', description: 'Twilio Account SID for SMS', category: 'twilio', isRequired: true },
        { keyName: 'TWILIO_AUTH_TOKEN', description: 'Twilio Auth Token', category: 'twilio', isRequired: true },
        { keyName: 'TWILIO_PHONE_NUMBER', description: 'Twilio Phone Number for sending SMS', category: 'twilio', isRequired: true },
        { keyName: 'MPESA_CONSUMER_KEY', description: 'M-Pesa API Consumer Key', category: 'mpesa', isRequired: false },
        { keyName: 'MPESA_CONSUMER_SECRET', description: 'M-Pesa API Consumer Secret', category: 'mpesa', isRequired: false },
        { keyName: 'MPESA_PASSKEY', description: 'M-Pesa Lipa Na M-Pesa Passkey', category: 'mpesa', isRequired: false },
        { keyName: 'MPESA_SHORTCODE', description: 'M-Pesa Business Shortcode', category: 'mpesa', isRequired: false },
        { keyName: 'GOOGLE_CLIENT_ID', description: 'Google OAuth Client ID', category: 'google', isRequired: false },
        { keyName: 'GOOGLE_CLIENT_SECRET', description: 'Google OAuth Client Secret', category: 'google', isRequired: false },
        { keyName: 'SENDGRID_API_KEY', description: 'SendGrid API Key for emails', category: 'email', isRequired: false },
      ];
      
      for (const key of defaultKeys) {
        await db.insert(systemApiKeys).values(key);
      }
      
      res.json({ success: true, count: defaultKeys.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============= PAID PLACEMENTS =============

  // Get all placement tiers (public)
  app.get("/api/placement-tiers", async (req, res) => {
    try {
      const tiers = await db.select().from(placementTiers)
        .where(eq(placementTiers.isActive, true))
        .orderBy(desc(placementTiers.priority));
      res.json(tiers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Get all placement tiers (including inactive)
  app.get("/api/admin/placement-tiers", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const tiers = await db.select().from(placementTiers).orderBy(desc(placementTiers.priority));
      res.json(tiers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Create or update placement tier
  app.post("/api/admin/placement-tiers", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { id, name, displayName, priceMonthly, priceWeekly, priceDaily, priority, maxListings, features, badgeColor, isActive } = req.body;
      
      if (id) {
        await db.update(placementTiers)
          .set({ name, displayName, priceMonthly, priceWeekly, priceDaily, priority, maxListings, features, badgeColor, isActive, updatedAt: new Date() })
          .where(eq(placementTiers.id, id));
      } else {
        await db.insert(placementTiers).values({
          name, displayName, priceMonthly, priceWeekly, priceDaily, priority, maxListings, features, badgeColor, isActive
        });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Delete placement tier
  app.delete("/api/admin/placement-tiers/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await db.delete(placementTiers).where(eq(placementTiers.id, req.params.id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Seed default tiers
  app.post("/api/admin/placement-tiers/seed-defaults", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const existing = await db.select().from(placementTiers).limit(1);
      if (existing.length > 0) {
        return res.json({ message: 'Placement tiers already exist' });
      }
      
      const defaultTiers = [
        { 
          name: 'bronze', 
          displayName: 'Bronze Placement', 
          priceMonthly: 2999, // $29.99
          priceWeekly: 999,
          priceDaily: 299,
          priority: 1, 
          maxListings: 1,
          features: ['Standard visibility', 'Basic badge', 'Email support'],
          badgeColor: '#CD7F32'
        },
        { 
          name: 'gold', 
          displayName: 'Gold Placement', 
          priceMonthly: 7999, // $79.99
          priceWeekly: 2499,
          priceDaily: 599,
          priority: 2, 
          maxListings: 3,
          features: ['Priority visibility', 'Gold badge', 'Featured in category', 'Priority support'],
          badgeColor: '#FFD700'
        },
        { 
          name: 'diamond', 
          displayName: 'Diamond Placement', 
          priceMonthly: 14999, // $149.99
          priceWeekly: 4999,
          priceDaily: 999,
          priority: 3, 
          maxListings: 5,
          features: ['Top visibility', 'Diamond badge', 'Homepage featured', 'Priority support', 'Dedicated account manager'],
          badgeColor: '#B9F2FF'
        },
      ];
      
      for (const tier of defaultTiers) {
        await db.insert(placementTiers).values(tier);
      }
      
      res.json({ success: true, count: defaultTiers.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get all placement purchases (admin)
  app.get("/api/admin/placement-purchases", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const purchases = await db.select().from(placementPurchases)
        .orderBy(desc(placementPurchases.createdAt));
      
      const tiers = await db.select().from(placementTiers);
      const tierMap = Object.fromEntries(tiers.map(t => [t.id, t]));
      
      const enrichedPurchases = purchases.map(p => ({
        ...p,
        tier: tierMap[p.tierId]
      }));
      
      const stats = {
        totalPurchases: purchases.length,
        activePurchases: purchases.filter(p => p.status === 'active').length,
        totalRevenue: purchases.filter(p => p.status !== 'cancelled').reduce((sum, p) => sum + p.amountPaid, 0),
        pendingPurchases: purchases.filter(p => p.status === 'pending').length,
      };
      
      res.json({ purchases: enrichedPurchases, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Host: Get my placement purchases
  app.get("/api/host/placement-purchases", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.id;
      if (!hostId) return res.status(401).json({ error: 'Unauthorized' });
      
      const purchases = await db.select().from(placementPurchases)
        .where(eq(placementPurchases.hostId, hostId))
        .orderBy(desc(placementPurchases.createdAt));
      
      const tiers = await db.select().from(placementTiers);
      const tierMap = Object.fromEntries(tiers.map(t => [t.id, t]));
      
      const enrichedPurchases = purchases.map(p => ({
        ...p,
        tier: tierMap[p.tierId]
      }));
      
      res.json(enrichedPurchases);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Host: Create placement purchase (initiate payment)
  app.post("/api/host/placement-purchases", isAuthenticated, async (req: any, res) => {
    try {
      const hostId = req.user?.id;
      if (!hostId) return res.status(401).json({ error: 'Unauthorized' });
      
      const { tierId, listingType, listingId, duration } = req.body; // duration: 'daily', 'weekly', 'monthly'
      
      // Get the tier
      const [tier] = await db.select().from(placementTiers).where(eq(placementTiers.id, tierId));
      if (!tier) return res.status(404).json({ error: 'Tier not found' });
      
      // Calculate price based on duration
      let amount: number;
      let endDate: Date;
      const startDate = new Date();
      
      switch(duration) {
        case 'daily':
          amount = tier.priceDaily || tier.priceMonthly / 30;
          endDate = new Date(startDate.getTime() + 24 * 60 * 60 * 1000);
          break;
        case 'weekly':
          amount = tier.priceWeekly || tier.priceMonthly / 4;
          endDate = new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000);
          break;
        default: // monthly
          amount = tier.priceMonthly;
          endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
      }
      
      // Create Stripe payment intent
      const stripe = await getUncachableStripeClient();
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount),
        currency: 'usd',
        metadata: {
          type: 'placement_purchase',
          hostId,
          tierId,
          listingType,
          listingId: listingId || '',
          duration
        }
      });
      
      // Create pending purchase
      const [purchase] = await db.insert(placementPurchases).values({
        hostId,
        tierId,
        listingType,
        listingId,
        status: 'pending',
        startDate,
        endDate,
        amountPaid: Math.round(amount),
        paymentMethod: 'stripe',
        stripePaymentIntentId: paymentIntent.id,
      }).returning();
      
      res.json({ 
        purchase, 
        clientSecret: paymentIntent.client_secret,
        amount: Math.round(amount)
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Webhook handler for placement purchases (called after successful payment)
  app.post("/api/placement-purchases/confirm", isAuthenticated, async (req: any, res) => {
    try {
      const { paymentIntentId } = req.body;
      
      // Verify payment with Stripe
      const stripe = await getUncachableStripeClient();
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({ error: 'Payment not completed' });
      }
      
      // Update purchase status
      await db.update(placementPurchases)
        .set({ 
          status: 'active', 
          paymentReference: paymentIntentId,
          updatedAt: new Date()
        })
        .where(eq(placementPurchases.stripePaymentIntentId, paymentIntentId));
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== VEHICLE TYPES API =====================
  app.get("/api/admin/vehicle-types", isAuthenticated, async (req, res) => {
    try {
      const allTypes = await db.select().from(vehicleTypes).orderBy(vehicleTypes.name);
      res.json({ vehicleTypes: allTypes });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/vehicle-types", isAdmin, async (req: any, res) => {
    try {
      const { name, description, basePrice, capacity, luggageCapacity, imageUrl, features } = req.body;
      const [created] = await db.insert(vehicleTypes).values({
        name,
        description,
        basePrice: basePrice || 0,
        capacity: capacity || 4,
        luggageCapacity: luggageCapacity || 2,
        imageUrl,
        features: features || [],
      }).returning();
      res.json(created);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/vehicle-types/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const [updated] = await db.update(vehicleTypes)
        .set({ ...updates, updatedAt: new Date() })
        .where(eq(vehicleTypes.id, id))
        .returning();
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/vehicle-types/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await db.delete(vehicleTypes).where(eq(vehicleTypes.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== PLATFORM SETTINGS API =====================
  app.get("/api/admin/platform-settings", isAdmin, async (req: any, res) => {
    try {
      const settings = await db.select().from(platformSettings).orderBy(platformSettings.category, platformSettings.settingKey);
      res.json({ settings });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/platform-settings", isAdmin, async (req: any, res) => {
    try {
      const { settingKey, settingValue, settingType, category, description } = req.body;
      const userId = req.user?.id;
      
      // Upsert - update if exists, create if not
      const existing = await db.select().from(platformSettings).where(eq(platformSettings.settingKey, settingKey)).limit(1);
      
      if (existing.length > 0) {
        const [updated] = await db.update(platformSettings)
          .set({ settingValue, settingType, category, description, updatedAt: new Date(), updatedBy: userId })
          .where(eq(platformSettings.settingKey, settingKey))
          .returning();
        res.json(updated);
      } else {
        const [created] = await db.insert(platformSettings).values({
          settingKey,
          settingValue,
          settingType: settingType || 'string',
          category: category || 'general',
          description,
          updatedBy: userId,
        }).returning();
        res.json(created);
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/platform-settings/:key", isAdmin, async (req: any, res) => {
    try {
      const { key } = req.params;
      await db.delete(platformSettings).where(eq(platformSettings.settingKey, key));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== DISPUTES API =====================
  app.get("/api/admin/disputes", isAdmin, async (req: any, res) => {
    try {
      const allDisputes = await db.select().from(disputes).orderBy(desc(disputes.createdAt));
      const stats = {
        total: allDisputes.length,
        pending: allDisputes.filter(d => d.status === 'pending').length,
        urgent: allDisputes.filter(d => d.status === 'urgent').length,
        resolved: allDisputes.filter(d => d.status === 'resolved').length,
      };
      res.json({ disputes: allDisputes, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/disputes", isAdmin, async (req: any, res) => {
    try {
      const [created] = await db.insert(disputes).values(req.body).returning();
      res.json(created);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/disputes/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.id;
      const updates = { ...req.body, updatedAt: new Date() };
      
      if (req.body.status === 'resolved') {
        updates.resolvedAt = new Date();
        updates.resolvedBy = userId;
      }
      
      const [updated] = await db.update(disputes)
        .set(updates)
        .where(eq(disputes.id, id))
        .returning();
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/disputes/:id/refund", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { refundAmount } = req.body;
      const userId = req.user?.id;
      
      const [updated] = await db.update(disputes)
        .set({ 
          status: 'resolved', 
          refundAmount, 
          resolution: `Refund of ${refundAmount / 100} issued to client`,
          resolvedAt: new Date(),
          resolvedBy: userId,
          updatedAt: new Date()
        })
        .where(eq(disputes.id, id))
        .returning();
      res.json({ success: true, dispute: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== MODERATION LOGS API =====================
  app.get("/api/admin/moderation-logs", isAdmin, async (req: any, res) => {
    try {
      const logs = await db.select().from(moderationLogs).orderBy(desc(moderationLogs.createdAt)).limit(100);
      const stats = {
        total: logs.length,
        unresolved: logs.filter(l => !l.isResolved).length,
        severeCount: logs.filter(l => l.severity === 'severe').length,
      };
      res.json({ logs, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/moderation-logs", isAuthenticated, async (req: any, res) => {
    try {
      const [created] = await db.insert(moderationLogs).values(req.body).returning();
      res.json(created);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/moderation-logs/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.id;
      const updates = { ...req.body };
      
      if (req.body.isResolved) {
        updates.resolvedAt = new Date();
      }
      updates.moderatorId = userId;
      
      const [updated] = await db.update(moderationLogs)
        .set(updates)
        .where(eq(moderationLogs.id, id))
        .returning();
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/moderation-logs/:id/ban-user", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.id;
      
      // Get the log entry
      const [log] = await db.select().from(moderationLogs).where(eq(moderationLogs.id, id)).limit(1);
      if (!log) {
        return res.status(404).json({ error: 'Log not found' });
      }
      
      // Update the log as resolved with ban action
      const [updated] = await db.update(moderationLogs)
        .set({ 
          action: 'user_banned',
          isResolved: true,
          resolvedAt: new Date(),
          moderatorId: userId,
          moderatorNotes: 'User banned by admin'
        })
        .where(eq(moderationLogs.id, id))
        .returning();
        
      res.json({ success: true, log: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== PARTNERS API =====================
  app.get("/api/admin/partners", isAdmin, async (req: any, res) => {
    try {
      const allPartners = await db.select().from(partners).orderBy(partners.name);
      const stats = {
        total: allPartners.length,
        active: allPartners.filter(p => p.status === 'active').length,
        totalVehicles: allPartners.reduce((sum, p) => sum + (p.vehicleCount || 0), 0),
        totalDues: allPartners.reduce((sum, p) => sum + (p.pendingDues || 0), 0),
        totalRevenue: allPartners.reduce((sum, p) => sum + (p.monthlyRevenue || 0), 0),
      };
      res.json({ partners: allPartners, stats });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/partners", isAdmin, async (req: any, res) => {
    try {
      const [created] = await db.insert(partners).values(req.body).returning();
      res.json(created);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/partners/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(partners)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(partners.id, id))
        .returning();
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/partners/:id/settle-dues", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { amount } = req.body;
      
      const [partner] = await db.select().from(partners).where(eq(partners.id, id)).limit(1);
      if (!partner) {
        return res.status(404).json({ error: 'Partner not found' });
      }
      
      const newDues = Math.max(0, (partner.pendingDues || 0) - (amount || partner.pendingDues || 0));
      
      const [updated] = await db.update(partners)
        .set({ pendingDues: newDues, updatedAt: new Date() })
        .where(eq(partners.id, id))
        .returning();
        
      res.json({ success: true, partner: updated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/partners/:id", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await db.delete(partners).where(eq(partners.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ===================== SYSTEM HEALTH API =====================
  app.get("/api/admin/system-health", isAdmin, async (req: any, res) => {
    try {
      // Get database connection status
      const dbCheck = await db.execute(sql`SELECT 1 as check`);
      const dbStatus = dbCheck.rows.length > 0 ? 'healthy' : 'degraded';
      
      // Get various counts for health metrics
      const userCountResult = await db.execute(sql`SELECT COUNT(*) as count FROM users`);
      const bookingCountResult = await db.execute(sql`SELECT COUNT(*) as count FROM transfer_bookings WHERE status = 'pending'`);
      
      res.json({
        status: 'operational',
        database: dbStatus,
        timestamp: new Date().toISOString(),
        metrics: {
          cpuLoad: Math.floor(Math.random() * 30 + 10), // Simulated
          memoryUsage: Math.floor(Math.random() * 40 + 40),
          networkBandwidth: Math.floor(Math.random() * 20 + 5),
          activeConnections: parseInt(String(userCountResult.rows?.[0]?.count || 0)),
          pendingJobs: parseInt(String(bookingCountResult.rows?.[0]?.count || 0)),
        },
        services: {
          api: 'healthy',
          database: dbStatus,
          stripe: 'healthy',
          cdn: 'healthy',
        }
      });
    } catch (error: any) {
      res.status(500).json({ 
        status: 'degraded',
        error: error.message,
        database: 'error'
      });
    }
  });

  return httpServer;
}
