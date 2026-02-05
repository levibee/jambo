// Stripe Webhook Handlers
// Processes Stripe events and updates user subscription status

import { getStripeSync, getUncachableStripeClient } from './stripeClient';
import { db } from './db';
import { users } from '@shared/schema';
import { eq } from 'drizzle-orm';

export class WebhookHandlers {
  // Process incoming Stripe webhook
  static async processWebhook(payload: Buffer, signature: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        'STRIPE WEBHOOK ERROR: Payload must be a Buffer. ' +
        'Received type: ' + typeof payload + '. ' +
        'Ensure webhook route is registered BEFORE app.use(express.json()).'
      );
    }

    const sync = await getStripeSync();
    const event = await sync.processWebhook(payload, signature);

    // Handle subscription-related events
    if (event) {
      await WebhookHandlers.handleSubscriptionEvent(event);
    }
  }

  // Handle subscription lifecycle events
  static async handleSubscriptionEvent(event: any): Promise<void> {
    const stripe = await getUncachableStripeClient();
    
    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        await WebhookHandlers.updateUserSubscription(subscription);
        break;
      }
      
      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        await WebhookHandlers.revokeUserAccess(subscription);
        break;
      }
      
      case 'invoice.payment_succeeded': {
        const invoice = event.data.object;
        if (invoice.subscription) {
          const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);
          await WebhookHandlers.updateUserSubscription(subscription);
        }
        break;
      }
      
      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        if (invoice.subscription) {
          await WebhookHandlers.handlePaymentFailed(invoice);
        }
        break;
      }
      
      case 'checkout.session.completed': {
        const session = event.data.object;
        if (session.subscription && session.customer) {
          const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
          await WebhookHandlers.updateUserSubscription(subscription);
        }
        break;
      }
    }
  }

  // Update user's subscription status and access level
  static async updateUserSubscription(subscription: any): Promise<void> {
    const customerId = subscription.customer;
    
    // Find user by Stripe customer ID
    const [user] = await db.select().from(users).where(eq(users.stripeCustomerId, customerId));
    
    if (!user) {
      console.log(`No user found for Stripe customer: ${customerId}`);
      return;
    }

    // Determine access level based on subscription metadata or price
    let accessLevel = 'free';
    if (subscription.status === 'active' || subscription.status === 'trialing') {
      const priceId = subscription.items?.data?.[0]?.price?.id;
      accessLevel = await WebhookHandlers.getAccessLevelFromPrice(priceId);
    }

    // Update user subscription info
    await db.update(users).set({
      stripeSubscriptionId: subscription.id,
      subscriptionStatus: subscription.status,
      accessLevel: accessLevel,
      subscriptionExpiresAt: subscription.current_period_end 
        ? new Date(subscription.current_period_end * 1000) 
        : null,
      updatedAt: new Date(),
    }).where(eq(users.id, user.id));

    console.log(`Updated subscription for user ${user.id}: ${subscription.status}, access: ${accessLevel}`);
  }

  // Revoke access when subscription is canceled
  static async revokeUserAccess(subscription: any): Promise<void> {
    const customerId = subscription.customer;
    
    const [user] = await db.select().from(users).where(eq(users.stripeCustomerId, customerId));
    
    if (!user) return;

    await db.update(users).set({
      subscriptionStatus: 'canceled',
      accessLevel: 'free',
      subscriptionExpiresAt: null,
      updatedAt: new Date(),
    }).where(eq(users.id, user.id));

    console.log(`Revoked access for user ${user.id}`);
  }

  // Handle failed payment
  static async handlePaymentFailed(invoice: any): Promise<void> {
    const customerId = invoice.customer;
    
    const [user] = await db.select().from(users).where(eq(users.stripeCustomerId, customerId));
    
    if (!user) return;

    await db.update(users).set({
      subscriptionStatus: 'past_due',
      updatedAt: new Date(),
    }).where(eq(users.id, user.id));

    console.log(`Payment failed for user ${user.id}, marked as past_due`);
  }

  // Get access level from price ID (can be customized based on your pricing)
  static async getAccessLevelFromPrice(priceId: string): Promise<string> {
    // Map price IDs to access levels
    // In production, you'd query the stripe.prices table or use metadata
    if (!priceId) return 'basic';
    
    // Default to premium for any active subscription
    // You can customize this based on your pricing tiers
    return 'premium';
  }
}
