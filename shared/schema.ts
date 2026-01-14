import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

export const drivers = pgTable("drivers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email"),
  phone: varchar("phone").notNull(),
  vehicleType: varchar("vehicle_type").notNull(),
  vehiclePlate: varchar("vehicle_plate").notNull(),
  city: varchar("city").notNull(),
  status: varchar("status").notNull().default("offline"),
  verified: boolean("verified").default(false),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5"),
  totalTrips: integer("total_trips").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDriverSchema = createInsertSchema(drivers).omit({
  id: true,
  createdAt: true,
});

export type InsertDriver = z.infer<typeof insertDriverSchema>;
export type Driver = typeof drivers.$inferSelect;

export const transferBookings = pgTable("transfer_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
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
  driverId: varchar("driver_id"),
  driverName: varchar("driver_name"),
  driverPhone: varchar("driver_phone"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").default("pending"),
  assignedAt: timestamp("assigned_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTransferBookingSchema = createInsertSchema(transferBookings).omit({
  id: true,
  createdAt: true,
  assignedAt: true,
});

export type InsertTransferBooking = z.infer<typeof insertTransferBookingSchema>;
export type TransferBooking = typeof transferBookings.$inferSelect;

export const safariBookings = pgTable("safari_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  safariName: varchar("safari_name").notNull(),
  startDate: varchar("start_date").notNull(),
  guests: integer("guests").notNull().default(1),
  packageType: varchar("package_type").notNull(),
  totalPrice: integer("total_price"),
  status: varchar("status").notNull().default("pending"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").default("pending"),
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
  userId: varchar("user_id").notNull(),
  experienceName: varchar("experience_name").notNull(),
  date: varchar("date").notNull(),
  time: varchar("time"),
  guests: integer("guests").notNull().default(1),
  totalPrice: integer("total_price"),
  status: varchar("status").notNull().default("pending"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").default("pending"),
  specialRequests: text("special_requests"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExperienceBookingSchema = createInsertSchema(experienceBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertExperienceBooking = z.infer<typeof insertExperienceBookingSchema>;
export type ExperienceBooking = typeof experienceBookings.$inferSelect;

export const virtualSessions = pgTable("virtual_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  hostId: varchar("host_id"),
  hostName: varchar("host_name").notNull(),
  description: text("description"),
  priceUsd: decimal("price_usd", { precision: 10, scale: 2 }).default("0"),
  scheduledTime: timestamp("scheduled_time"),
  accessType: varchar("access_type").notNull().default("free"),
  status: varchar("status").notNull().default("pending"),
  viewers: integer("viewers").default(0),
  freeMode: boolean("free_mode").default(true),
  thumbnailUrl: varchar("thumbnail_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVirtualSessionSchema = createInsertSchema(virtualSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertVirtualSession = z.infer<typeof insertVirtualSessionSchema>;
export type VirtualSession = typeof virtualSessions.$inferSelect;

export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  planName: varchar("plan_name").notNull(),
  priceUsd: decimal("price_usd", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status").notNull().default("active"),
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;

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

export const hosts = pgTable("hosts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: varchar("name").notNull(),
  email: varchar("email"),
  phone: varchar("phone"),
  bio: text("bio"),
  location: varchar("location"),
  specialization: varchar("specialization"),
  profilePhotoUrl: varchar("profile_photo_url"),
  idCardUrl: varchar("id_card_url"),
  passportUrl: varchar("passport_url"),
  certificateUrl: varchar("certificate_url"),
  documentStatus: varchar("document_status").notNull().default("pending"),
  verified: boolean("verified").default(false),
  status: varchar("status").notNull().default("pending"),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5"),
  totalExperiences: integer("total_experiences").default(0),
  totalEarnings: integer("total_earnings").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertHostSchema = createInsertSchema(hosts).omit({
  id: true,
  createdAt: true,
});

export type InsertHost = z.infer<typeof insertHostSchema>;
export type Host = typeof hosts.$inferSelect;

export const profileChangeRequests = pgTable("profile_change_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  userType: varchar("user_type").notNull(),
  fieldName: varchar("field_name").notNull(),
  oldValue: varchar("old_value"),
  newValue: varchar("new_value").notNull(),
  status: varchar("status").notNull().default("pending"),
  adminNote: text("admin_note"),
  createdAt: timestamp("created_at").defaultNow(),
  reviewedAt: timestamp("reviewed_at"),
});

export const insertProfileChangeRequestSchema = createInsertSchema(profileChangeRequests).omit({
  id: true,
  createdAt: true,
  reviewedAt: true,
});

export type InsertProfileChangeRequest = z.infer<typeof insertProfileChangeRequestSchema>;
export type ProfileChangeRequest = typeof profileChangeRequests.$inferSelect;
