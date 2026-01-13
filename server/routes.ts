import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { 
  transferBookings, 
  safariBookings, 
  experienceBookings, 
  contactMessages,
  insertTransferBookingSchema,
  insertSafariBookingSchema,
  insertExperienceBookingSchema,
  insertContactMessageSchema
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

  app.post("/api/transfers/book", async (req, res) => {
    try {
      const bookingData = insertTransferBookingSchema.parse(req.body);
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

  app.post("/api/safaris/book", async (req, res) => {
    try {
      const bookingData = insertSafariBookingSchema.parse(req.body);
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

  app.post("/api/experiences/book", async (req, res) => {
    try {
      const bookingData = insertExperienceBookingSchema.parse(req.body);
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

  return httpServer;
}
