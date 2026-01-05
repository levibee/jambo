"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin, Star, Clock, Car, DollarSign } from "lucide-react"

export default function ExperienceBookingPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [withTransfer, setWithTransfer] = useState(false)
  const [pickupLocation, setPickupLocation] = useState("")
  const [numberOfGuests, setNumberOfGuests] = useState(1)

  // Mock experience data
  const experience = {
    id: params.id,
    title: "Nairobi National Park Morning Safari",
    location: "Nairobi",
    price: 60,
    duration: "5 hrs",
    rating: 5.0,
    image: "/nairobi-national-park-safari.jpg",
  }

  // Mock transfer fare calculation based on distance
  const calculateTransferFare = () => {
    if (!pickupLocation) return 0
    // Simplified calculation - in production, use actual distance API
    const baseRate = 15
    const distanceMultiplier = pickupLocation.length > 10 ? 2.5 : 1.5
    return Math.round(baseRate * distanceMultiplier)
  }

  const transferFare = withTransfer ? calculateTransferFare() : 0
  const experienceTotal = experience.price * numberOfGuests
  const totalPrice = experienceTotal + transferFare

  const handleBooking = () => {
    // In production, this would send booking data to backend
    router.push(
      `/confirm-booking?experienceId=${params.id}&withTransfer=${withTransfer}&transferFare=${transferFare}&total=${totalPrice}`,
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-8">Book Your Experience</h1>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Experience Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <img
                      src={experience.image || "/placeholder.svg"}
                      alt={experience.title}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-bold text-lg mb-2">{experience.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {experience.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {experience.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                        <span className="text-sm font-semibold">{experience.rating}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Booking Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input id="date" type="date" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time</Label>
                      <Input id="time" type="time" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="guests">Number of Guests</Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="10"
                      value={numberOfGuests}
                      onChange={(e) => setNumberOfGuests(Number.parseInt(e.target.value) || 1)}
                      className="mt-1"
                    />
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="with-transfer"
                        checked={withTransfer}
                        onCheckedChange={(checked) => setWithTransfer(checked as boolean)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <label
                          htmlFor="with-transfer"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Car className="w-5 h-5 text-[#ff7e29]" />
                            <span className="font-semibold">Travel with Jambo Xpress</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            Add airport/hotel transfer to your experience. Your host earns 20% commission on the
                            transfer fare.
                          </p>
                        </label>
                      </div>
                    </div>

                    {withTransfer && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-4 space-y-4"
                      >
                        <div>
                          <Label htmlFor="pickup">Pickup Location</Label>
                          <Input
                            id="pickup"
                            placeholder="e.g., JKIA Airport, Hotel Name, Address"
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            className="mt-1"
                          />
                        </div>

                        {pickupLocation && transferFare > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-green-50 border border-green-200 rounded-lg p-4"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold text-green-900">Transfer Fare Calculated</span>
                              <span className="text-lg font-bold text-green-700">${transferFare}</span>
                            </div>
                            <p className="text-xs text-green-800">
                              Includes pickup, drop-off to experience, and return. Your host receives $
                              {(transferFare * 0.2).toFixed(2)} (20% commission).
                            </p>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+254 700 000000" className="mt-1" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Price Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#ff7e29]" />
                    Price Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Experience ({numberOfGuests} {numberOfGuests > 1 ? "guests" : "guest"})
                      </span>
                      <span className="font-semibold">${experienceTotal}</span>
                    </div>

                    {withTransfer && transferFare > 0 && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Car className="w-4 h-4" />
                            Transfer (Jambo Xpress)
                          </span>
                          <span className="font-semibold">${transferFare}</span>
                        </div>
                        <div className="bg-blue-50 border border-blue-200 rounded p-2">
                          <p className="text-xs text-blue-800">Host commission: ${(transferFare * 0.2).toFixed(2)}</p>
                        </div>
                      </>
                    )}

                    <div className="border-t pt-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-bold text-2xl text-[#ff7e29]">${totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleBooking}
                    className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white text-lg py-6"
                    disabled={!pickupLocation && withTransfer}
                  >
                    Proceed to Payment
                  </Button>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <h4 className="font-semibold text-sm">Included:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>✓ Professional guide</li>
                      <li>✓ All entrance fees</li>
                      <li>✓ Bottled water</li>
                      {withTransfer && <li>✓ Round-trip transfer</li>}
                      <li>✓ Free cancellation up to 24hrs</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
