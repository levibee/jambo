"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Video, Star } from "lucide-react"

export default function VirtualSubscriptions() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly")

  const plans = [
    {
      name: "Basic",
      monthlyPrice: 9.99,
      annualPrice: 99,
      description: "Perfect for casual viewers",
      features: ["Access to all free content", "Watch recorded experiences", "HD streaming quality", "Cancel anytime"],
      popular: false,
    },
    {
      name: "Premium",
      monthlyPrice: 19.99,
      annualPrice: 199,
      description: "Best for experience enthusiasts",
      features: [
        "Everything in Basic",
        "Unlimited live stream access",
        "All paid content included",
        "4K streaming quality",
        "Priority support",
        "Exclusive behind-the-scenes",
      ],
      popular: true,
    },
    {
      name: "VIP",
      monthlyPrice: 49.99,
      annualPrice: 499,
      description: "For the ultimate experience",
      features: [
        "Everything in Premium",
        "Private host sessions",
        "Request custom experiences",
        "Meet & greet opportunities",
        "VIP community access",
        "Monthly exclusive content",
      ],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-3">Virtual Experience Subscriptions</h1>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Get unlimited access to live streams and virtual tours from the comfort of your home
            </p>

            <div className="inline-flex bg-white rounded-full p-1 shadow-md">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  billingCycle === "monthly" ? "bg-[#ff7e29] text-white" : "text-gray-600"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  billingCycle === "annual" ? "bg-[#ff7e29] text-white" : "text-gray-600"
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">Save 17%</span>
              </button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className={`relative h-full ${plan.popular ? "border-[#ff7e29] border-2 shadow-xl" : ""}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-[#ff7e29] text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        Most Popular
                      </div>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8">
                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                    <div className="mb-2">
                      <span className="text-4xl font-bold text-[#ff7e29]">
                        ${billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice}
                      </span>
                      <span className="text-gray-600">/{billingCycle === "monthly" ? "mo" : "yr"}</span>
                    </div>
                    {billingCycle === "annual" && (
                      <p className="text-xs text-gray-500">${(plan.annualPrice / 12).toFixed(2)} per month</p>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-[#ff7e29] flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                          : "border-[#ff7e29] text-[#ff7e29] hover:bg-[#ff7e29] hover:text-white"
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Subscribe Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] rounded-2xl p-8 md:p-12 text-white text-center">
            <Video className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-3">Pay Per Experience</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Not ready to subscribe? No problem! You can purchase individual live streams or videos starting at just $5
            </p>
            <Button className="bg-white text-[#ff7e29] hover:bg-gray-100 font-semibold">Browse Experiences</Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
