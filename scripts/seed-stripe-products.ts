// Seed script to create subscription products in Stripe
// Run this script manually: npx tsx scripts/seed-stripe-products.ts

import { getUncachableStripeClient } from '../server/stripeClient';

async function createProducts() {
  try {
    const stripe = await getUncachableStripeClient();
    console.log('Connected to Stripe, creating products...');

    // Check if products already exist
    const existingProducts = await stripe.products.search({ 
      query: "name:'Jambo Virtual Access'" 
    });
    
    if (existingProducts.data.length > 0) {
      console.log('Products already exist, skipping creation');
      console.log('Existing products:', existingProducts.data.map(p => p.name));
      return;
    }

    // Create Basic subscription product
    const basicProduct = await stripe.products.create({
      name: 'Jambo Virtual Access - Basic',
      description: 'Access to live virtual safaris and recorded experiences. Watch Kenya\'s wildlife from anywhere.',
      metadata: {
        accessLevel: 'basic',
        features: 'live_streams,recorded_content,chat_access',
      }
    });
    console.log('Created Basic product:', basicProduct.id);

    // Create Basic monthly price
    const basicMonthlyPrice = await stripe.prices.create({
      product: basicProduct.id,
      unit_amount: 999, // $9.99
      currency: 'usd',
      recurring: { interval: 'month' },
      metadata: { tier: 'basic', billing: 'monthly' }
    });
    console.log('Created Basic monthly price:', basicMonthlyPrice.id);

    // Create Basic yearly price
    const basicYearlyPrice = await stripe.prices.create({
      product: basicProduct.id,
      unit_amount: 9900, // $99.00/year (save $20)
      currency: 'usd',
      recurring: { interval: 'year' },
      metadata: { tier: 'basic', billing: 'yearly' }
    });
    console.log('Created Basic yearly price:', basicYearlyPrice.id);

    // Create Premium subscription product
    const premiumProduct = await stripe.products.create({
      name: 'Jambo Virtual Access - Premium',
      description: 'Unlimited access to all live safaris, 4K streaming, priority chat, exclusive behind-the-scenes content, and discounts on physical tours.',
      metadata: {
        accessLevel: 'premium',
        features: 'all_live_streams,4k_streaming,priority_chat,exclusive_content,tour_discounts,offline_viewing',
      }
    });
    console.log('Created Premium product:', premiumProduct.id);

    // Create Premium monthly price
    const premiumMonthlyPrice = await stripe.prices.create({
      product: premiumProduct.id,
      unit_amount: 2900, // $29.00
      currency: 'usd',
      recurring: { interval: 'month' },
      metadata: { tier: 'premium', billing: 'monthly' }
    });
    console.log('Created Premium monthly price:', premiumMonthlyPrice.id);

    // Create Premium yearly price
    const premiumYearlyPrice = await stripe.prices.create({
      product: premiumProduct.id,
      unit_amount: 29000, // $290.00/year (save $58)
      currency: 'usd',
      recurring: { interval: 'year' },
      metadata: { tier: 'premium', billing: 'yearly' }
    });
    console.log('Created Premium yearly price:', premiumYearlyPrice.id);

    console.log('\n✅ All products and prices created successfully!');
    console.log('\nProduct IDs:');
    console.log('Basic:', basicProduct.id);
    console.log('Premium:', premiumProduct.id);
    console.log('\nPrice IDs:');
    console.log('Basic Monthly:', basicMonthlyPrice.id);
    console.log('Basic Yearly:', basicYearlyPrice.id);
    console.log('Premium Monthly:', premiumMonthlyPrice.id);
    console.log('Premium Yearly:', premiumYearlyPrice.id);

  } catch (error) {
    console.error('Error creating products:', error);
    process.exit(1);
  }
}

createProducts();
