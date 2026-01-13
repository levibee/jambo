"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Heart, 
  Shield, 
  Target, 
  Users, 
  Globe, 
  Award, 
  CheckCircle2, 
  MapPin, 
  Car, 
  Sparkles,
  ArrowRight,
  Quote,
  Handshake,
  Leaf
} from "lucide-react"
import { Link } from "wouter"

const values = [
  { icon: Shield, title: "Trust & Safety", description: "Every driver and host is thoroughly vetted with background checks, vehicle inspections, and continuous monitoring." },
  { icon: Heart, title: "Community First", description: "We empower local Kenyan drivers, hosts, and guides to share their passion while earning sustainable income." },
  { icon: Globe, title: "Authentic Experiences", description: "From Maasai villages to Nairobi's hidden gems, we connect travelers with genuine Kenyan culture." },
  { icon: Leaf, title: "Sustainable Tourism", description: "We partner with conservation efforts and promote responsible travel that benefits local communities." }
]

const stats = [
  { value: "50,000+", label: "Happy Travelers" },
  { value: "2,500+", label: "Verified Drivers" },
  { value: "500+", label: "Local Experiences" },
  { value: "4.9★", label: "Average Rating" }
]

const team = [
  { name: "David Kamau", role: "Founder & CEO", image: "", bio: "Former safari guide with 15 years exploring Kenya's wilderness." },
  { name: "Grace Wanjiku", role: "Head of Operations", image: "", bio: "Logistics expert ensuring seamless travel experiences." },
  { name: "Peter Ochieng", role: "Driver Relations", image: "", bio: "Championing driver welfare and professional development." },
  { name: "Amina Hassan", role: "Experience Curator", image: "", bio: "Discovering hidden gems across East Africa." }
]

const partners = [
  "Kenya Tourism Board",
  "Kenya Wildlife Service",
  "Nairobi National Park",
  "Maasai Mara Conservancy",
  "SafariBookings.com",
  "TripAdvisor"
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-bold mb-6 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" /> Our Story
            </Badge>
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="font-heading font-black text-white">ABOUT</span>
              <span className="font-heading font-thin italic text-orange-500 ml-4">JAMBO</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-medium leading-relaxed">
              Born from a love of Kenya's wild beauty and vibrant culture, Jambo Xpress connects travelers 
              with authentic experiences while empowering local communities across East Africa.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-orange-100 text-orange-600 border-none font-bold mb-4 px-3 py-1">
                <Target className="w-3 h-3 mr-2" /> Our Mission
              </Badge>
              <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                Making Kenya's Magic Accessible to Everyone
              </h2>
              <p className="text-gray-600 font-medium leading-relaxed mb-6">
                We believe every traveler deserves safe, reliable, and authentic experiences in Kenya. 
                Whether it's your first airport pickup in Nairobi or your tenth safari in the Mara, 
                we're here to make every journey memorable.
              </p>
              <p className="text-gray-600 font-medium leading-relaxed">
                At the same time, we're committed to creating sustainable income opportunities for 
                local drivers, guides, and hosts who are the heart and soul of Kenya's hospitality.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-none shadow-xl rounded-[2rem] bg-gradient-to-br from-orange-500 to-orange-600 overflow-hidden">
                <CardContent className="p-10 text-white">
                  <Quote className="w-12 h-12 mb-6 opacity-50" />
                  <p className="text-2xl font-bold leading-relaxed mb-8 italic">
                    "Jambo means 'Hello' in Swahili. It's more than a greeting—it's an invitation 
                    to experience Kenya's warmth, hospitality, and wonder."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-black">
                      DK
                    </div>
                    <div>
                      <p className="font-black">David Kamau</p>
                      <p className="text-orange-200 font-medium text-sm">Founder & CEO</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 border-none font-bold mb-4 px-3 py-1">
              <Heart className="w-3 h-3 mr-2" /> Our Values
            </Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4">What We Stand For</h2>
            <p className="text-gray-500 font-medium max-w-xl mx-auto">
              Every decision we make is guided by these core principles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-none shadow-sm rounded-3xl bg-white h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center mb-6">
                      <value.icon className="w-7 h-7 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-black text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-black text-orange-500 mb-2">{stat.value}</p>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 border-none font-bold mb-4 px-3 py-1">
              <Shield className="w-3 h-3 mr-2" /> How It Works
            </Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4">Your Journey with Jambo</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Book Your Ride or Experience", description: "Choose from verified drivers, safari packages, or unique local experiences. Pay securely online." },
              { step: "02", title: "Meet Your Host or Driver", description: "Get matched with a vetted local professional who knows Kenya like the back of their hand." },
              { step: "03", title: "Enjoy & Share", description: "Experience the best of Kenya safely. Rate your journey to help the community grow." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <Card className="border-none shadow-sm rounded-3xl bg-gray-50 overflow-hidden">
                  <CardContent className="p-8">
                    <span className="text-7xl font-black text-orange-100">{item.step}</span>
                    <h3 className="text-xl font-black text-gray-900 mt-4 mb-3">{item.title}</h3>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center z-10">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 border-none font-bold mb-4 px-3 py-1">
              <Users className="w-3 h-3 mr-2" /> Our Team
            </Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4">Meet the People Behind Jambo</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-black text-orange-600">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-black text-gray-900">{member.name}</h3>
                    <p className="text-orange-600 font-bold text-sm mb-3">{member.role}</p>
                    <p className="text-gray-500 text-sm font-medium">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-orange-100 text-orange-600 border-none font-bold mb-4 px-3 py-1">
              <Handshake className="w-3 h-3 mr-2" /> Partners
            </Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4">Trusted By</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-4 bg-gray-50 rounded-2xl"
              >
                <span className="font-bold text-gray-400">{partner}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-white mb-6">
              Ready to Experience Kenya?
            </h2>
            <p className="text-xl text-orange-100 font-medium mb-8 max-w-2xl mx-auto">
              Join thousands of travelers who trust Jambo Xpress for their Kenyan adventures
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/transfers">
                <Button className="h-14 px-8 rounded-xl bg-white text-orange-600 font-black hover:bg-gray-100">
                  <Car className="w-5 h-5 mr-2" /> Book a Transfer
                </Button>
              </Link>
              <Link href="/safaris">
                <Button variant="outline" className="h-14 px-8 rounded-xl border-white text-white font-black hover:bg-white/10">
                  <MapPin className="w-5 h-5 mr-2" /> Explore Safaris
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
