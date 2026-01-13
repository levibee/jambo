import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

export const transferBookings = pgTable("transfer_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  transferType: varchar("transfer_type").notNull(),
  pickup: varchar("pickup").notNull(),
  dropoff: varchar("dropoff").notNull(),
  date: varchar("date").notNull(),
  time: varchar("time").notNull(),
  passengers: integer("passengers").notNull().default(1),
  vehicleType: varchar("vehicle_type").notNull(),
  distance: integer("distance"),
  estimatedPrice: integer("estimated_price"),
  status: varchar("status").notNull().default("pending"),
  driverName: varchar("driver_name"),
  driverPhone: varchar("driver_phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTransferBookingSchema = createInsertSchema(transferBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertTransferBooking = z.infer<typeof insertTransferBookingSchema>;
export type TransferBooking = typeof transferBookings.$inferSelect;

export const safariBookings = pgTable("safari_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  safariName: varchar("safari_name").notNull(),
  startDate: varchar("start_date").notNull(),
  guests: integer("guests").notNull().default(1),
  packageType: varchar("package_type").notNull(),
  totalPrice: integer("total_price"),
  status: varchar("status").notNull().default("pending"),
  specialRequests: text("special_requests"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSafariBookingSchema = createInsertSchema(safariBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertSafariBooking = z.infer<typeof insertSafariBookingSchema>;
export type SafariBooking = typeof safariBookings.$inferSelect;

export const experienceBookings = pgTable("experience_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  experienceName: varchar("experience_name").notNull(),
  date: varchar("date").notNull(),
  time: varchar("time"),
  guests: integer("guests").notNull().default(1),
  totalPrice: integer("total_price"),
  status: varchar("status").notNull().default("pending"),
  specialRequests: text("special_requests"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExperienceBookingSchema = createInsertSchema(experienceBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertExperienceBooking = z.infer<typeof insertExperienceBookingSchema>;
export type ExperienceBooking = typeof experienceBookings.$inferSelect;

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").notNull(),
  subject: varchar("subject"),
  message: text("message").notNull(),
  status: varchar("status").notNull().default("unread"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
