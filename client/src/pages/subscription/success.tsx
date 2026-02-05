import { useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { queryClient } from "@/lib/queryClient";

interface SubscriptionStatus {
  subscriptionStatus: string;
  accessLevel: string;
  subscriptionExpiresAt: string | null;
  isActive: boolean;
}

export default function SubscriptionSuccess() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const sessionId = new URLSearchParams(search).get('session_id');

  // Refetch subscription status to get updated data
  const { data: subscriptionData, isLoading } = useQuery<SubscriptionStatus>({
    queryKey: ['/api/stripe/subscription-status'],
    refetchOnMount: true,
    staleTime: 0,
  });

  // Invalidate related queries on mount
  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['/api/stripe/subscription-status'] });
    queryClient.invalidateQueries({ queryKey: ['/api/dashboard/summary'] });
    queryClient.invalidateQueries({ queryKey: ['/api/dashboard/virtual-access'] });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950">
      <Navbar />
      
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-lg mx-auto text-center">
          {/* Success animation */}
          <div className="mb-8 relative">
            <div className="w-24 h-24 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center animate-pulse">
              <Check className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <Sparkles className="w-6 h-6 text-yellow-500 absolute top-0 right-1/3 animate-bounce" />
            <Sparkles className="w-4 h-4 text-orange-500 absolute bottom-2 left-1/3 animate-bounce delay-100" />
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">
            Welcome to the Safari!
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Your subscription is now active. You have full access to our virtual safari experiences.
          </p>

          <Card className="mb-8 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              {isLoading ? (
                <div className="animate-pulse space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mx-auto" />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Status</span>
                    <span className="font-medium text-green-600 dark:text-green-400 capitalize">
                      {subscriptionData?.subscriptionStatus || 'Active'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Access Level</span>
                    <span className="font-medium text-gray-900 dark:text-white capitalize">
                      {subscriptionData?.accessLevel || 'Premium'}
                    </span>
                  </div>
                  {subscriptionData?.subscriptionExpiresAt && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-400">Next Billing</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {new Date(subscriptionData.subscriptionExpiresAt).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button 
              onClick={() => setLocation('/adventures/virtual')}
              className="w-full bg-orange-500 hover:bg-orange-600"
              data-testid="button-start-watching"
            >
              Start Watching Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => setLocation('/client-dashboard')}
              className="w-full"
              data-testid="button-go-dashboard"
            >
              Go to Dashboard
            </Button>
          </div>

          <p className="mt-8 text-sm text-gray-500 dark:text-gray-500">
            A confirmation email has been sent to your registered email address.
          </p>
        </div>
      </main>
    </div>
  );
}
