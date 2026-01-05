"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Smartphone, Banknote } from "lucide-react"

export default function ConfirmBookingPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" })
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [agreed, setAgreed] = useState(false)
  const [showMpesaPrompt, setShowMpesaPrompt] = useState(false)

  const selectedCar = { name: "Economy Sedan", pricePerKm: 0.8, image: "/toyota-sedan.jpg" }
  const distance = 12

  const calculateFare = () => (selectedCar.pricePerKm * distance).toFixed(2)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      alert("Please agree to the Terms and Conditions")
      return
    }

    if (paymentMethod === "mpesa") {
      setShowMpesaPrompt(true)
      return
    }

    router.push("/booking-success")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-32 pb-10 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-3">Confirm Your Booking</h1>
          <p className="text-gray-600">Review your ride details and complete your booking</p>
        </motion.div>
      </header>

      <div className="max-w-4xl mx-auto px-6 pb-16">
        {/* Booking Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-[#ff7e29] mb-4">Booking Summary</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <img
                  src={selectedCar.image || "/placeholder.svg"}
                  alt={selectedCar.name}
                  className="rounded-xl w-full h-48 object-cover"
                />
                <div className="flex flex-col justify-center">
                  <p className="text-gray-700 mb-2">
                    <strong>Car:</strong> {selectedCar.name}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Rate:</strong> Ksh {selectedCar.pricePerKm} per km
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Distance:</strong> {distance} km
                  </p>
                  <p className="text-lg font-semibold mt-3">
                    Estimated Fare: <span className="text-[#ff7e29]">Ksh {calculateFare()}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Passenger Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-[#ff7e29] mb-4">Passenger Details</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    required
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    placeholder="07XXXXXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Special Requests (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special requests or notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-1"
                  />
                </div>

                {/* Payment Method Tabs */}
                <div>
                  <Label className="mb-3 block">Payment Method</Label>
                  <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger
                        value="cash"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        <Banknote className="w-4 h-4 mr-2" />
                        Cash
                      </TabsTrigger>
                      <TabsTrigger
                        value="card"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        <CreditCard className="w-4 h-4 mr-2" />
                        Card
                      </TabsTrigger>
                      <TabsTrigger
                        value="mpesa"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        <Smartphone className="w-4 h-4 mr-2" />
                        M-Pesa
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="cash" className="text-center py-4 text-gray-600">
                      Pay cash to the driver
                    </TabsContent>
                    <TabsContent value="card" className="text-center py-4 text-gray-600">
                      Card payment on delivery
                    </TabsContent>
                    <TabsContent value="mpesa" className="text-center py-4 text-gray-600">
                      M-Pesa payment prompt
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreed}
                    onChange={() => setAgreed(!agreed)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    I agree to the <span className="text-[#ff7e29] underline cursor-pointer">Terms and Conditions</span>
                  </label>
                </div>

                <Button type="submit" className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white" size="lg">
                  Confirm Booking
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* M-Pesa Prompt Modal */}
      {showMpesaPrompt && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center"
          >
            <h2 className="text-2xl font-bold text-[#ff7e29] mb-3">M-Pesa Payment</h2>
            <p className="text-gray-700 mb-4">
              Pay Ksh {calculateFare()} to Till Number <strong>123456</strong>
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => router.push("/booking-success")}
                className="flex-1 bg-[#ff7e29] hover:bg-[#ff9548] text-white"
              >
                Confirm Payment
              </Button>
              <Button onClick={() => setShowMpesaPrompt(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  )
}
