import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Check, Sparkles, Zap, Crown, Globe, Video, MessageSquare, Download, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PaymentMethodSelector, PaymentMethod } from "@/components/payment/PaymentMethodSelector";

interface Price {
  id: string;
  unit_amount: number;
  currency: string;
  recurring: { interval: string } | null;
  active: boolean;
}

interface Product {
  id: string;
  name: string;
  description: string;
  active: boolean;
  metadata: Record<string, string>;
  prices: Price[];
}

interface SubscriptionStatus {
  subscriptionStatus: string;
  accessLevel: string;
  subscriptionExpiresAt: string | null;
  isActive: boolean;
}

export default function PricingPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month');
  const [loadingPriceId, setLoadingPriceId] = useState<string | null>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  // Fetch products from Stripe
  const { data: productsData, isLoading: productsLoading } = useQuery<{ products: Product[] }>({
    queryKey: ['/api/stripe/products'],
  });

  // Fetch user's subscription status
  const { data: subscriptionData } = useQuery<SubscriptionStatus>({
    queryKey: ['/api/stripe/subscription-status'],
  });

  // Stripe checkout mutation
  const checkoutMutation = useMutation({
    mutationFn: async (priceId: string) => {
      const response = await apiRequest('POST', '/api/stripe/create-checkout-session', { priceId });
      return response.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: any) => {
      toast({
        title: "Checkout Error",
        description: error.message || "Failed to start checkout. Please try again.",
        variant: "destructive",
      });
      setLoadingPriceId(null);
    },
  });

  // M-Pesa checkout mutation
  const mpesaCheckoutMutation = useMutation({
    mutationFn: async ({ priceId, phoneNumber, planName, amount }: { priceId: string, phoneNumber: string, planName: string, amount: number }) => {
      const response = await apiRequest('POST', '/api/mpesa/subscription-checkout', { 
        priceId, 
        phoneNumber,
        planName,
        amount 
      });
      return response.json();
    },
    onSuccess: (data) => {
      setShowPaymentDialog(false);
      toast({
        title: "M-Pesa Request Sent",
        description: "Check your phone for the M-Pesa payment prompt. Enter your PIN to complete the subscription.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "M-Pesa Error",
        description: error.message || "Failed to initiate M-Pesa payment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubscribe = (plan: any) => {
    setSelectedPlan(plan);
    setShowPaymentDialog(true);
  };

  const handlePaymentSubmit = (method: PaymentMethod, phoneNumber?: string) => {
    if (!selectedPlan) return;
    
    const priceId = billingInterval === 'month' ? selectedPlan.monthlyPriceId : selectedPlan.yearlyPriceId;
    const amount = billingInterval === 'month' ? selectedPlan.monthlyPrice : selectedPlan.yearlyPrice;
    
    if (method === "card") {
      if (priceId) {
        setLoadingPriceId(priceId);
        checkoutMutation.mutate(priceId);
      } else {
        toast({
          title: "Coming Soon",
          description: "Subscription plans are being set up. Check back shortly!",
        });
        setShowPaymentDialog(false);
      }
    } else if (method === "mpesa" && phoneNumber) {
      mpesaCheckoutMutation.mutate({
        priceId: priceId || selectedPlan.id,
        phoneNumber,
        planName: selectedPlan.name,
        amount: amount * 100
      });
    }
  };

  // Default plans if no Stripe products are available yet
  const defaultPlans = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Perfect for casual viewers who want to explore Kenya\'s wildlife',
      monthlyPrice: 9.99,
      yearlyPrice: 99,
      features: [
        'Access to live virtual safaris',
        'Recorded safari library',
        'Community chat access',
        'Mobile app access',
        'Weekly wildlife updates',
      ],
      icon: Zap,
      popular: false,
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'For wildlife enthusiasts who want the complete experience',
      monthlyPrice: 29,
      yearlyPrice: 290,
      features: [
        'Everything in Basic',
        '4K Ultra HD streaming',
        'Priority chat with guides',
        'Exclusive behind-the-scenes',
        'Offline viewing',
        '10% off physical tours',
        'Early access to new content',
      ],
      icon: Crown,
      popular: true,
    },
  ];

  // Process Stripe products into display format
  const getPlansFromProducts = () => {
    if (!productsData?.products?.length) return null;
    
    return productsData.products.map(product => {
      const monthlyPrice = product.prices.find(p => p.recurring?.interval === 'month');
      const yearlyPrice = product.prices.find(p => p.recurring?.interval === 'year');
      const metadata = product.metadata || {};
      
      return {
        id: product.id,
        name: product.name.replace('Jambo Virtual Access - ', ''),
        description: product.description,
        monthlyPrice: monthlyPrice ? monthlyPrice.unit_amount / 100 : 0,
        yearlyPrice: yearlyPrice ? yearlyPrice.unit_amount / 100 : 0,
        monthlyPriceId: monthlyPrice?.id,
        yearlyPriceId: yearlyPrice?.id,
        features: (metadata.features || '').split(',').filter(Boolean).map(f => 
          f.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
        ),
        accessLevel: metadata.accessLevel || 'basic',
        icon: metadata.accessLevel === 'premium' ? Crown : Zap,
        popular: metadata.accessLevel === 'premium',
      };
    });
  };

  const stripePlans = getPlansFromProducts();
  const displayPlans = stripePlans || defaultPlans;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-950">
      <Navbar />
      
      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            <Sparkles className="w-3 h-3 mr-1" /> Virtual Access Plans
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Experience Kenya's Wildlife
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join our live virtual safaris and explore Kenya from anywhere in the world. 
            Choose the plan that fits your adventure style.
          </p>
        </div>

        {/* Current subscription status */}
        {subscriptionData?.isActive && (
          <div className="max-w-md mx-auto mb-8">
            <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
              <CardContent className="p-4 flex items-center gap-3">
                <Check className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800 dark:text-green-300">
                    You're subscribed to {subscriptionData.accessLevel.charAt(0).toUpperCase() + subscriptionData.accessLevel.slice(1)}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Access until {new Date(subscriptionData.subscriptionExpiresAt!).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Billing toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-3 p-1 bg-gray-100 dark:bg-gray-800 rounded-full">
            <button
              onClick={() => setBillingInterval('month')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingInterval === 'month'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
              data-testid="button-billing-monthly"
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingInterval('year')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingInterval === 'year'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
              data-testid="button-billing-yearly"
            >
              Yearly
              <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                Save 17%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        {productsLoading ? (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[1, 2].map(i => (
              <Skeleton key={i} className="h-96 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {displayPlans.map((plan: any) => {
              const Icon = plan.icon;
              const price = billingInterval === 'month' ? plan.monthlyPrice : plan.yearlyPrice;
              const priceId = billingInterval === 'month' ? plan.monthlyPriceId : plan.yearlyPriceId;
              const isCurrentPlan = subscriptionData?.accessLevel === plan.accessLevel && subscriptionData?.isActive;
              
              return (
                <Card 
                  key={plan.id}
                  className={`relative overflow-hidden transition-all ${
                    plan.popular 
                      ? 'border-orange-300 dark:border-orange-700 shadow-xl scale-105' 
                      : 'hover:shadow-lg'
                  }`}
                  data-testid={`card-pricing-${plan.name.toLowerCase()}`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                      Most Popular
                    </div>
                  )}
                  
                  <CardHeader className="pb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-xl ${
                        plan.popular 
                          ? 'bg-orange-100 dark:bg-orange-900/30' 
                          : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          plan.popular ? 'text-orange-600' : 'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-6">
                    <div className="mb-6">
                      <span className="text-4xl font-black text-gray-900 dark:text-white">
                        ${price}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 ml-1">
                        /{billingInterval === 'month' ? 'mo' : 'yr'}
                      </span>
                    </div>
                    
                    <ul className="space-y-3">
                      {plan.features.map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  
                  <CardFooter>
                    {isCurrentPlan ? (
                      <Button 
                        className="w-full" 
                        variant="outline"
                        disabled
                        data-testid={`button-current-plan-${plan.name.toLowerCase()}`}
                      >
                        Current Plan
                      </Button>
                    ) : (
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
                        onClick={() => handleSubscribe(plan)}
                        data-testid={`button-subscribe-${plan.name.toLowerCase()}`}
                      >
                        Subscribe Now
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}

        {/* Features comparison */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            What's Included
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Video, title: 'Live Safaris', desc: 'Join real-time wildlife tours guided by local experts' },
              { icon: Globe, title: 'Watch Anywhere', desc: 'Stream on any device, from any location worldwide' },
              { icon: MessageSquare, title: 'Interactive Chat', desc: 'Ask questions and interact with guides live' },
              { icon: Download, title: 'Offline Access', desc: 'Download content to watch offline (Premium)' },
            ].map((feature, idx) => (
              <Card key={idx} className="text-center p-6">
                <feature.icon className="w-10 h-10 mx-auto mb-4 text-orange-500" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ or additional info */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Questions? Contact us at{' '}
            <a href="mailto:support@jamboxpress.com" className="text-orange-600 hover:underline">
              support@jamboxpress.com
            </a>
          </p>
        </div>
      </main>

      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedPlan?.popular ? <Crown className="w-5 h-5 text-orange-500" /> : <Zap className="w-5 h-5 text-gray-500" />}
              Subscribe to {selectedPlan?.name}
            </DialogTitle>
            <DialogDescription>
              Choose your preferred payment method
            </DialogDescription>
          </DialogHeader>
          
          {selectedPlan && (
            <div className="py-2">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Plan</span>
                  <span className="font-bold">{selectedPlan.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Billing</span>
                  <span className="font-bold capitalize">{billingInterval}ly</span>
                </div>
              </div>

              <PaymentMethodSelector
                onSubmit={handlePaymentSubmit}
                isLoading={checkoutMutation.isPending || mpesaCheckoutMutation.isPending}
                amount={(billingInterval === 'month' ? selectedPlan.monthlyPrice : selectedPlan.yearlyPrice) * 100}
                buttonText="Subscribe"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
