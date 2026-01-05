"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Star, Clock, Search, Video, Play, Users, Radio, Calendar, Bell } from "lucide-react"
import { Link } from "wouter"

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
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
      rating: 5.0,
      category: "wildlife",
    },
    {
      id: 2,
      title: "Karura Forest Biking & Picnic",
      location: "Nairobi",
      price: 25,
      duration: "3 hrs",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80",
      rating: 4.8,
      category: "nature",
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
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
      rating: 4.9,
      category: "wildlife",
      type: "live",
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
          <h1 className="text-4xl font-extrabold text-primary mb-3 text-center">Adventures & Experiences</h1>
          <p className="text-muted-foreground text-center mb-8">
            Discover authentic Kenyan experiences - in person or virtually
          </p>

          <div className="max-w-md mx-auto mb-8">
            <div className="bg-card rounded-full p-1 shadow-md flex border">
              <button
                onClick={() => setExperienceType("physical")}
                className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                  experienceType === "physical" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"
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
                  experienceType === "virtual" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Video className="w-4 h-4" />
                  Virtual Tours
                </span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder={
                  experienceType === "physical" ? "Search experiences..." : "Search live streams and videos..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 rounded-xl"
              />
            </div>
          </div>
        </motion.div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExperiences.map((exp) => (
            <Card key={exp.id} className="overflow-hidden border border-border/50 group cursor-pointer hover:shadow-xl transition-all">
              <div className="relative h-48 overflow-hidden">
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 text-primary fill-primary" />
                  {exp.rating}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{exp.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {'location' in exp ? exp.location : "Kenya"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {exp.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-primary">from ${exp.price}</span>
                  <Link href={experienceType === "physical" ? `/booking/experience/${exp.id}` : "/virtual-tours"}>
                    <Button variant="outline" className="rounded-full">
                      {experienceType === "physical" ? "Book Now" : "Watch Now"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}