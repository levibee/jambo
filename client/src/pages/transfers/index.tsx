"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useLocation } from "wouter"
import { 
  Plane, 
  Building2, 
  MapPin, 
  Clock, 
  Users, 
  Car, 
  ChevronRight, 
  Calculator,
  Shield,
  Star,
  CheckCircle2,
  Calendar,
  CreditCard,
  Smartphone,
  ArrowRight,
  Navigation,
  Briefcase,
  Sparkles,
  Loader2,
  Wallet
} from "lucide-react"
import { Link } from "wouter"
import heroBackground from "@assets/luxury_fleet_of_black_transport_vehicles_in_studio_1768311916936.png"

const paymentMethods = [
  { id: "mpesa", name: "M-Pesa", icon: Smartphone, description: "Pay via M-Pesa" },
  { id: "card", name: "Card", icon: CreditCard, description: "Visa, Mastercard" },
  { id: "paypal", name: "PayPal", icon: Wallet, description: "PayPal account" },
]

const vehicleTypes = [
  { id: "sedan", name: "Sedan", capacity: 3, image: "", priceMultiplier: 1.0, description: "Comfortable for 1-3 passengers" },
  { id: "suv", name: "SUV", capacity: 5, image: "", priceMultiplier: 1.3, description: "Spacious for families" },
  { id: "van", name: "Van", capacity: 7, image: "", priceMultiplier: 1.6, description: "Perfect for groups" },
  { id: "safari-cruiser", name: "Safari Cruiser", capacity: 6, image: "", priceMultiplier: 2.0, description: "4x4 for adventure" }
]

const popularRoutes = [
  { from: "JKIA Airport", to: "Nairobi CBD", distance: 18, basePrice: 2500 },
  { from: "JKIA Airport", to: "Westlands", distance: 22, basePrice: 3000 },
  { from: "JKIA Airport", to: "Karen", distance: 25, basePrice: 3200 },
  { from: "Wilson Airport", to: "Nairobi CBD", distance: 8, basePrice: 1500 },
  { from: "Nairobi", to: "Nakuru", distance: 160, basePrice: 12000 },
  { from: "Nairobi", to: "Mombasa", distance: 480, basePrice: 35000 }
]

const getDistanceSurcharge = (distance: number): { multiplier: number; label: string } => {
  if (distance <= 15) return { multiplier: 1.0, label: "Standard" };
  if (distance <= 30) return { multiplier: 1.0, label: "Standard" };
  if (distance <= 50) return { multiplier: 1.1, label: "+10% (Medium Distance)" };
  if (distance <= 100) return { multiplier: 1.2, label: "+20% (Long Distance)" };
  if (distance <= 200) return { multiplier: 1.3, label: "+30% (Interstate)" };
  return { multiplier: 1.5, label: "+50% (Extended Journey)" };
}

export default function TransfersPage() {
  const { toast } = useToast()
  const { user, isLoading: authLoading } = useAuth()
  const [, setLocation] = useLocation()
  const [transferType, setTransferType] = useState("airport")
  const [pickup, setPickup] = useState("")
  const [dropoff, setDropoff] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [passengers, setPassengers] = useState(1)
  const [selectedVehicle, setSelectedVehicle] = useState("sedan")
  const [selectedPayment, setSelectedPayment] = useState("mpesa")
  const [estimatedPrice, setEstimatedPrice] = useState(0)
  const [distance, setDistance] = useState(0)
  const [distanceSurcharge, setDistanceSurcharge] = useState({ multiplier: 1.0, label: "Standard" })
  const [isBooking, setIsBooking] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [mpesaPhone, setMpesaPhone] = useState("")
  const [paymentStep, setPaymentStep] = useState<'select' | 'mpesa-input' | 'mpesa-waiting' | 'success'>('select')
  const [pendingBookingId, setPendingBookingId] = useState<string | null>(null)

  const baseFare = 500
  const pricePerKm = 80

  const openPaymentModal = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to book a transfer",
      })
      setLocation("/login?redirect=/transfers")
      return
    }

    if (!pickup || !dropoff || !date || !time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      })
      return
    }

    setPaymentStep('select')
    setShowPaymentModal(true)
  }

  const handleMpesaPayment = async () => {
    if (!mpesaPhone || mpesaPhone.length < 9) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid M-Pesa phone number",
        variant: "destructive"
      })
      return
    }

    setPaymentStep('mpesa-waiting')

    try {
      const response = await fetch("/api/payments/mpesa/stk-push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          phoneNumber: mpesaPhone.startsWith('254') ? mpesaPhone : `254${mpesaPhone.replace(/^0/, '')}`,
          amount: estimatedPrice,
          transferType,
          pickup,
          dropoff,
          date,
          time,
          passengers,
          vehicleType: selectedVehicle,
          distance
        })
      })

      const result = await response.json()
      if (result.success) {
        setPendingBookingId(result.bookingId)
        toast({
          title: "Payment Request Sent",
          description: "Check your phone for M-Pesa prompt. Enter your PIN to complete payment."
        })
        setTimeout(() => {
          setPaymentStep('success')
        }, 5000)
      } else {
        throw new Error(result.error)
      }
    } catch (error: any) {
      toast({
        title: "Payment Failed",
        description: error.message || "Please try again",
        variant: "destructive"
      })
      setPaymentStep('select')
    }
  }

  const handlePayLater = async () => {
    setIsBooking(true)
    try {
      const response = await fetch("/api/transfers/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          transferType,
          pickup,
          dropoff,
          date,
          time,
          passengers,
          vehicleType: selectedVehicle,
          distance,
          estimatedPrice,
          paymentMethod: 'pay_later',
          paymentStatus: "unpaid",
          status: "pending"
        })
      })

      const result = await response.json()
      if (result.success) {
        setPaymentStep('success')
        setPendingBookingId(result.booking.id)
        toast({
          title: "Booking Reserved!",
          description: "You can complete payment from your dashboard anytime before the transfer.",
        })
      } else {
        throw new Error(result.message || "Booking failed")
      }
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again",
        variant: "destructive"
      })
    } finally {
      setIsBooking(false)
    }
  }

  const handleCardPayment = async () => {
    setIsBooking(true)
    try {
      const response = await fetch("/api/transfers/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          transferType,
          pickup,
          dropoff,
          date,
          time,
          passengers,
          vehicleType: selectedVehicle,
          distance,
          estimatedPrice,
          paymentMethod: 'card',
          paymentStatus: "pending",
          status: "pending"
        })
      })

      const result = await response.json()
      if (result.success) {
        setPaymentStep('success')
        setPendingBookingId(result.booking.id)
      } else {
        throw new Error(result.error)
      }
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again",
        variant: "destructive"
      })
    } finally {
      setIsBooking(false)
    }
  }

  const handleBooking = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to book a transfer",
      })
      setLocation("/login?redirect=/transfers")
      return
    }

    if (!pickup || !dropoff || !date || !time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      })
      return
    }

    setIsBooking(true)
    try {
      const response = await fetch("/api/transfers/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          transferType,
          pickup,
          dropoff,
          date,
          time,
          passengers,
          vehicleType: selectedVehicle,
          distance,
          estimatedPrice,
          paymentMethod: selectedPayment,
          paymentStatus: "pending",
          status: "pending"
        })
      })

      const result = await response.json()
      if (result.success) {
        toast({
          title: "Booking Confirmed!",
          description: `Your transfer from ${pickup} to ${dropoff} has been booked. Booking ID: ${result.booking.id.slice(0, 8)}`
        })
        setPickup("")
        setDropoff("")
        setDate("")
        setTime("")
        setPassengers(1)
        setEstimatedPrice(0)
      } else {
        if (result.error?.includes("logged in")) {
          setLocation("/login?redirect=/transfers")
        }
        throw new Error(result.error)
      }
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again",
        variant: "destructive"
      })
    } finally {
      setIsBooking(false)
    }
  }

  useEffect(() => {
    const route = popularRoutes.find(r => 
      (r.from.toLowerCase().includes(pickup.toLowerCase()) || pickup.toLowerCase().includes(r.from.toLowerCase())) &&
      (r.to.toLowerCase().includes(dropoff.toLowerCase()) || dropoff.toLowerCase().includes(r.to.toLowerCase()))
    )
    
    if (route) {
      setDistance(route.distance)
      const vehicle = vehicleTypes.find(v => v.id === selectedVehicle)
      const vehicleMultiplier = vehicle?.priceMultiplier || 1
      const distSurcharge = getDistanceSurcharge(route.distance)
      setDistanceSurcharge(distSurcharge)
      setEstimatedPrice(Math.round((baseFare + (route.distance * pricePerKm)) * vehicleMultiplier * distSurcharge.multiplier))
    } else if (pickup && dropoff) {
      const estimatedDist = Math.floor(Math.random() * 30) + 10
      setDistance(estimatedDist)
      const vehicle = vehicleTypes.find(v => v.id === selectedVehicle)
      const vehicleMultiplier = vehicle?.priceMultiplier || 1
      const distSurcharge = getDistanceSurcharge(estimatedDist)
      setDistanceSurcharge(distSurcharge)
      setEstimatedPrice(Math.round((baseFare + (estimatedDist * pricePerKm)) * vehicleMultiplier * distSurcharge.multiplier))
    }
  }, [pickup, dropoff, selectedVehicle])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="relative pt-32 pb-32 px-6 overflow-visible">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat h-full w-full"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-gray-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/40" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-600/10 rounded-full blur-2xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-bold mb-6 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" /> Premium Transfer Service
            </Badge>
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="font-heading font-black text-white">JAMBO</span>
              <span className="font-heading font-thin italic text-orange-500 ml-4">TRANSFERS</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Reliable airport pickups, city transfers, and intercity travel across Kenya with professional drivers
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 pb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="border-none shadow-2xl rounded-[2rem] bg-white/95 backdrop-blur-xl overflow-visible">
                <CardHeader className="p-8 pb-4 border-b border-gray-100">
                  <Tabs defaultValue="airport" onValueChange={setTransferType}>
                    <TabsList className="bg-gray-100 p-1 rounded-2xl w-full grid grid-cols-2 md:grid-cols-4 gap-1 h-auto">
                      <TabsTrigger value="airport" className="rounded-xl font-bold text-[10px] md:text-xs uppercase tracking-widest py-3 data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                        <Plane className="w-4 h-4 mr-2" /> Airport
                      </TabsTrigger>
                      <TabsTrigger value="city" className="rounded-xl font-bold text-[10px] md:text-xs uppercase tracking-widest py-3 data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                        <Building2 className="w-4 h-4 mr-2" /> City
                      </TabsTrigger>
                      <TabsTrigger value="intercity" className="rounded-xl font-bold text-[10px] md:text-xs uppercase tracking-widest py-3 data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                        <Navigation className="w-4 h-4 mr-2" /> Intercity
                      </TabsTrigger>
                      <TabsTrigger value="corporate" className="rounded-xl font-bold text-[10px] md:text-xs uppercase tracking-widest py-3 data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                        <Briefcase className="w-4 h-4 mr-2" /> Corporate
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Pickup Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                        <Input 
                          placeholder="e.g., JKIA Airport" 
                          className="pl-12 h-14 rounded-xl border-gray-200 font-bold"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Drop-off Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                        <Input 
                          placeholder="e.g., Westlands, Nairobi" 
                          className="pl-12 h-14 rounded-xl border-gray-200 font-bold"
                          value={dropoff}
                          onChange={(e) => setDropoff(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input 
                          type="date" 
                          className="pl-12 h-14 rounded-xl border-gray-200 font-bold"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Time</Label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input 
                          type="time" 
                          className="pl-12 h-14 rounded-xl border-gray-200 font-bold"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Passengers</Label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input 
                          type="number" 
                          min="1" 
                          max="10"
                          className="pl-12 h-14 rounded-xl border-gray-200 font-bold"
                          value={passengers}
                          onChange={(e) => setPassengers(parseInt(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Select Vehicle</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {vehicleTypes.map((vehicle) => (
                        <motion.div
                          key={vehicle.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedVehicle(vehicle.id)}
                          className={`cursor-pointer p-4 rounded-2xl border-2 transition-all ${
                            selectedVehicle === vehicle.id
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-100 bg-gray-50 hover:border-gray-200"
                          }`}
                        >
                          <div className="h-16 bg-gray-200 rounded-xl mb-3 flex items-center justify-center">
                            <Car className={`w-8 h-8 ${selectedVehicle === vehicle.id ? 'text-orange-500' : 'text-gray-400'}`} />
                          </div>
                          <h4 className="font-black text-gray-900 text-sm">{vehicle.name}</h4>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            Up to {vehicle.capacity} guests
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-none shadow-2xl rounded-[2rem] bg-white/95 backdrop-blur-xl overflow-hidden md:sticky md:top-28">
                <CardHeader className="p-6 pb-4 bg-gradient-to-r from-orange-500 to-orange-600">
                  <div className="flex items-center gap-3">
                    <Calculator className="w-6 h-6 text-white" />
                    <CardTitle className="text-white font-black">Fare Estimate</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <AnimatePresence mode="wait">
                    {estimatedPrice > 0 ? (
                      <motion.div
                        key="price"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center py-6"
                      >
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Estimated Fare</p>
                        <p className="text-5xl font-black text-gray-900">
                          KES {estimatedPrice.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500 font-bold mt-2">
                          {distance} km • {vehicleTypes.find(v => v.id === selectedVehicle)?.name}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-6"
                      >
                        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                          <Calculator className="w-8 h-8 text-gray-300" />
                        </div>
                        <p className="text-sm text-gray-400 font-bold">
                          Enter pickup & drop-off to see fare
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="space-y-3 pt-4 border-t border-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 font-bold">Base Fare</span>
                      <span className="font-black text-gray-900">KES {baseFare}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 font-bold">Rate per KM</span>
                      <span className="font-black text-gray-900">KES {pricePerKm}/km</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 font-bold">Vehicle Surcharge</span>
                      <span className="font-black text-gray-900">
                        {((vehicleTypes.find(v => v.id === selectedVehicle)?.priceMultiplier || 1) - 1) * 100}%
                      </span>
                    </div>
                    {distance > 30 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 font-bold">Distance Surcharge</span>
                        <span className="font-black text-orange-600">{distanceSurcharge.label}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-100">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Payment Method</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {paymentMethods.map((method) => (
                        <motion.div
                          key={method.id}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`cursor-pointer p-3 rounded-xl border-2 transition-all text-center ${
                            selectedPayment === method.id
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-100 bg-gray-50 hover:border-gray-200"
                          }`}
                        >
                          <method.icon className={`w-5 h-5 mx-auto mb-1 ${selectedPayment === method.id ? 'text-orange-500' : 'text-gray-400'}`} />
                          <p className="font-bold text-xs">{method.name}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {!user && !authLoading && (
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl text-center">
                      <p className="text-xs text-orange-700 font-bold">
                        Please log in to complete your booking
                      </p>
                    </div>
                  )}

                  <Button 
                    onClick={openPaymentModal}
                    disabled={isBooking || !pickup || !dropoff}
                    className="w-full h-14 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-lg disabled:opacity-50"
                  >
                    {isBooking ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...
                      </>
                    ) : (
                      <>
                        Book Now <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="flex items-center justify-center gap-6 pt-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <CreditCard className="w-4 h-4" />
                      <span className="text-xs font-bold">Card</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <Smartphone className="w-4 h-4" />
                      <span className="text-xs font-bold">M-Pesa</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Popular Routes</h2>
            <p className="text-gray-500 font-medium max-w-xl mx-auto">
              Quick booking for frequently traveled routes across Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularRoutes.map((route, i) => {
              const surcharge = getDistanceSurcharge(route.distance);
              const dynamicPrice = Math.round(route.basePrice * surcharge.multiplier);
              const hasSurcharge = surcharge.multiplier > 1;
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="border-none shadow-sm rounded-3xl bg-white hover:shadow-lg transition-all cursor-pointer group overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center relative">
                          <Navigation className="w-6 h-6 text-orange-500" />
                          {hasSurcharge && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-black text-gray-900">{route.from}</span>
                            <ArrowRight className="w-4 h-4 text-gray-300" />
                            <span className="font-black text-gray-900">{route.to}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-xs text-gray-400 font-bold">{route.distance} km</p>
                            {hasSurcharge && (
                              <Badge className="text-[9px] bg-green-100 text-green-700 border-0 px-1.5 py-0">{surcharge.label}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                        <div>
                          <p className="text-2xl font-black text-orange-600">
                            KES {dynamicPrice.toLocaleString()}
                          </p>
                          {hasSurcharge && (
                            <p className="text-xs text-gray-400 line-through">KES {route.basePrice.toLocaleString()}</p>
                          )}
                        </div>
                        <Button variant="ghost" className="rounded-xl font-black text-xs uppercase tracking-widest group-hover:text-orange-600">
                          Book <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Verified Drivers", description: "Background-checked & licensed professionals" },
              { icon: Clock, title: "24/7 Service", description: "Available round the clock for your convenience" },
              { icon: Star, title: "Top Rated", description: "4.9★ average rating from satisfied customers" },
              { icon: CheckCircle2, title: "Instant Booking", description: "Confirm your ride in under 60 seconds" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-black text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-center">
              {paymentStep === 'success' ? 'Booking Confirmed!' : 'Complete Payment'}
            </DialogTitle>
            <DialogDescription className="text-center">
              {paymentStep === 'success' 
                ? 'Your transfer has been booked successfully'
                : `Total Amount: KES ${estimatedPrice.toLocaleString()}`}
            </DialogDescription>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {paymentStep === 'select' && (
              <motion.div
                key="select"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4 py-4"
              >
                <div className="space-y-3">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest text-center">Select Payment Method</p>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedPayment('mpesa')
                      setPaymentStep('mpesa-input')
                    }}
                    className="w-full p-4 rounded-2xl border-2 border-green-500 bg-green-50 hover:bg-green-100 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-black text-green-700">M-Pesa</p>
                      <p className="text-xs text-green-600">Pay instantly via M-Pesa STK Push</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-green-500" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedPayment('card')
                      handleCardPayment()
                    }}
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-black text-gray-700">Card Payment</p>
                      <p className="text-xs text-gray-500">Visa, Mastercard, or other cards</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedPayment('paypal')
                      handleCardPayment()
                    }}
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-black text-gray-700">PayPal</p>
                      <p className="text-xs text-gray-500">Pay with your PayPal account</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </motion.button>

                  <div className="relative py-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-xs font-bold text-gray-400 uppercase">or</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePayLater}
                    disabled={isBooking}
                    className="w-full p-4 rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50/50 transition-all flex items-center gap-4 hover-elevate"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-orange-500" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-black text-orange-600">Pay Later</p>
                      <p className="text-xs text-orange-500">Reserve now, pay before your trip</p>
                    </div>
                    {isBooking ? (
                      <Loader2 className="w-5 h-5 text-orange-400 animate-spin" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-orange-400" />
                    )}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {paymentStep === 'mpesa-input' && (
              <motion.div
                key="mpesa-input"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 py-4"
              >
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-10 h-10 text-green-600" />
                  </div>
                  <p className="font-bold text-gray-900 mb-2">Enter your M-Pesa number</p>
                  <p className="text-sm text-gray-500">You'll receive a payment prompt on your phone</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Phone Number</Label>
                  <div className="flex">
                    <div className="px-4 h-14 bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl flex items-center">
                      <span className="font-black text-gray-700">+254</span>
                    </div>
                    <Input
                      type="tel"
                      placeholder="7XXXXXXXX"
                      value={mpesaPhone}
                      onChange={(e) => setMpesaPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                      className="h-14 rounded-l-none rounded-r-xl border-gray-200 font-bold text-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-400">Enter your Safaricom number</p>
                </div>

                <div className="p-4 bg-green-50 rounded-2xl border border-green-200">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-green-700">Amount to Pay</span>
                    <span className="text-2xl font-black text-green-700">KES {estimatedPrice.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setPaymentStep('select')}
                    className="flex-1 h-12 rounded-xl font-bold"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleMpesaPayment}
                    disabled={!mpesaPhone || mpesaPhone.length < 9}
                    className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700 font-bold"
                  >
                    Pay Now
                  </Button>
                </div>
              </motion.div>
            )}

            {paymentStep === 'mpesa-waiting' && (
              <motion.div
                key="mpesa-waiting"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                  <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
                </div>
                <div>
                  <p className="text-xl font-black text-gray-900 mb-2">Check Your Phone</p>
                  <p className="text-gray-500">
                    An M-Pesa payment prompt has been sent to<br />
                    <span className="font-bold text-gray-700">+254 {mpesaPhone}</span>
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-200">
                  <p className="text-sm text-yellow-700">
                    <strong>Enter your M-Pesa PIN</strong> on your phone to complete the payment of <strong>KES {estimatedPrice.toLocaleString()}</strong>
                  </p>
                </div>
              </motion.div>
            )}

            {paymentStep === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <div>
                  <p className="text-xl font-black text-gray-900 mb-2">Payment Successful!</p>
                  <p className="text-gray-500 mb-4">
                    Your transfer has been booked and confirmed.
                  </p>
                  {pendingBookingId && (
                    <p className="text-sm text-gray-400">
                      Booking ID: <span className="font-mono font-bold">{pendingBookingId.slice(0, 8)}</span>
                    </p>
                  )}
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl space-y-2 text-left">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">From</span>
                    <span className="font-bold">{pickup}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">To</span>
                    <span className="font-bold">{dropoff}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date</span>
                    <span className="font-bold">{date}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="text-gray-500">Amount Paid</span>
                    <span className="font-black text-green-600">KES {estimatedPrice.toLocaleString()}</span>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    setShowPaymentModal(false)
                    setPickup("")
                    setDropoff("")
                    setDate("")
                    setTime("")
                    setMpesaPhone("")
                    setPaymentStep('select')
                    setPendingBookingId(null)
                  }}
                  className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold"
                >
                  Done
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
