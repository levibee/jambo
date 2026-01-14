import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { 
  transferBookings, 
  safariBookings, 
  experienceBookings, 
  contactMessages,
  drivers,
  virtualSessions,
  subscriptions,
  hosts,
  profileChangeRequests,
  insertTransferBookingSchema,
  insertSafariBookingSchema,
  insertExperienceBookingSchema,
  insertContactMessageSchema,
  insertDriverSchema,
  insertHostSchema,
  insertProfileChangeRequestSchema
} from "@shared/schema";
import { eq, desc, sql, count } from "drizzle-orm";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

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

  app.post("/api/experiences/book", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ success: false, error: "You must be logged in to book an experience" });
      }
      const bookingData = insertExperienceBookingSchema.parse({
        ...req.body,
        userId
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

  return httpServer;
}
