import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Filter, 
  Search,
  Compass,
  Zap,
  Gem,
  Users
} from "lucide-react";
import { Link } from "wouter";

const safaris = [
  {
    id: 1,
    title: "Maasai Mara Great Migration",
    slug: "maasai-mara-great-migration",
    duration: "5 Days / 4 Nights",
    parks: "Maasai Mara National Reserve",
    price: 1250,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800",
    badge: "Popular",
    badgeColor: "bg-blue-500",
    type: "Mid-Range"
  },
  {
    id: 2,
    title: "Amboseli Elephant Trail",
    slug: "amboseli-elephant-trail",
    duration: "3 Days / 2 Nights",
    parks: "Amboseli National Park",
    price: 850,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1523805081730-89d16279598e?auto=format&fit=crop&q=80&w=800",
    badge: "Best Seller",
    badgeColor: "bg-orange-500",
    type: "Budget"
  },
  {
    id: 3,
    title: "Luxury Serengeti & Mara",
    slug: "luxury-serengeti-mara",
    duration: "10 Days / 9 Nights",
    parks: "Serengeti, Maasai Mara",
    price: 4500,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=800",
    badge: "Luxury",
    badgeColor: "bg-purple-600",
    type: "Luxury"
  }
];

export default function SafarisPage() {
  const [priceRange, setPriceRange] = useState([500]);

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Safari Hero"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold mb-6"
          >
            Unforgettable Safaris <br/>Across Eastern Africa
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-white/90"
          >
            Carefully curated wildlife journeys — private, group & luxury safaris.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white h-14 px-10 text-lg font-bold rounded-full">
              View Safaris
            </Button>
            <Button variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/20 h-14 px-10 text-lg font-bold rounded-full hover:bg-white/20">
              Request Custom Safari
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-24 z-40 px-6 -mt-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-6 border border-orange-100 flex flex-wrap items-center gap-6">
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Country</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ff7e29]" />
              <select className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-[#ff7e29]">
                <option>All Countries</option>
                <option>Kenya</option>
                <option>Tanzania</option>
                <option>Uganda</option>
                <option>Rwanda</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Duration</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ff7e29]" />
              <select className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-[#ff7e29]">
                <option>Any Duration</option>
                <option>1-3 Days</option>
                <option>4-6 Days</option>
                <option>7+ Days</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase mb-2 block text-center">Price From: ${priceRange}</label>
            <Slider 
              defaultValue={[500]} 
              max={5000} 
              step={100}
              onValueChange={setPriceRange}
              className="py-4"
            />
          </div>

          <Button className="bg-[#ff7e29] h-12 px-8 rounded-xl font-bold">
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {safaris.map((safari) => (
            <Link key={safari.id} href={`/safaris/${safari.slug}`}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden border-none shadow-lg rounded-3xl bg-white h-full">
                  <div className="relative h-64">
                    <img src={safari.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt={safari.title} />
                    <Badge className={`absolute top-4 right-4 ${safari.badgeColor} text-white border-none py-1 px-3 rounded-full`}>
                      {safari.badge}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#ff7e29] transition-colors">{safari.title}</h3>
                      <div className="flex items-center text-orange-500 font-bold">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        {safari.rating}
                      </div>
                    </div>
                    <div className="space-y-3 mb-6">
                      <p className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-2 text-[#ff7e29]" /> {safari.duration}
                      </p>
                      <p className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2 text-[#ff7e29]" /> {safari.parks}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">From</p>
                        <p className="text-2xl font-black text-[#ff7e29]">${safari.price}</p>
                      </div>
                      <Button variant="ghost" className="rounded-full hover:bg-orange-50 text-[#ff7e29] font-bold">
                        View Details <ChevronRight className="ml-1 w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Design Your Own Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">Design Your Own Safari</h2>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? Let our experts craft a custom itinerary perfectly suited to your dreams and budget.
          </p>
          <div className="bg-[#fffaf5] p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-orange-100 border border-orange-50 text-left">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <Input placeholder="John Doe" className="h-12 rounded-xl border-orange-100 focus:border-[#ff7e29] bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="h-12 rounded-xl border-orange-100 focus:border-[#ff7e29] bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">WhatsApp / Phone</label>
                  <Input placeholder="+254..." className="h-12 rounded-xl border-orange-100 focus:border-[#ff7e29] bg-white" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Preferred Country</label>
                  <select className="w-full h-12 rounded-xl border border-orange-100 px-4 focus:ring-2 focus:ring-[#ff7e29] bg-white outline-none text-gray-500">
                    <option>Select a country</option>
                    <option>Kenya</option>
                    <option>Tanzania</option>
                    <option>Uganda</option>
                    <option>Multi-country</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Adults</label>
                    <Input type="number" defaultValue="2" className="h-12 rounded-xl border-orange-100 focus:border-[#ff7e29] bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Budget ($)</label>
                    <Input placeholder="e.g. 2000" className="h-12 rounded-xl border-orange-100 focus:border-[#ff7e29] bg-white" />
                  </div>
                </div>
                <div className="space-y-2 pt-2">
                  <Button className="w-full h-14 rounded-2xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-black text-lg shadow-xl shadow-orange-200">
                    Send My Safari Request
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
