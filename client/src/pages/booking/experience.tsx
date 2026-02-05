"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useLocation } from "wouter"
import { useMutation } from "@tanstack/react-query"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, Car, DollarSign, Check, ArrowRight, Loader2, Sparkles, MapPinned, RotateCcw } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

const BASE_TRANSFER_FARE = 3500
const RETURN_TRANSFER_FARE = 3000

export default function ExperienceBookingPage({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation()
  const { toast } = useToast()
  const [addExperience, setAddExperience] = useState(true)
  const [includeReturn, setIncludeReturn] = useState(false)
  const [pickupLocation, setPickupLocation] = useState("")
  const [dropoffLocation, setDropoffLocation] = useState("")
  const [numberOfGuests, setNumberOfGuests] = useState(1)
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const experience = {
    id: params.id,
    title: "Nairobi National Park Morning Safari",
    location: "Nairobi",
    price: 4500,
    duration: "5 hrs",
    rating: 5.0,
    hostName: "Safari Adventures KE",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
  }

  const transferFare = BASE_TRANSFER_FARE
  const returnFare = includeReturn ? RETURN_TRANSFER_FARE : 0
  const experienceFare = addExperience ? experience.price * numberOfGuests : 0
  const totalPrice = transferFare + returnFare + experienceFare

  const bookingMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/experiences/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Booking failed');
      }
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed!",
        description: "Your transfer has been booked successfully.",
      });
      setLocation("/booking-success");
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const validateBooking = () => {
    if (!pickupLocation || !date) {
      toast({
        title: "Missing Information",
        description: "Please enter pickup location and date",
        variant: "destructive",
      });
      return false;
    }
    return true;
  }

  const handleBooking = () => {
    if (!validateBooking()) return;

    bookingMutation.mutate({
      experienceName: addExperience ? experience.title : "Transfer Only",
      date,
      time,
      guests: numberOfGuests,
      transferFare,
      returnFare,
      experienceFare,
      totalPrice,
      pickupLocation,
      dropoffLocation: dropoffLocation || experience.location,
      includesExperience: addExperience,
      includesReturn: includeReturn,
    });
  }

  const handlePayLater = () => {
    if (!validateBooking()) return;

    bookingMutation.mutate({
      experienceName: addExperience ? experience.title : "Transfer Only",
      date,
      time,
      guests: numberOfGuests,
      transferFare,
      returnFare,
      experienceFare,
      totalPrice,
      pickupLocation,
      dropoffLocation: dropoffLocation || experience.location,
      includesExperience: addExperience,
      includesReturn: includeReturn,
      paymentMethod: 'pay_later',
      paymentStatus: 'unpaid',
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-white">
      <Navbar />
      <div className="pt-28 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Badge className="bg-orange-100 text-orange-700 mb-4">
              <Car className="w-3 h-3 mr-1" /> Transfer + Experience
            </Badge>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Book Your Jambo Transfer</h1>
            <p className="text-gray-600">
              Every experience includes mandatory Jambo Xpress transfer service for your safety and convenience.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-white">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-orange-700">
                        <Car className="w-5 h-5" /> Jambo Transfer
                      </CardTitle>
                      <Badge className="bg-green-100 text-green-700">
                        <Check className="w-3 h-3 mr-1" /> Included
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 bg-white/80 p-3 rounded-lg border border-orange-100">
                      Your booking includes a safe, comfortable transfer from your pickup location to the experience venue and back. 
                      Our verified drivers ensure you arrive on time and in style.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label className="flex items-center gap-2 text-gray-700">
                          <MapPin className="w-4 h-4 text-green-600" /> Pickup Location
                        </Label>
                        <Input 
                          placeholder="e.g., JKIA Airport, Nairobi" 
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="mt-1 border-orange-200 focus:border-orange-400" 
                        />
                      </div>
                      <div>
                        <Label className="flex items-center gap-2 text-gray-700">
                          <MapPinned className="w-4 h-4 text-red-600" /> Drop-off Location
                        </Label>
                        <Input 
                          placeholder={experience.location}
                          value={dropoffLocation}
                          onChange={(e) => setDropoffLocation(e.target.value)}
                          className="mt-1 border-orange-200 focus:border-orange-400" 
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                            <RotateCcw className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">Include Return Trip</p>
                            <p className="text-xs text-gray-500">From {dropoffLocation || experience.location} back to {pickupLocation || 'your pickup'}</p>
                          </div>
                        </div>
                        <Switch 
                          checked={includeReturn} 
                          onCheckedChange={setIncludeReturn}
                          className="data-[state=checked]:bg-orange-500"
                        />
                      </div>
                      {includeReturn && (
                        <div className="mt-3 pt-3 border-t border-orange-200 flex justify-between items-center">
                          <span className="text-sm text-gray-600">Return Transfer Fare</span>
                          <span className="font-bold text-orange-600">+ KES {RETURN_TRANSFER_FARE.toLocaleString()}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-orange-100">
                      <span className="font-semibold text-gray-700">Base Transfer Fare</span>
                      <span className="text-xl font-black text-orange-600">KES {transferFare.toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className={`transition-all ${addExperience ? 'border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white' : 'border border-gray-200 opacity-75'}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className={`w-5 h-5 ${addExperience ? 'text-purple-600' : 'text-gray-400'}`} /> 
                        Add Experience
                      </CardTitle>
                      <Checkbox 
                        id="add-experience" 
                        checked={addExperience} 
                        onCheckedChange={(v) => setAddExperience(!!v)}
                        className="data-[state=checked]:bg-purple-600"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-4">
                      <img 
                        src={experience.image} 
                        alt={experience.title} 
                        className={`w-28 h-28 object-cover rounded-xl transition-all ${!addExperience && 'grayscale opacity-50'}`} 
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{experience.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{experience.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{experience.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{experience.rating}</span>
                          </div>
                          <span className="text-xs text-gray-400">by {experience.hostName}</span>
                        </div>
                      </div>
                    </div>
                    {addExperience && (
                      <div className="flex justify-between items-center pt-3 border-t border-purple-100">
                        <span className="font-semibold text-gray-700">Experience Price ({numberOfGuests} guests)</span>
                        <span className="text-xl font-black text-purple-600">KES {experienceFare.toLocaleString()}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Booking Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Date</Label>
                        <Input 
                          type="date" 
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="mt-1" 
                        />
                      </div>
                      <div>
                        <Label>Time</Label>
                        <Input 
                          type="time" 
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="mt-1" 
                        />
                      </div>
                    </div>
                    {addExperience && (
                      <div>
                        <Label>Number of Guests</Label>
                        <Input 
                          type="number" 
                          min="1" 
                          value={numberOfGuests} 
                          onChange={(e) => setNumberOfGuests(Number(e.target.value))} 
                          className="mt-1" 
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="sticky top-24 border-2 border-gray-200 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" /> Price Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-5">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 text-sm">
                          <Car className="w-4 h-4 text-orange-500" /> Jambo Transfer
                        </span>
                        <span className="font-semibold">KES {transferFare.toLocaleString()}</span>
                      </div>
                      {includeReturn && (
                        <div className="flex justify-between items-center">
                          <span className="flex items-center gap-2 text-sm">
                            <RotateCcw className="w-4 h-4 text-orange-500" /> Return Transfer
                          </span>
                          <span className="font-semibold">KES {returnFare.toLocaleString()}</span>
                        </div>
                      )}
                      {addExperience && (
                        <div className="flex justify-between items-center">
                          <span className="flex items-center gap-2 text-sm">
                            <Sparkles className="w-4 h-4 text-purple-500" /> Experience ({numberOfGuests}x)
                          </span>
                          <span className="font-semibold">KES {experienceFare.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">Total</span>
                        <span className="text-2xl font-black text-orange-600">
                          KES {totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Button 
                      onClick={handleBooking} 
                      disabled={bookingMutation.isPending}
                      className="w-full py-6 text-lg font-bold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-xl"
                    >
                      {bookingMutation.isPending ? (
                        <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Booking...</>
                      ) : (
                        <>Proceed to Payment <ArrowRight className="w-5 h-5 ml-2" /></>
                      )}
                    </Button>

                    <div className="relative py-2">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200" />
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-white px-3 text-xs font-bold text-gray-400 uppercase">or</span>
                      </div>
                    </div>

                    <Button 
                      onClick={handlePayLater} 
                      disabled={bookingMutation.isPending}
                      variant="outline"
                      className="w-full py-5 text-base font-bold border-2 border-dashed border-orange-300 text-orange-600 rounded-xl"
                    >
                      {bookingMutation.isPending ? (
                        <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Processing...</>
                      ) : (
                        <><Clock className="w-4 h-4 mr-2" /> Pay Later</>
                      )}
                    </Button>

                    <div className="text-center">
                      <p className="text-xs text-gray-400">Pay now or reserve and pay before your experience</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
