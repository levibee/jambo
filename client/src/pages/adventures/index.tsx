"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, Search, Video, Play, Users, Radio, Calendar, Bell, Sparkles, ChevronRight, Heart, Compass, Camera, Mountain } from "lucide-react"
import { Link, useLocation } from "wouter"
import { useToast } from "@/hooks/use-toast"

export default function AdventuresPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [experienceType, setExperienceType] = useState("physical")
  const [, setLocation] = useLocation()
  const { toast } = useToast()

  const physicalExperiences = [
    {
      id: 0,
      title: "PREMIUM: Private Helicopter Safari",
      location: "Laikipia",
      price: 450,
      duration: "3 hrs",
      image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80",
      rating: 5.0,
      category: "adventure",
      reviews: 42,
      badge: "Promoted",
      isPromoted: true
    },
    {
      id: 1,
      title: "Nairobi National Park Morning Safari",
      location: "Nairobi",
      price: 60,
      duration: "5 hrs",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
      rating: 5.0,
      category: "wildlife",
      reviews: 124,
      badge: "Popular"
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
      reviews: 89,
      badge: "Eco-Friendly"
    },
    {
      id: 3,
      title: "Maasai Village Cultural Visit",
      location: "Kajiado",
      price: 45,
      duration: "4 hrs",
      image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&q=80",
      rating: 4.9,
      category: "cultural",
      reviews: 156,
      badge: "Authentic"
    },
    {
      id: 4,
      title: "Hell's Gate Rock Climbing",
      location: "Naivasha",
      price: 75,
      duration: "6 hrs",
      image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80",
      rating: 4.7,
      category: "adventure",
      reviews: 67,
      badge: "Adventure"
    },
    {
      id: 5,
      title: "Diani Beach Snorkeling",
      location: "Mombasa",
      price: 85,
      duration: "4 hrs",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80",
      rating: 4.8,
      category: "water",
      reviews: 203,
      badge: "Top Rated"
    },
    {
      id: 6,
      title: "Mount Kenya Day Hike",
      location: "Nanyuki",
      price: 120,
      duration: "8 hrs",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80",
      rating: 4.9,
      category: "hiking",
      reviews: 78,
      badge: "Challenging"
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
    {
      id: 2,
      title: "Virtual Cooking Class: Swahili Cuisine",
      host: "Chef Amina",
      price: 20,
      isLive: false,
      viewers: 0,
      duration: "1.5 hrs",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80",
      rating: 4.8,
      category: "cultural",
      type: "recorded",
    },
    {
      id: 3,
      title: "Live Sunrise at Mount Kilimanjaro",
      host: "Mountain Explorers",
      price: 25,
      isLive: true,
      viewers: 567,
      duration: "1 hr",
      image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&q=80",
      rating: 5.0,
      category: "nature",
      type: "live",
    },
  ]

  const experiences = experienceType === "physical" ? physicalExperiences : virtualExperiences

  const filteredExperiences = experiences.filter((exp) => {
    const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = category === "all" || exp.category === category
    return matchesSearch && matchesCategory
  })

  const handleWhatsAppInquiry = () => {
    window.open("https://wa.me/254700123456?text=Hi! I'm interested in booking an experience with Jambo Xpress.", "_blank")
  }

  const handleWishlist = (title: string) => {
    toast({
      title: "Added to Wishlist",
      description: `${title} has been saved to your wishlist.`,
    })
  }

  const categories = [
    { id: "all", label: "All", icon: Compass },
    { id: "wildlife", label: "Wildlife", icon: Camera },
    { id: "nature", label: "Nature", icon: Mountain },
    { id: "cultural", label: "Cultural", icon: Users },
    { id: "adventure", label: "Adventure", icon: Sparkles },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-600/10 rounded-full blur-2xl" />
        <div className="absolute top-40 left-1/4 w-32 h-32 bg-green-500/10 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-bold mb-6 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" /> Authentic Kenyan Experiences
            </Badge>
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="font-heading font-black text-white">JAMBO</span>
              <span className="font-heading font-thin italic text-orange-500 ml-4">EXPERIENCES</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Discover unforgettable adventures - from wildlife safaris to cultural immersion, in person or virtually
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <Card className="border-none shadow-2xl rounded-[2rem] bg-white/95 backdrop-blur-xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="bg-gray-100 p-1 rounded-2xl flex gap-1 w-full md:w-auto">
                    <button
                      onClick={() => setExperienceType("physical")}
                      className={`flex-1 md:flex-none py-3 px-6 rounded-xl font-bold text-sm transition-all ${
                        experienceType === "physical" 
                          ? "bg-orange-500 text-white shadow-lg" 
                          : "text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Physical Tours
                      </span>
                    </button>
                    <button
                      onClick={() => setExperienceType("virtual")}
                      className={`flex-1 md:flex-none py-3 px-6 rounded-xl font-bold text-sm transition-all ${
                        experienceType === "virtual" 
                          ? "bg-orange-500 text-white shadow-lg" 
                          : "text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <Video className="w-4 h-4" />
                        Virtual Tours
                      </span>
                    </button>
                  </div>
                  
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder={experienceType === "physical" ? "Search experiences..." : "Search live streams..."}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 rounded-xl border-gray-200 font-medium text-gray-900"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 justify-center">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategory(cat.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        category === cat.id
                          ? "bg-orange-500 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <cat.icon className="w-4 h-4" />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center gap-8 mt-12"
          >
            {[
              { value: "50+", label: "Experiences" },
              { value: "4.9★", label: "Avg Rating" },
              { value: "10k+", label: "Happy Guests" },
              { value: "24/7", label: "Support" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black text-white">{stat.value}</p>
                <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-black text-gray-900">
                {experienceType === "physical" ? "Physical Experiences" : "Virtual Experiences"}
              </h2>
              <p className="text-gray-500 font-medium">
                {filteredExperiences.length} experiences available
              </p>
            </div>
            <Button 
              onClick={handleWhatsAppInquiry}
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold"
            >
              <Bell className="w-4 h-4 mr-2" /> WhatsApp Inquiry
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={exp.image} 
                      alt={exp.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {'badge' in exp && (
                      <Badge className="absolute top-4 left-4 bg-orange-500 text-white border-0 font-bold">
                        {exp.badge}
                      </Badge>
                    )}
                    
                    {'isLive' in exp && exp.isLive && (
                      <Badge className="absolute top-4 left-4 bg-red-500 text-white border-0 font-bold animate-pulse">
                        <Radio className="w-3 h-3 mr-1" /> LIVE
                      </Badge>
                    )}
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleWishlist(exp.title); }}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                    </button>
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                        <span className="font-bold text-gray-900 text-sm">{exp.rating}</span>
                        {'reviews' in exp && (
                          <span className="text-gray-500 text-xs">({exp.reviews})</span>
                        )}
                        {'isPromoted' in exp && exp.isPromoted && (
                          <>
                            <span className="w-1 h-1 bg-gray-300 rounded-full mx-1" />
                            <Badge className="bg-blue-600/10 text-blue-600 border-none text-[10px] h-5 px-2 font-black">SPONSORED</Badge>
                          </>
                        )}
                      </div>
                      {'viewers' in exp && exp.viewers > 0 && (
                        <div className="flex items-center gap-2 bg-red-500 px-3 py-1.5 rounded-full">
                          <Users className="w-4 h-4 text-white" />
                          <span className="font-bold text-white text-sm">{exp.viewers} watching</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {exp.title}
                    </h3>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-orange-500" /> 
                        {'location' in exp ? exp.location : 'host' in exp ? exp.host : "Kenya"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-orange-500" /> {exp.duration}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">From</p>
                        <p className="text-2xl font-black text-orange-600">${exp.price}</p>
                      </div>
                      <Link href={experienceType === "physical" ? `/booking/experience/${exp.id}` : "/virtual-tours"}>
                        <Button className="rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-bold">
                          {experienceType === "physical" ? "Book Now" : "Watch Now"}
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Camera, title: "Expert Guides", description: "Local experts with deep knowledge" },
              { icon: Users, title: "Small Groups", description: "Intimate experiences with personalized attention" },
              { icon: Star, title: "Top Rated", description: "4.9★ average from 10,000+ reviews" },
              { icon: Calendar, title: "Flexible Booking", description: "Free cancellation up to 24 hours" }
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

      <Footer />
    </div>
  )
}
