"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Star, Clock, Search, Video, Play, Users, Radio, Calendar, Bell } from "lucide-react"
import Link from "next/link"

export default function AdventuresPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [experienceType, setExperienceType] = useState("physical")

  const physicalExperiences = [
    {
      id: 1,
      title: "Nairobi National Park Morning Safari",
      location: "Nairobi",
      price: 60,
      duration: "5 hrs",
      image: "/nairobi-national-park-safari.jpg",
      rating: 5.0,
      category: "wildlife",
    },
    {
      id: 2,
      title: "Karura Forest Biking & Picnic",
      location: "Nairobi",
      price: 25,
      duration: "3 hrs",
      image: "/karura-forest-biking.jpg",
      rating: 4.8,
      category: "nature",
    },
    {
      id: 3,
      title: "Kibera Street Art & Culture Walk",
      location: "Nairobi",
      price: 20,
      duration: "2.5 hrs",
      image: "/kibera-street-art.jpg",
      rating: 4.9,
      category: "culture",
    },
    {
      id: 4,
      title: "Coffee Farm Experience",
      location: "Kiambu",
      price: 30,
      duration: "2 hrs",
      image: "/coffee-farm-kenya.jpg",
      rating: 4.7,
      category: "culture",
    },
    {
      id: 5,
      title: "Giraffe Centre Visit",
      location: "Karen, Nairobi",
      price: 45,
      duration: "4 hrs",
      image: "/giraffe-centre-kenya.jpg",
      rating: 4.9,
      category: "wildlife",
    },
    {
      id: 6,
      title: "Nairobi Street Food Safari",
      location: "Nairobi",
      price: 22,
      duration: "3 hrs",
      image: "/nairobi-street-food.jpg",
      rating: 4.8,
      category: "food",
    },
  ]

  const upcomingStreams = [
    {
      id: 101,
      title: "Sunset Safari Drive",
      host: "Safari Kenya Tours",
      price: 15,
      scheduledDate: "Dec 20, 2025",
      scheduledTime: "6:00 PM EAT",
      registered: 45,
      duration: "2 hrs",
      image: "/maasai-mara-safari-sunset.jpg",
      rating: 4.9,
      category: "wildlife",
      type: "upcoming",
    },
    {
      id: 102,
      title: "Cooking Traditional Ugali & Sukuma Wiki",
      host: "Chef Amina",
      price: 10,
      scheduledDate: "Dec 22, 2025",
      scheduledTime: "2:00 PM EAT",
      registered: 28,
      duration: "1.5 hrs",
      image: "/kenyan-cooking-ugali.jpg",
      rating: 4.8,
      category: "food",
      type: "upcoming",
    },
    {
      id: 103,
      title: "Beach Walk at Dawn - Diani Beach",
      host: "Coastal Adventures",
      price: 5,
      scheduledDate: "Dec 25, 2025",
      scheduledTime: "6:30 AM EAT",
      registered: 67,
      duration: "1 hr",
      image: "/diani-beach-dawn.jpg",
      rating: 4.7,
      category: "nature",
      type: "upcoming",
    },
  ]

  const virtualExperiences = [
    {
      id: 1,
      title: "Live Safari Drive Through Maasai Mara",
      host: "Safari Kenya Tours",
      price: 15,
      isLive: true,
      viewers: 234,
      duration: "2 hrs",
      image: "/maasai-mara-live-safari.jpg",
      rating: 4.9,
      category: "wildlife",
      type: "live",
    },
    {
      id: 2,
      title: "Mount Kenya Sunrise - Recorded",
      host: "Adventure Kenya",
      price: 8,
      isLive: false,
      views: 1520,
      duration: "45 min",
      image: "/mount-kenya-sunrise.jpg",
      rating: 5.0,
      category: "nature",
      type: "video",
    },
    {
      id: 3,
      title: "Live Cooking Class - Kenyan Dishes",
      host: "Chef Amina",
      price: 10,
      isLive: true,
      viewers: 87,
      duration: "1.5 hrs",
      image: "/kenyan-cooking-class.jpg",
      rating: 4.8,
      category: "food",
      type: "live",
    },
    {
      id: 4,
      title: "Traditional Maasai Dance Performance",
      host: "Maasai Cultural Center",
      price: 0,
      isLive: false,
      views: 3420,
      duration: "30 min",
      image: "/maasai-dance.jpg",
      rating: 4.7,
      category: "culture",
      type: "video",
      isFree: true,
    },
    {
      id: 5,
      title: "Live Beach Walk - Diani Beach",
      host: "Coastal Adventures",
      price: 5,
      isLive: true,
      viewers: 156,
      duration: "1 hr",
      image: "/diani-beach-walk.jpg",
      rating: 4.6,
      category: "nature",
      type: "live",
    },
    {
      id: 6,
      title: "Nairobi City Night Tour",
      host: "Urban Explorers",
      price: 12,
      isLive: false,
      views: 890,
      duration: "1 hr",
      image: "/nairobi-night-tour.jpg",
      rating: 4.9,
      category: "culture",
      type: "video",
    },
  ]

  const experiences = experienceType === "physical" ? physicalExperiences : virtualExperiences

  const filteredExperiences = experiences.filter((exp) => {
    const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = category === "all" || exp.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-32 pb-10 px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-3 text-center">Adventures & Experiences</h1>
          <p className="text-gray-600 text-center mb-8">
            Discover authentic Kenyan experiences - in person or virtually
          </p>

          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white rounded-full p-1 shadow-md flex">
              <button
                onClick={() => setExperienceType("physical")}
                className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                  experienceType === "physical" ? "bg-[#ff7e29] text-white" : "text-gray-600 hover:text-[#ff7e29]"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Physical Tours
                </span>
              </button>
              <button
                onClick={() => setExperienceType("virtual")}
                className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                  experienceType === "virtual" ? "bg-[#ff7e29] text-white" : "text-gray-600 hover:text-[#ff7e29]"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Video className="w-4 h-4" />
                  Virtual Tours
                </span>
              </button>
            </div>
          </div>

          {experienceType === "virtual" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto mb-8 bg-gradient-to-r from-[#ff7e29] to-[#ff9548] rounded-2xl p-6 text-white"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-xl mb-1">Become a Host</h3>
                  <p className="text-white/90 text-sm">
                    Share your experiences and earn money streaming live or uploading videos
                  </p>
                </div>
                <div className="flex gap-3">
                  <Link href="/host-dashboard">
                    <Button className="bg-white text-[#ff7e29] hover:bg-gray-100 font-semibold">Host Dashboard</Button>
                  </Link>
                  <Link href="/virtual-subscriptions">
                    <Button variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                      Get Subscription
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder={
                  experienceType === "physical" ? "Search experiences..." : "Search live streams and videos..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <Tabs value={category} onValueChange={setCategory} className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                All
              </TabsTrigger>
              <TabsTrigger value="wildlife" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Wildlife
              </TabsTrigger>
              <TabsTrigger value="nature" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Nature
              </TabsTrigger>
              <TabsTrigger value="culture" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Culture
              </TabsTrigger>
              <TabsTrigger value="food" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Food
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        {experienceType === "virtual" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#ff7e29]" />
                Upcoming Scheduled Streams
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {upcomingStreams.map((stream, i) => (
                <motion.div
                  key={stream.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Card className="overflow-hidden cursor-pointer h-full flex flex-col relative border-2 border-[#ff7e29]/30">
                    <div className="absolute top-3 left-3 z-10 bg-[#ff7e29] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      SCHEDULED
                    </div>
                    <div className="relative">
                      <img
                        src={stream.image || "/placeholder.svg"}
                        alt={stream.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Clock className="w-4 h-4" />
                          {stream.scheduledDate} at {stream.scheduledTime}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className="font-bold text-lg mb-2">{stream.title}</h3>

                      <div className="text-sm text-gray-600 mb-3">
                        <p className="mb-1">by {stream.host}</p>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-[#ff7e29]" />
                            {stream.registered} registered
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                            {stream.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t">
                        <span className="text-[#ff7e29] font-bold text-lg">${stream.price}</span>
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {stream.duration}
                        </span>
                      </div>

                      <Button className="w-full mt-4 bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                        <Bell className="w-4 h-4 mr-2" />
                        Register & Get Notified
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="border-t-2 border-gray-200 pt-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Radio className="w-6 h-6 text-red-500" />
                Live Now & On-Demand
              </h2>
            </div>
          </motion.div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="overflow-hidden cursor-pointer h-full flex flex-col relative">
                {experienceType === "virtual" && "isLive" in exp && exp.isLive && (
                  <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                    <Radio className="w-3 h-3" />
                    LIVE
                  </div>
                )}
                {experienceType === "virtual" && "isFree" in exp && exp.isFree && (
                  <div className="absolute top-3 right-3 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    FREE
                  </div>
                )}
                <div className="relative">
                  <img src={exp.image || "/placeholder.svg"} alt={exp.title} className="w-full h-48 object-cover" />
                  {experienceType === "virtual" && "type" in exp && exp.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                        <Play className="w-8 h-8 text-[#ff7e29] ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg mb-2">{exp.title}</h3>

                  {experienceType === "virtual" && "host" in exp ? (
                    <div className="text-sm text-gray-600 mb-3">
                      <p className="mb-1">by {exp.host}</p>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          {"isLive" in exp && exp.isLive ? (
                            <>
                              <Users className="w-4 h-4 text-[#ff7e29]" />
                              {exp.viewers} watching
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 text-[#ff7e29]" />
                              {"views" in exp && `${exp.views} views`}
                            </>
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                          {exp.rating}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                        {exp.rating}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-auto pt-4 border-t">
                    <span className="text-[#ff7e29] font-bold text-lg">
                      {"isFree" in exp && exp.isFree ? "Free" : `From $${exp.price}`}
                    </span>
                    <span className="text-sm text-gray-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {exp.duration}
                    </span>
                  </div>

                  {experienceType === "virtual" ? (
                    <Link href={`/virtual-experience/${exp.id}`}>
                      <Button className="w-full mt-4 bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                        {"isLive" in exp && exp.isLive ? "Join Live Stream" : "Watch Now"}
                      </Button>
                    </Link>
                  ) : (
                    <Link href={`/adventures/experience-booking/${exp.id}`}>
                      <Button className="w-full mt-4 bg-[#ff7e29] hover:bg-[#ff9548] text-white">Book Now</Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredExperiences.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No experiences found matching your criteria</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
