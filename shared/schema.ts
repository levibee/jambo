import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

export const drivers = pgTable("drivers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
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
  // Document URLs
  profilePhotoUrl: varchar("profile_photo_url"),
  nationalIdUrl: varchar("national_id_url"),
  licenseUrl: varchar("license_url"),
  psvBadgeUrl: varchar("psv_badge_url"),
  goodConductUrl: varchar("good_conduct_url"),
  insuranceUrl: varchar("insurance_url"),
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
  mpesaPhone: varchar("mpesa_phone"),
  paymentStatus: varchar("payment_status").default("pending"),
  paymentReference: varchar("payment_reference"),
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
  transferFare: integer("transfer_fare").notNull().default(0),
  experienceFare: integer("experience_fare").default(0),
  totalPrice: integer("total_price"),
  pickupLocation: varchar("pickup_location"),
  dropoffLocation: varchar("dropoff_location"),
  includesExperience: boolean("includes_experience").default(false),
  hostId: varchar("host_id"),
  driverId: varchar("driver_id"),
  driverName: varchar("driver_name"),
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
  isPromoted: boolean("is_promoted").default(false),
  promotionExpiry: timestamp("promotion_expiry"),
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

export const experiences = pgTable("experiences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  hostId: varchar("host_id").notNull(),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  location: varchar("location").notNull(),
  priceUsd: integer("price_usd").notNull(),
  duration: varchar("duration"),
  thumbnailUrl: varchar("thumbnail_url"),
  isPromoted: boolean("is_promoted").default(false),
  promotionExpiry: timestamp("promotion_expiry"),
  status: varchar("status").notNull().default("pending"),
  verified: boolean("verified").default(false),
  isVirtual: boolean("is_virtual").default(false),
  isLive: boolean("is_live").default(false),
  streamUrl: varchar("stream_url"),
  rankingPosition: integer("ranking_position").default(0),
  placementFee: integer("placement_fee").default(0),
  placementExpiresAt: timestamp("placement_expires_at"),
  viewerCount: integer("viewer_count").default(0),
  totalViews: integer("total_views").default(0),
  scheduledAt: timestamp("scheduled_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const virtualExperienceViewers = pgTable("virtual_experience_viewers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  experienceId: varchar("experience_id").notNull(),
  sessionId: varchar("session_id").notNull(),
  userId: varchar("user_id"),
  country: varchar("country"),
  city: varchar("city"),
  countryCode: varchar("country_code"),
  joinedAt: timestamp("joined_at").defaultNow(),
  leftAt: timestamp("left_at"),
  watchDuration: integer("watch_duration").default(0),
});

export const insertVirtualExperienceViewerSchema = createInsertSchema(virtualExperienceViewers).omit({
  id: true,
  joinedAt: true,
});

export type InsertVirtualExperienceViewer = z.infer<typeof insertVirtualExperienceViewerSchema>;
export type VirtualExperienceViewer = typeof virtualExperienceViewers.$inferSelect;

export const insertExperienceSchema = createInsertSchema(experiences).omit({
  id: true,
  createdAt: true,
});

export type InsertExperience = z.infer<typeof insertExperienceSchema>;
export type Experience = typeof experiences.$inferSelect;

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

export const safariPackages = pgTable("safari_packages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  slug: varchar("slug").notNull(),
  country: varchar("country").notNull().default("Kenya"),
  multiCountry: boolean("multi_country").default(false),
  durationDays: integer("duration_days").notNull(),
  nights: integer("nights").notNull(),
  experienceLevel: varchar("experience_level").notNull().default("Mid-Range"),
  priceUsd: integer("price_usd").notNull(),
  priceKes: integer("price_kes"),
  description: text("description"),
  shortDescription: varchar("short_description"),
  itineraryUrl: varchar("itinerary_url"),
  thumbnailUrl: varchar("thumbnail_url"),
  galleryUrls: text("gallery_urls"),
  highlights: text("highlights"),
  included: text("included"),
  excluded: text("excluded"),
  maxParticipants: integer("max_participants").default(20),
  minParticipants: integer("min_participants").default(1),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5"),
  totalBookings: integer("total_bookings").default(0),
  featured: boolean("featured").default(false),
  isPrivate: boolean("is_private").default(false),
  isGroup: boolean("is_group").default(true),
  status: varchar("status").notNull().default("draft"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  createdBy: varchar("created_by"),
  approvedBy: varchar("approved_by"),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertSafariPackageSchema = createInsertSchema(safariPackages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  approvedAt: true,
});

export type InsertSafariPackage = z.infer<typeof insertSafariPackageSchema>;
export type SafariPackage = typeof safariPackages.$inferSelect;

export const subscriptionPlans = pgTable("subscription_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  priceUsd: integer("price_usd").notNull(),
  priceKes: integer("price_kes"),
  billingCycle: varchar("billing_cycle").notNull().default("monthly"),
  features: text("features"),
  virtualAccessLevel: varchar("virtual_access_level").default("basic"),
  maxDevices: integer("max_devices").default(1),
  includesRecordings: boolean("includes_recordings").default(false),
  priority: integer("priority").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSubscriptionPlanSchema = createInsertSchema(subscriptionPlans).omit({
  id: true,
  createdAt: true,
});

export type InsertSubscriptionPlan = z.infer<typeof insertSubscriptionPlanSchema>;
export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;

export const userSubscriptions = pgTable("user_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  planId: varchar("plan_id").notNull(),
  status: varchar("status").notNull().default("pending"),
  paymentMethod: varchar("payment_method"),
  paymentReference: varchar("payment_reference"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  autoRenew: boolean("auto_renew").default(true),
  cancelledAt: timestamp("cancelled_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSubscriptionSchema = createInsertSchema(userSubscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertUserSubscription = z.infer<typeof insertUserSubscriptionSchema>;
export type UserSubscription = typeof userSubscriptions.$inferSelect;

export const paymentTransactions = pgTable("payment_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  type: varchar("type").notNull(),
  referenceId: varchar("reference_id"),
  amount: integer("amount").notNull(),
  currency: varchar("currency").notNull().default("KES"),
  paymentMethod: varchar("payment_method").notNull(),
  providerReference: varchar("provider_reference"),
  mpesaReceiptNumber: varchar("mpesa_receipt_number"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  paypalOrderId: varchar("paypal_order_id"),
  status: varchar("status").notNull().default("pending"),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertPaymentTransactionSchema = createInsertSchema(paymentTransactions).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export type InsertPaymentTransaction = z.infer<typeof insertPaymentTransactionSchema>;
export type PaymentTransaction = typeof paymentTransactions.$inferSelect;

export const adminNotifications = pgTable("admin_notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: varchar("type").notNull(),
  title: varchar("title").notNull(),
  message: text("message").notNull(),
  referenceType: varchar("reference_type"),
  referenceId: varchar("reference_id"),
  priority: varchar("priority").default("normal"),
  read: boolean("read").default(false),
  readBy: varchar("read_by"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAdminNotificationSchema = createInsertSchema(adminNotifications).omit({
  id: true,
  createdAt: true,
  readAt: true,
});

export type InsertAdminNotification = z.infer<typeof insertAdminNotificationSchema>;
export type AdminNotification = typeof adminNotifications.$inferSelect;

export const hostPayouts = pgTable("host_payouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  hostId: varchar("host_id").notNull(),
  bookingId: varchar("booking_id").notNull(),
  bookingType: varchar("booking_type").notNull(),
  grossAmount: integer("gross_amount").notNull(),
  commissionRate: integer("commission_rate").notNull().default(20),
  commissionAmount: integer("commission_amount").notNull(),
  netAmount: integer("net_amount").notNull(),
  paymentMethod: varchar("payment_method"),
  mpesaPhone: varchar("mpesa_phone"),
  bankDetails: text("bank_details"),
  status: varchar("status").notNull().default("pending"),
  paidAt: timestamp("paid_at"),
  transactionRef: varchar("transaction_ref"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertHostPayoutSchema = createInsertSchema(hostPayouts).omit({
  id: true,
  createdAt: true,
  paidAt: true,
});

export type InsertHostPayout = z.infer<typeof insertHostPayoutSchema>;
export type HostPayout = typeof hostPayouts.$inferSelect;

export const driverPayouts = pgTable("driver_payouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  driverId: varchar("driver_id").notNull(),
  bookingId: varchar("booking_id").notNull(),
  bookingType: varchar("booking_type").notNull(),
  fareAmount: integer("fare_amount").notNull(),
  commissionRate: integer("commission_rate").notNull().default(15),
  commissionAmount: integer("commission_amount").notNull(),
  netAmount: integer("net_amount").notNull(),
  paymentMethod: varchar("payment_method"),
  mpesaPhone: varchar("mpesa_phone"),
  status: varchar("status").notNull().default("pending"),
  paidAt: timestamp("paid_at"),
  transactionRef: varchar("transaction_ref"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDriverPayoutSchema = createInsertSchema(driverPayouts).omit({
  id: true,
  createdAt: true,
  paidAt: true,
});

export type InsertDriverPayout = z.infer<typeof insertDriverPayoutSchema>;
export type DriverPayout = typeof driverPayouts.$inferSelect;

export const safariCustomRequests = pgTable("safari_custom_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: varchar("full_name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  travelMonth: varchar("travel_month").notNull(),
  safariStyle: varchar("safari_style").notNull(),
  groupSize: integer("group_size").default(2),
  budget: varchar("budget"),
  interests: text("interests"),
  specialRequests: text("special_requests"),
  status: varchar("status").notNull().default("pending"),
  assignedTo: varchar("assigned_to"),
  notes: text("notes"),
  respondedAt: timestamp("responded_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSafariCustomRequestSchema = createInsertSchema(safariCustomRequests).omit({
  id: true,
  createdAt: true,
  respondedAt: true,
});

export type InsertSafariCustomRequest = z.infer<typeof insertSafariCustomRequestSchema>;
export type SafariCustomRequest = typeof safariCustomRequests.$inferSelect;

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plate: varchar("plate").notNull().unique(),
  type: varchar("type").notNull(),
  capacity: integer("capacity").notNull().default(4),
  status: varchar("status").notNull().default("active"),
  driverId: varchar("driver_id"),
  driverName: varchar("driver_name"),
  city: varchar("city"),
  ownership: varchar("ownership").notNull().default("company"),
  earnings: integer("earnings").default(0),
  lastTripAt: timestamp("last_trip_at"),
  insuranceStatus: varchar("insurance_status").default("valid"),
  insuranceExpiry: varchar("insurance_expiry"),
  inspectionStatus: varchar("inspection_status").default("valid"),
  mileage: integer("mileage").default(0),
  imageUrl: varchar("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
  createdAt: true,
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;

export const virtualAccessPurchases = pgTable("virtual_access_purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  experienceId: varchar("experience_id"),
  sessionId: varchar("session_id"),
  accessType: varchar("access_type").notNull().default("one_time"),
  subscriptionId: varchar("subscription_id"),
  amount: integer("amount").notNull(),
  currency: varchar("currency").notNull().default("KES"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").notNull().default("pending"),
  paymentReference: varchar("payment_reference"),
  accessStart: timestamp("access_start"),
  accessEnd: timestamp("access_end"),
  status: varchar("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVirtualAccessPurchaseSchema = createInsertSchema(virtualAccessPurchases).omit({
  id: true,
  createdAt: true,
});

export type InsertVirtualAccessPurchase = z.infer<typeof insertVirtualAccessPurchaseSchema>;
export type VirtualAccessPurchase = typeof virtualAccessPurchases.$inferSelect;

export const hostPromotions = pgTable("host_promotions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  hostId: varchar("host_id").notNull(),
  experienceId: varchar("experience_id"),
  promotionType: varchar("promotion_type").notNull().default("one_time"),
  planName: varchar("plan_name"),
  amount: integer("amount").notNull(),
  currency: varchar("currency").notNull().default("KES"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").notNull().default("pending"),
  paymentReference: varchar("payment_reference"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  status: varchar("status").notNull().default("pending"),
  viewsGained: integer("views_gained").default(0),
  bookingsGained: integer("bookings_gained").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertHostPromotionSchema = createInsertSchema(hostPromotions).omit({
  id: true,
  createdAt: true,
});

export type InsertHostPromotion = z.infer<typeof insertHostPromotionSchema>;
export type HostPromotion = typeof hostPromotions.$inferSelect;

export const upgradeSuggestions = pgTable("upgrade_suggestions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  suggestionType: varchar("suggestion_type").notNull(),
  targetId: varchar("target_id"),
  targetType: varchar("target_type"),
  shown: boolean("shown").default(false),
  dismissed: boolean("dismissed").default(false),
  clicked: boolean("clicked").default(false),
  converted: boolean("converted").default(false),
  shownAt: timestamp("shown_at"),
  dismissedAt: timestamp("dismissed_at"),
  convertedAt: timestamp("converted_at"),
  cooldownUntil: timestamp("cooldown_until"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUpgradeSuggestionSchema = createInsertSchema(upgradeSuggestions).omit({
  id: true,
  createdAt: true,
});

export type InsertUpgradeSuggestion = z.infer<typeof insertUpgradeSuggestionSchema>;
export type UpgradeSuggestion = typeof upgradeSuggestions.$inferSelect;

// Referral System
export const referrals = pgTable("referrals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referrerId: varchar("referrer_id").notNull(), // User who referred
  referredId: varchar("referred_id"), // User who was referred (null until signup)
  referralCode: varchar("referral_code").notNull().unique(),
  referredEmail: varchar("referred_email"), // Email of person referred
  status: varchar("status").notNull().default("pending"), // pending, signed_up, completed, expired
  rewardAmount: integer("reward_amount").default(500), // Reward in cents or points
  rewardType: varchar("reward_type").default("points"), // points, credit, discount
  rewardClaimed: boolean("reward_claimed").default(false),
  signedUpAt: timestamp("signed_up_at"),
  completedAt: timestamp("completed_at"), // When first booking was made
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReferralSchema = createInsertSchema(referrals).omit({
  id: true,
  createdAt: true,
});

export type InsertReferral = z.infer<typeof insertReferralSchema>;
export type Referral = typeof referrals.$inferSelect;

// User Referral Codes (one per user)
export const userReferralCodes = pgTable("user_referral_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  referralCode: varchar("referral_code").notNull().unique(),
  totalReferrals: integer("total_referrals").default(0),
  successfulReferrals: integer("successful_referrals").default(0),
  totalEarnings: integer("total_earnings").default(0), // Total points/credit earned
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserReferralCodeSchema = createInsertSchema(userReferralCodes).omit({
  id: true,
  createdAt: true,
});

export type InsertUserReferralCode = z.infer<typeof insertUserReferralCodeSchema>;
export type UserReferralCode = typeof userReferralCodes.$inferSelect;

// Loyalty Points System
export const loyaltyPoints = pgTable("loyalty_points", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  points: integer("points").notNull().default(0),
  lifetimePoints: integer("lifetime_points").notNull().default(0),
  tier: varchar("tier").default("bronze"), // bronze, silver, gold, platinum
  tierProgress: integer("tier_progress").default(0), // Progress to next tier
  lastActivityAt: timestamp("last_activity_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertLoyaltyPointsSchema = createInsertSchema(loyaltyPoints).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertLoyaltyPoints = z.infer<typeof insertLoyaltyPointsSchema>;
export type LoyaltyPoints = typeof loyaltyPoints.$inferSelect;

// Loyalty Points Transactions
export const loyaltyTransactions = pgTable("loyalty_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  type: varchar("type").notNull(), // earned, redeemed, expired, bonus, referral
  points: integer("points").notNull(), // Positive for earned, negative for redeemed
  description: varchar("description").notNull(),
  referenceType: varchar("reference_type"), // booking, referral, promotion, admin
  referenceId: varchar("reference_id"), // ID of the related entity
  balanceAfter: integer("balance_after").notNull(),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLoyaltyTransactionSchema = createInsertSchema(loyaltyTransactions).omit({
  id: true,
  createdAt: true,
});

export type InsertLoyaltyTransaction = z.infer<typeof insertLoyaltyTransactionSchema>;
export type LoyaltyTransaction = typeof loyaltyTransactions.$inferSelect;

// Loyalty Rewards Catalog
export const loyaltyRewards = pgTable("loyalty_rewards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  pointsCost: integer("points_cost").notNull(),
  rewardType: varchar("reward_type").notNull(), // discount, free_upgrade, free_experience, credit
  rewardValue: integer("reward_value"), // Value in cents or percentage
  imageUrl: varchar("image_url"),
  category: varchar("category"), // transfers, safaris, experiences, virtual
  isActive: boolean("is_active").default(true),
  stockLimit: integer("stock_limit"), // null = unlimited
  redeemedCount: integer("redeemed_count").default(0),
  validFrom: timestamp("valid_from"),
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLoyaltyRewardSchema = createInsertSchema(loyaltyRewards).omit({
  id: true,
  createdAt: true,
});

export type InsertLoyaltyReward = z.infer<typeof insertLoyaltyRewardSchema>;
export type LoyaltyReward = typeof loyaltyRewards.$inferSelect;

// Referral Settings (admin-configurable)
export const referralSettings = pgTable("referral_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referrerReward: integer("referrer_reward").notNull().default(500), // Points for referrer
  referredReward: integer("referred_reward").notNull().default(250), // Points for new user
  requireBooking: boolean("require_booking").default(true), // Require first booking
  minimumBookingAmount: integer("minimum_booking_amount").default(5000), // Min booking in cents
  expiryDays: integer("expiry_days").default(30), // Days until referral expires
  maxReferralsPerUser: integer("max_referrals_per_user"), // null = unlimited
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type ReferralSettings = typeof referralSettings.$inferSelect;

// Loyalty Settings (admin-configurable)
export const loyaltySettings = pgTable("loyalty_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pointsPerDollar: integer("points_per_dollar").notNull().default(10), // Points per $1 spent
  bronzeThreshold: integer("bronze_threshold").default(0),
  silverThreshold: integer("silver_threshold").default(1000),
  goldThreshold: integer("gold_threshold").default(5000),
  platinumThreshold: integer("platinum_threshold").default(15000),
  pointsExpireAfterDays: integer("points_expire_after_days"), // null = never expire
  signupBonus: integer("signup_bonus").default(100),
  birthdayBonus: integer("birthday_bonus").default(200),
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type LoyaltySettings = typeof loyaltySettings.$inferSelect;

// System API Keys (admin-manageable)
export const systemApiKeys = pgTable("system_api_keys", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  keyName: varchar("key_name", { length: 100 }).notNull(), // e.g., "TWILIO_ACCOUNT_SID"
  keyValue: text("key_value"), // encrypted/masked in responses
  description: text("description"),
  category: varchar("category", { length: 50 }).default("general"), // twilio, stripe, mpesa, etc.
  isRequired: boolean("is_required").default(false),
  isConfigured: boolean("is_configured").default(false),
  lastUpdated: timestamp("last_updated").defaultNow(),
  updatedBy: varchar("updated_by"),
});

export const insertSystemApiKeySchema = createInsertSchema(systemApiKeys).omit({
  id: true,
  lastUpdated: true,
});

export type SystemApiKey = typeof systemApiKeys.$inferSelect;

// Paid Placement Tiers (admin-configurable)
export const placementTiers = pgTable("placement_tiers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 50 }).notNull(), // diamond, gold, bronze
  displayName: varchar("display_name", { length: 100 }).notNull(),
  priceMonthly: integer("price_monthly").notNull(), // in cents
  priceWeekly: integer("price_weekly"),
  priceDaily: integer("price_daily"),
  priority: integer("priority").notNull().default(1), // higher = more prominent
  maxListings: integer("max_listings").default(1), // how many listings can be featured
  features: text("features").array(), // array of feature descriptions
  badgeColor: varchar("badge_color", { length: 20 }).default("#FFD700"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPlacementTierSchema = createInsertSchema(placementTiers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type PlacementTier = typeof placementTiers.$inferSelect;

// Placement Purchases (host purchases)
export const placementPurchases = pgTable("placement_purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  hostId: varchar("host_id").notNull(),
  tierId: varchar("tier_id").notNull(),
  listingType: varchar("listing_type", { length: 50 }).notNull(), // experience, safari, transfer
  listingId: varchar("listing_id"),
  status: varchar("status", { length: 20 }).default("pending"), // pending, active, expired, cancelled
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  amountPaid: integer("amount_paid").notNull(), // in cents
  paymentMethod: varchar("payment_method", { length: 20 }), // stripe, mpesa
  paymentReference: varchar("payment_reference"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPlacementPurchaseSchema = createInsertSchema(placementPurchases).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type PlacementPurchase = typeof placementPurchases.$inferSelect;

// Vehicle Types (for fleet management)
export const vehicleTypes = pgTable("vehicle_types", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  basePrice: integer("base_price").notNull().default(0), // in cents per km
  capacity: integer("capacity").notNull().default(4),
  luggageCapacity: integer("luggage_capacity").default(2),
  imageUrl: varchar("image_url"),
  features: text("features").array(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertVehicleTypeSchema = createInsertSchema(vehicleTypes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type VehicleType = typeof vehicleTypes.$inferSelect;
export type InsertVehicleType = z.infer<typeof insertVehicleTypeSchema>;

// Platform Settings
export const platformSettings = pgTable("platform_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  settingKey: varchar("setting_key", { length: 100 }).notNull().unique(),
  settingValue: text("setting_value"),
  settingType: varchar("setting_type", { length: 50 }).default("string"), // string, number, boolean, json
  category: varchar("category", { length: 50 }).default("general"),
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow(),
  updatedBy: varchar("updated_by"),
});

export const insertPlatformSettingSchema = createInsertSchema(platformSettings).omit({
  id: true,
  updatedAt: true,
});

export type PlatformSetting = typeof platformSettings.$inferSelect;

// Disputes
export const disputes = pgTable("disputes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  clientName: varchar("client_name"),
  targetType: varchar("target_type", { length: 20 }).notNull(), // driver, host
  targetId: varchar("target_id").notNull(),
  targetName: varchar("target_name"),
  bookingType: varchar("booking_type", { length: 30 }), // transfer, safari, experience
  bookingId: varchar("booking_id"),
  issue: varchar("issue", { length: 255 }).notNull(),
  description: text("description"),
  claimAmount: integer("claim_amount").default(0), // in cents
  status: varchar("status", { length: 30 }).default("pending"), // pending, urgent, in_review, resolved, rejected
  resolution: text("resolution"),
  refundAmount: integer("refund_amount"),
  resolvedAt: timestamp("resolved_at"),
  resolvedBy: varchar("resolved_by"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertDisputeSchema = createInsertSchema(disputes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  resolvedAt: true,
});

export type Dispute = typeof disputes.$inferSelect;
export type InsertDispute = z.infer<typeof insertDisputeSchema>;

// Moderation Logs
export const moderationLogs = pgTable("moderation_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  userName: varchar("user_name"),
  contentType: varchar("content_type", { length: 30 }).notNull(), // chat, review, profile, listing
  contentId: varchar("content_id"),
  contentPreview: text("content_preview"),
  reason: varchar("reason", { length: 100 }).notNull(),
  severity: varchar("severity", { length: 20 }).default("warning"), // warning, moderate, severe
  action: varchar("action", { length: 30 }).default("flagged"), // flagged, warning_sent, content_removed, user_banned
  roomId: varchar("room_id"),
  moderatorId: varchar("moderator_id"),
  moderatorNotes: text("moderator_notes"),
  isResolved: boolean("is_resolved").default(false),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertModerationLogSchema = createInsertSchema(moderationLogs).omit({
  id: true,
  createdAt: true,
  resolvedAt: true,
});

export type ModerationLog = typeof moderationLogs.$inferSelect;
export type InsertModerationLog = z.infer<typeof insertModerationLogSchema>;

// Partners (fleet partners/operators)
export const partners = pgTable("partners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 200 }).notNull(),
  contactName: varchar("contact_name", { length: 100 }),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 50 }),
  vehicleCount: integer("vehicle_count").default(0),
  driverCount: integer("driver_count").default(0),
  monthlyRevenue: integer("monthly_revenue").default(0), // in cents
  pendingDues: integer("pending_dues").default(0), // in cents
  commissionRate: integer("commission_rate").default(20), // percentage
  status: varchar("status", { length: 30 }).default("active"), // active, suspended, pending_approval
  contractUrl: varchar("contract_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPartnerSchema = createInsertSchema(partners).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type Partner = typeof partners.$inferSelect;
export type InsertPartner = z.infer<typeof insertPartnerSchema>;
