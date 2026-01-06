"use client"

import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Clock, 
  MapPin, 
  Users, 
  Check, 
  X, 
  ChevronRight, 
  Calendar,
  ShieldCheck,
  Star,
  Camera,
  Coffee,
  Car,
  Image as ImageIcon
} from "lucide-react";

import lionImage from "@assets/maasai-mara-lion-king_1767695456768.jpeg";
import maraViewImage from "@assets/Description-of-Masai-Mara-National-ReserveA_1767695456768.jpg";
import zebrasImage from "@assets/content_1767695456768.jpg";
import acaciaImage from "@assets/D_Kenya2-scaled-1_1767695456768.webp";
import nairobiImage from "@assets/Nairobi-National-Park_1767695533178.jpg";

const safariData = {
  "maasai-mara-great-migration": {
    title: "Maasai Mara Great Migration",
    price: 1250,
    duration: "5 Days / 4 Nights",
    parks: "Maasai Mara National Reserve",
    groupSize: "Max 6 People",
    comfort: "Mid-Range / Luxury",
    overview: "Witness nature's greatest spectacle as millions of wildebeest and zebras cross the Mara River. Our expert guides ensure you're at the center of the action while staying in premium wilderness camps.",
    gallery: [
      lionImage,
      maraViewImage,
      zebrasImage,
      acaciaImage
    ],
    itinerary: [
      { day: 1, title: "Arrival in Nairobi & Transfer to Mara", content: "Met by your guide at JKIA. Drive through the Great Rift Valley with stopovers for photography. Afternoon game drive in Maasai Mara." },
      { day: 2, title: "Full Day Game Viewing", content: "Early morning and afternoon game drives. High chances of seeing the 'Big Five'. Picnic lunch by the river." },
      { day: 3, title: "The Migration Watch", content: "A full day dedicated to following the migration herds near the Mara River crossings." },
      { day: 4, title: "Maasai Village & Nature Walk", content: "Cultural visit to an authentic Maasai Manyatta followed by a guided bush walk with armed rangers." },
      { day: 5, title: "Morning Game Drive & Departure", content: "Final sunrise game drive before heading back to Nairobi for your flight." }
    ],
    inclusions: ["All park entrance fees", "Professional English speaking guide", "All game drives in 4x4 Land Cruiser", "All meals and accommodation", "Airport transfers"],
    exclusions: ["International flights", "Visas", "Personal insurance", "Tips & gratuities", "Premium alcoholic drinks"]
  },
  "nairobi-national-park-day-trip": {
    title: "Nairobi National Park Day Trip",
    price: 150,
    duration: "1 Day",
    parks: "Nairobi National Park",
    groupSize: "Max 6 People",
    comfort: "Standard",
    overview: "Experience wildlife against the backdrop of a modern city. Nairobi National Park is the only park in the world within a capital city, home to lions, rhinos, and giraffes.",
    gallery: [
      nairobiImage,
    ],
    itinerary: [
      { day: 1, title: "Morning Game Drive & Giraffe Center", content: "Early morning pick-up for a game drive in Nairobi National Park. Followed by a visit to the Giraffe Center and David Sheldrick Elephant Orphanage." }
    ],
    inclusions: ["Park entrance fees", "Pick-up and drop-off", "Professional guide", "Bottled water"],
    exclusions: ["Lunch", "Tips", "Personal items"]
  }
};

export default function SafariDetails() {
  const { slug } = useParams();
  const safari = safariData[slug as keyof typeof safariData] || safariData["maasai-mara-great-migration"];

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />

      {/* Gallery Header */}
      <section className="pt-28 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px]">
          <div className="md:col-span-2 h-full rounded-3xl overflow-hidden relative">
            <img src={safari.gallery[0]} className="w-full h-full object-cover" alt="Main" />
            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 text-[#ff7e29] h-8 px-4 rounded-full font-bold">⭐ 4.9 Rating</Badge>
            </div>
          </div>
          <div className="hidden md:grid grid-rows-2 gap-4 md:col-span-1 h-full">
            <div className="rounded-2xl overflow-hidden"><img src={safari.gallery[1]} className="w-full h-full object-cover" alt="Gallery 1" /></div>
            <div className="rounded-2xl overflow-hidden"><img src={safari.gallery[2]} className="w-full h-full object-cover" alt="Gallery 2" /></div>
          </div>
          <div className="hidden md:block md:col-span-1 h-full rounded-3xl overflow-hidden relative">
            <img src={safari.gallery[0]} className="w-full h-full object-cover grayscale opacity-40" alt="More" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button variant="ghost" className="text-white font-bold text-lg"><ImageIcon className="mr-2" /> View 12 Photos</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="text-[#ff7e29] border-orange-100">Best Seller</Badge>
                <Badge variant="outline" className="text-blue-600 border-blue-100">Wildlife & Nature</Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">{safari.title}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white rounded-3xl border border-orange-50 shadow-sm">
                <div className="flex flex-col items-center text-center">
                  <Clock className="w-6 h-6 text-[#ff7e29] mb-2" />
                  <p className="text-xs text-gray-400 font-bold uppercase">Duration</p>
                  <p className="text-sm font-bold">{safari.duration}</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Users className="w-6 h-6 text-[#ff7e29] mb-2" />
                  <p className="text-xs text-gray-400 font-bold uppercase">Group Size</p>
                  <p className="text-sm font-bold">{safari.groupSize}</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Star className="w-6 h-6 text-[#ff7e29] mb-2" />
                  <p className="text-xs text-gray-400 font-bold uppercase">Level</p>
                  <p className="text-sm font-bold">{safari.comfort}</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <MapPin className="w-6 h-6 text-[#ff7e29] mb-2" />
                  <p className="text-xs text-gray-400 font-bold uppercase">Start/End</p>
                  <p className="text-sm font-bold">Nairobi</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-4">Safari Overview</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{safari.overview}</p>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-6">Detailed Itinerary</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {safari.itinerary.map((item, i) => (
                  <AccordionItem key={i} value={`day-${item.day}`} className="border-none bg-white rounded-2xl px-6 shadow-sm border border-orange-50">
                    <AccordionTrigger className="hover:no-underline py-4">
                      <div className="flex items-center text-left gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#ff7e29]/10 flex items-center justify-center font-black text-[#ff7e29]">
                          {item.day}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Day {item.day}</p>
                          <p className="font-bold text-lg">{item.title}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pb-6 pl-16">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-green-50/50 rounded-3xl border border-green-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Check className="text-green-600" /> What's Included</h3>
                <ul className="space-y-4">
                  {safari.inclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-red-50/50 rounded-3xl border border-red-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><X className="text-red-600" /> Not Included</h3>
                <ul className="space-y-4">
                  {safari.exclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                      <X className="w-4 h-4 text-red-600 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden border border-orange-50">
                <div className="bg-[#ff7e29] p-8 text-white text-center">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Starting From</p>
                  <p className="text-5xl font-black">${safari.price}</p>
                  <p className="text-xs mt-2 opacity-60">*Price per person sharing</p>
                </div>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-4">
                    <Button className="w-full h-14 rounded-2xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-black text-lg shadow-xl shadow-orange-100 transition-all hover:scale-[1.02]">
                      Reserve Your Spot
                    </Button>
                    <Button variant="outline" className="w-full h-14 rounded-2xl border-orange-100 text-[#ff7e29] font-black text-lg hover:bg-orange-50 transition-all">
                      Request Custom Quote
                    </Button>
                  </div>
                  <div className="pt-6 border-t space-y-4">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <ShieldCheck className="w-5 h-5 text-green-600" />
                      <span>Financial protection guaranteed</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span>Free cancellation up to 30 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 text-center">
                <h4 className="font-bold text-blue-900 mb-2">Need Help Booking?</h4>
                <p className="text-sm text-blue-700 mb-4">Our safari experts are available 24/7 to assist you.</p>
                <Button variant="ghost" className="text-blue-600 font-bold hover:bg-blue-100">
                  Chat via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
