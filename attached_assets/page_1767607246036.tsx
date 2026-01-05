"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import NairobiAnimation from "@/components/nairobi-animation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Star, Clock, Users, MapPin, Plane, Calculator, TrendingUp, Award, Gift } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  const [bookingType, setBookingType] = useState("transfer")
  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
  })
  const [estimatedFare, setEstimatedFare] = useState<number | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })

    if (e.target.name === "pickup" || e.target.name === "dropoff") {
      if (formData.pickup && formData.dropoff) {
        calculateFare(formData.pickup, formData.dropoff)
      }
    }
  }

  const calculateFare = (pickup: string, dropoff: string) => {
    const routes: { [key: string]: number } = {
      "jkia-westlands": 45,
      "jkia-cbd": 35,
      "jkia-karen": 50,
      "cbd-westlands": 20,
      "cbd-karen": 30,
      default: 40,
    }

    const routeKey = `${pickup.toLowerCase()}-${dropoff.toLowerCase()}`
    const fare = routes[routeKey] || routes["default"]
    setEstimatedFare(fare)
  }

  const handleBookTransfer = () => {
    if (formData.pickup && formData.dropoff && formData.date) {
      router.push(
        `/confirm-booking?pickup=${formData.pickup}&dropoff=${formData.dropoff}&date=${formData.date}&time=${formData.time}&passengers=${formData.passengers}&fare=${estimatedFare}`,
      )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#ff7e29] mb-4">Welcome to Jamboxpress</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your gateway to seamless airport transfers and authentic Kenyan adventures
            </p>
          </motion.div>

          {/* Animated Booking Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="max-w-4xl mx-auto shadow-xl">
              <CardContent className="p-6">
                <Tabs defaultValue="transfer" className="w-full" onValueChange={setBookingType}>
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger
                      value="transfer"
                      className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                    >
                      <Plane className="w-4 h-4 mr-2" />
                      Airport Transfer
                    </TabsTrigger>
                    <TabsTrigger
                      value="experience"
                      className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Experiences
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="transfer" className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="pickup">Pickup Location</Label>
                        <Input
                          id="pickup"
                          name="pickup"
                          placeholder="e.g., JKIA Airport"
                          value={formData.pickup}
                          onChange={handleInputChange}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="dropoff">Drop-off Location</Label>
                        <Input
                          id="dropoff"
                          name="dropoff"
                          placeholder="e.g., Westlands, Nairobi"
                          value={formData.dropoff}
                          onChange={handleInputChange}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="date">Date</Label>
                        <Input
                          id="date"
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Time</Label>
                        <Input
                          id="time"
                          name="time"
                          type="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="passengers">Passengers</Label>
                        <Input
                          id="passengers"
                          name="passengers"
                          type="number"
                          min="1"
                          value={formData.passengers}
                          onChange={handleInputChange}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    {estimatedFare && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-gradient-to-r from-[#ff7e29]/10 to-[#ff9548]/10 rounded-lg border border-[#ff7e29]/20"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Calculator className="w-5 h-5 text-[#ff7e29]" />
                            <span className="font-semibold text-gray-700">Estimated Fare</span>
                          </div>
                          <span className="text-2xl font-bold text-[#ff7e29]">${estimatedFare}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-2">
                          Final price may vary based on vehicle choice and traffic
                        </p>
                      </motion.div>
                    )}

                    <Button
                      onClick={handleBookTransfer}
                      className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                      size="lg"
                    >
                      Book Transfer
                    </Button>
                  </TabsContent>

                  <TabsContent value="experience" className="text-center py-8">
                    <p className="text-gray-600 mb-4">Discover authentic Kenyan experiences</p>
                    <Button
                      onClick={() => router.push("/adventures")}
                      className="bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                      size="lg"
                    >
                      Explore Adventures
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Nairobi Animation */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <NairobiAnimation />
      </section>

      {/* Statistics */}
      <section className="bg-[#fff8f2] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold mb-3">Trusted by Thousands</h2>
            <p className="text-gray-600">Your reliable partner for airport transfers and experiences</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "1,100+", label: "Successful Trips", icon: TrendingUp },
              { value: "100+", label: "Verified Drivers", icon: Shield },
              { value: "4.9/5", label: "Customer Rating", icon: Star },
              { value: "99.8%", label: "On-Time Arrivals", icon: Clock },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6 text-center">
                    <stat.icon className="w-8 h-8 text-[#ff7e29] mx-auto mb-3" />
                    <div className="text-3xl md:text-4xl font-bold text-[#ff7e29] mb-2">{stat.value}</div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Referral Program Banner */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] rounded-2xl p-8 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Gift className="w-12 h-12" />
              <div>
                <h3 className="text-2xl font-bold mb-1">Refer & Earn $10</h3>
                <p className="opacity-90">Invite friends to Jambo and both get $10 credit</p>
              </div>
            </div>
            <Button className="bg-white text-[#ff7e29] hover:bg-gray-100 font-semibold px-8">Get Referral Link</Button>
          </div>
        </motion.div>
      </section>

      {/* Featured Experiences */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Experiences</h2>
            <p className="text-gray-600">Discover authentic Kenyan experiences</p>
          </div>
          <Button variant="outline" onClick={() => router.push("/adventures")}>
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 1,
              title: "Nairobi National Park Morning Safari",
              location: "Nairobi",
              price: 60,
              duration: "5 hrs",
              image: "/nairobi-national-park-safari.jpg",
              rating: 5.0,
              reviews: 234,
            },
            {
              id: 2,
              title: "Karura Forest Biking & Picnic",
              location: "Nairobi",
              price: 25,
              duration: "3 hrs",
              image: "/karura-forest-biking.jpg",
              rating: 4.8,
              reviews: 187,
            },
            {
              id: 3,
              title: "Kibera Street Art & Culture Walk",
              location: "Nairobi",
              price: 20,
              duration: "2.5 hrs",
              image: "/kibera-street-art.jpg",
              rating: 4.9,
              reviews: 156,
            },
          ].map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow">
                <img src={exp.image || "/placeholder.svg"} alt={exp.title} className="w-full h-48 object-cover" />
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2">{exp.title}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                      {exp.rating} ({exp.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#ff7e29] font-bold">${exp.price}</span>
                    <span className="text-sm text-gray-600">{exp.duration}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why Choose Jamboxpress</h2>
            <p className="text-gray-600">Your trusted partner for Kenyan experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Verified Partners", desc: "All drivers and hosts are thoroughly vetted" },
              { icon: Star, title: "Top Rated", desc: "4.9 average rating from thousands of travelers" },
              { icon: Clock, title: "24/7 Support", desc: "Round-the-clock customer support" },
              { icon: Users, title: "Local Experts", desc: "Experience Kenya through local eyes" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <item.icon className="w-12 h-12 text-[#ff7e29] mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-[#ff7e29]/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Award className="w-16 h-16 text-[#ff7e29]" />
              <div>
                <h3 className="text-2xl font-bold mb-2">Join Jambo Rewards</h3>
                <p className="text-gray-600">Earn points on every booking and redeem for free rides & experiences</p>
                <div className="flex gap-4 mt-3 text-sm">
                  <span className="flex items-center gap-1 text-[#ff7e29] font-semibold">
                    <Star className="w-4 h-4 fill-[#ff7e29]" />
                    Earn 10 points per $1
                  </span>
                  <span className="flex items-center gap-1 text-[#ff7e29] font-semibold">
                    <Gift className="w-4 h-4" />
                    Exclusive member deals
                  </span>
                </div>
              </div>
            </div>
            <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white font-semibold px-8">Sign Up Free</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
