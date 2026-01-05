"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useLocation } from "wouter"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin, Star, Clock, Car, DollarSign } from "lucide-react"

export default function ExperienceBookingPage({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation()
  const [withTransfer, setWithTransfer] = useState(false)
  const [pickupLocation, setPickupLocation] = useState("")
  const [numberOfGuests, setNumberOfGuests] = useState(1)

  const experience = {
    id: params.id,
    title: "Nairobi National Park Morning Safari",
    location: "Nairobi",
    price: 60,
    duration: "5 hrs",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
  }

  const transferFare = withTransfer ? 35 : 0
  const experienceTotal = experience.price * numberOfGuests
  const totalPrice = experienceTotal + transferFare

  const handleBooking = () => {
    setLocation("/booking-success")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-extrabold text-primary mb-8">Book Your Experience</h1>
          </motion.div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader><CardTitle>Experience Details</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <img src={experience.image} alt={experience.title} className="w-32 h-32 object-cover rounded-lg" />
                    <div>
                      <h3 className="font-bold text-lg mb-2">{experience.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{experience.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{experience.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span className="text-sm font-semibold">{experience.rating}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Booking Information</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div><Label>Date</Label><Input type="date" className="mt-1" /></div>
                    <div><Label>Time</Label><Input type="time" className="mt-1" /></div>
                  </div>
                  <div>
                    <Label>Guests</Label>
                    <Input type="number" min="1" value={numberOfGuests} onChange={(e) => setNumberOfGuests(Number(e.target.value))} className="mt-1" />
                  </div>
                  <div className="flex items-start gap-3 pt-4 border-t">
                    <Checkbox id="transfer" checked={withTransfer} onCheckedChange={(v) => setWithTransfer(!!v)} />
                    <Label htmlFor="transfer" className="cursor-pointer">
                      <div className="flex items-center gap-2 font-bold"><Car className="w-5 h-5 text-primary" />Add Transfer</div>
                      <p className="text-xs text-muted-foreground">Round-trip airport/hotel transfer.</p>
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader><CardTitle className="flex items-center gap-2"><DollarSign className="w-5 h-5 text-primary" />Summary</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm"><span>Experience</span><span>${experienceTotal}</span></div>
                  {withTransfer && <div className="flex justify-between text-sm"><span>Transfer</span><span>${transferFare}</span></div>}
                  <div className="border-t pt-3 flex justify-between font-bold text-lg"><span>Total</span><span className="text-primary">${totalPrice}</span></div>
                  <Button onClick={handleBooking} className="w-full py-6 text-lg font-bold">Proceed to Payment</Button>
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