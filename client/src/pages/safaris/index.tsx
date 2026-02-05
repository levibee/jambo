import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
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
  Users,
  Calendar,
  Camera,
  Heart,
  Check,
  MessageCircle,
  Download,
  Phone,
  User,
  UsersRound,
  ShieldCheck,
  Loader2,
  X
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

import lionImage from "@assets/maasai-mara-lion-king_1767695456768.jpeg";
import nairobiImage from "@assets/Nairobi-National-Park_1767695533178.jpg";

const safaris = [
  {
    id: 1,
    title: "Maasai Mara Great Migration",
    slug: "maasai-mara-great-migration",
    duration: "5 Days / 4 Nights",
    parks: "Maasai Mara National Reserve",
    price: 1250,
    rating: 4.9,
    image: lionImage,
    badge: "Popular",
    badgeColor: "bg-blue-500",
    type: "Mid-Range",
    country: "Kenya",
    tourType: "group" as const
  },
  {
    id: 4,
    title: "Nairobi National Park Day Trip",
    slug: "nairobi-national-park-day-trip",
    duration: "1 Day",
    parks: "Nairobi National Park",
    price: 150,
    rating: 4.7,
    image: nairobiImage,
    badge: "Daily",
    badgeColor: "bg-green-500",
    type: "Budget",
    country: "Kenya",
    tourType: "group" as const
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
    type: "Budget",
    country: "Kenya",
    tourType: "private" as const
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
    type: "Luxury",
    country: "Multi-Country",
    tourType: "private" as const
  }
];

const countries = [
  { name: "Kenya", icon: "🇰🇪", count: 12 },
  { name: "Tanzania", icon: "🇹🇿", count: 8 },
  { name: "Uganda", icon: "🇺🇬", count: 5 },
  { name: "Rwanda", icon: "🇷🇼", count: 4 },
  { name: "Multi-Country", icon: "🌍", count: 3 }
];

export default function SafarisPage() {
  const [priceRange, setPriceRange] = useState([500]);
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [safariType, setSafariType] = useState<"all" | "group" | "private">("all");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [customFullName, setCustomFullName] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [customPhone, setCustomPhone] = useState("");
  const [customTravelMonth, setCustomTravelMonth] = useState("");
  const [customSafariStyle, setCustomSafariStyle] = useState("");

  const customRequestMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/safaris/custom-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Request failed');
      }
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Request Submitted!",
        description: "Our safari designers will contact you within 24 hours.",
      });
      setCustomFullName("");
      setCustomEmail("");
      setCustomPhone("");
      setCustomTravelMonth("");
      setCustomSafariStyle("");
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const handleCustomRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customFullName || !customEmail || !customTravelMonth || !customSafariStyle) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    customRequestMutation.mutate({
      fullName: customFullName,
      email: customEmail,
      phone: customPhone,
      travelMonth: customTravelMonth,
      safariStyle: customSafariStyle,
    });
  };

  const scrollToPackages = () => {
    document.getElementById('safari-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCustomForm = () => {
    document.getElementById('custom-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFindSafaris = () => {
    toast({
      title: "Filters Applied",
      description: `Showing safaris from $${priceRange[0]} in ${selectedCountry === "All" ? "all countries" : selectedCountry}`,
    });
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello! I'm interested in booking a safari with Jambo Xpress. Can you help me plan my trip?");
    window.open(`https://wa.me/254700000000?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale-[0.2] brightness-[0.7]"
            alt="Safari Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Badge className="bg-[#ff7e29] text-white px-8 py-2.5 rounded-full mb-10 font-black tracking-[0.3em] shadow-2xl text-[10px] border-none">THE WILD CALLS</Badge>
            <div className="flex flex-col items-center justify-center mb-12 relative">
              <motion.h1 
                className="text-7xl md:text-9xl lg:text-[12rem] font-heading font-black leading-[0.8] tracking-tighter text-white"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                JAMBO
              </motion.h1>
              <motion.div 
                className="relative z-10 flex flex-col md:flex-row items-center gap-4 md:gap-8 -mt-2 md:-mt-6"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                 <span className="text-5xl md:text-8xl lg:text-9xl font-heading font-thin italic text-[#ff7e29]">
                  SAFARI
                 </span>
              </motion.div>
            </div>
            <p className="text-xl md:text-2xl mb-16 text-white/80 font-medium max-w-3xl mx-auto leading-relaxed">
              Experience the soul of Africa through expertly curated wildlife journeys. From the Great Migration to private conservancies, your adventure begins here.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                onClick={scrollToPackages}
                className="bg-[#ff7e29] hover:bg-orange-600 text-white h-20 px-16 text-xl font-black rounded-[2rem] shadow-2xl shadow-orange-500/40 transition-all hover:scale-105 group"
              >
                Explore Packages <ChevronRight className="ml-2 w-6 h-6 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                onClick={scrollToCustomForm}
                variant="outline" 
                className="bg-white/5 backdrop-blur-xl text-white border-white/20 h-20 px-16 text-xl font-black rounded-[2rem] hover:bg-white/10 transition-all hover:scale-105"
              >
                Custom Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Safari Type Toggle */}
      <section className="py-8 px-6 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setSafariType("all")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${safariType === "all" ? "bg-white text-gray-900 shadow-md" : "text-gray-500 hover:text-gray-700"}`}
            >
              All Safaris
            </button>
            <button 
              onClick={() => setSafariType("group")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${safariType === "group" ? "bg-white text-gray-900 shadow-md" : "text-gray-500 hover:text-gray-700"}`}
            >
              <UsersRound className="w-4 h-4" /> Group
            </button>
            <button 
              onClick={() => setSafariType("private")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${safariType === "private" ? "bg-white text-gray-900 shadow-md" : "text-gray-500 hover:text-gray-700"}`}
            >
              <User className="w-4 h-4" /> Private
            </button>
          </div>
          
          <Button 
            onClick={handleWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl h-12 px-6 shadow-lg shadow-green-200"
          >
            <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Inquiry
          </Button>
        </div>
      </section>

      {/* Country Selector */}
      <section className="py-12 px-6 overflow-x-auto">
        <div className="max-w-6xl mx-auto flex justify-center gap-4">
          <button 
            onClick={() => setSelectedCountry("All")}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${selectedCountry === "All" ? "bg-[#ff7e29] text-white shadow-lg shadow-orange-200" : "bg-white text-gray-600 hover:bg-orange-50"}`}
          >
            <span>🌍</span> All Safaris
          </button>
          {countries.map(c => (
            <button 
              key={c.name}
              onClick={() => setSelectedCountry(c.name)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${selectedCountry === c.name ? "bg-[#ff7e29] text-white shadow-lg shadow-orange-200" : "bg-white text-gray-600 hover:bg-orange-50"}`}
            >
              <span>{c.icon}</span> {c.name}
              <span className={`text-[10px] py-0.5 px-2 rounded-full ${selectedCountry === c.name ? "bg-white/20" : "bg-gray-100"}`}>{c.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-24 z-[100] px-6 md:block hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl p-8 border border-orange-100/50 flex flex-wrap items-center gap-8"
        >
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-black text-gray-400 uppercase mb-3 block tracking-widest">Duration</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff7e29]" />
              <select className="w-full pl-12 pr-4 h-14 bg-[#fffaf5] rounded-2xl border-none focus:ring-2 focus:ring-[#ff7e29] font-bold text-gray-700">
                <option>Any Duration</option>
                <option>1-3 Days (Quick Escapes)</option>
                <option>4-6 Days (Classic Tours)</option>
                <option>7+ Days (Grand Adventures)</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-black text-gray-400 uppercase mb-3 block tracking-widest">Experience Level</label>
            <div className="relative">
              <Gem className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff7e29]" />
              <select className="w-full pl-12 pr-4 h-14 bg-[#fffaf5] rounded-2xl border-none focus:ring-2 focus:ring-[#ff7e29] font-bold text-gray-700">
                <option>All Styles</option>
                <option>Budget Friendly</option>
                <option>Mid-Range Comfort</option>
                <option>Ultra-Luxury</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[200px]">
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Price From</label>
              <span className="text-[#ff7e29] font-black">${priceRange}</span>
            </div>
            <Slider 
              defaultValue={[500]} 
              max={5000} 
              step={100}
              onValueChange={setPriceRange}
              className="py-4"
            />
          </div>

          <Button 
            onClick={handleFindSafaris}
            className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 h-14 px-10 rounded-2xl font-black text-white shadow-xl shadow-orange-200 transition-all hover:scale-105 active:scale-95"
          >
            <Search className="w-5 h-5 mr-2" /> Find Safaris
          </Button>
        </motion.div>
      </div>

      {/* Mobile Filter Button with Sheet */}
      <div className="md:hidden sticky top-24 z-[100] px-6 py-4">
        <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
          <SheetTrigger asChild>
            <Button 
              className="w-full bg-white/80 backdrop-blur-xl border border-orange-100 text-[#ff7e29] font-black h-14 rounded-2xl shadow-lg"
              data-testid="button-mobile-filter"
            >
              <Filter className="w-5 h-5 mr-2" /> Adjust Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-3xl bg-white max-h-[80vh] overflow-y-auto">
            <SheetHeader className="pb-4 border-b">
              <SheetTitle className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <Filter className="w-6 h-6 text-[#ff7e29]" />
                Filter Safaris
              </SheetTitle>
            </SheetHeader>
            <div className="py-6 space-y-6">
              <div>
                <label className="text-xs font-black text-gray-400 uppercase mb-3 block tracking-widest">Duration</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff7e29]" />
                  <select className="w-full pl-12 pr-4 h-14 bg-[#fffaf5] rounded-2xl border-none focus:ring-2 focus:ring-[#ff7e29] font-bold text-gray-700" data-testid="select-duration-mobile">
                    <option>Any Duration</option>
                    <option>1-3 Days (Quick Escapes)</option>
                    <option>4-6 Days (Classic Tours)</option>
                    <option>7+ Days (Grand Adventures)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-gray-400 uppercase mb-3 block tracking-widest">Experience Level</label>
                <div className="relative">
                  <Gem className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff7e29]" />
                  <select className="w-full pl-12 pr-4 h-14 bg-[#fffaf5] rounded-2xl border-none focus:ring-2 focus:ring-[#ff7e29] font-bold text-gray-700" data-testid="select-experience-mobile">
                    <option>All Styles</option>
                    <option>Budget Friendly</option>
                    <option>Mid-Range Comfort</option>
                    <option>Ultra-Luxury</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Price From</label>
                  <span className="text-[#ff7e29] font-black">${priceRange}</span>
                </div>
                <Slider 
                  defaultValue={[500]} 
                  max={5000} 
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="py-4"
                  data-testid="slider-price-mobile"
                />
              </div>

              <div>
                <label className="text-xs font-black text-gray-400 uppercase mb-3 block tracking-widest">Country</label>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setSelectedCountry("All")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all text-sm ${selectedCountry === "All" ? "bg-[#ff7e29] text-white shadow-lg shadow-orange-200" : "bg-[#fffaf5] text-gray-600"}`}
                    data-testid="button-country-all-mobile"
                  >
                    All
                  </button>
                  {countries.map(c => (
                    <button 
                      key={c.name}
                      onClick={() => setSelectedCountry(c.name)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all text-sm ${selectedCountry === c.name ? "bg-[#ff7e29] text-white shadow-lg shadow-orange-200" : "bg-[#fffaf5] text-gray-600"}`}
                      data-testid={`button-country-${c.name.toLowerCase()}-mobile`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                onClick={() => {
                  handleFindSafaris();
                  setMobileFilterOpen(false);
                }}
                className="w-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 h-14 rounded-2xl font-black text-white shadow-xl shadow-orange-200 transition-all"
                data-testid="button-apply-filters-mobile"
              >
                <Search className="w-5 h-5 mr-2" /> Apply Filters
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <section id="safari-packages" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-20">
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">Exclusive <br/>Wildlife Journeys</h2>
            <p className="text-xl text-gray-500 font-bold">Hand-picked safaris featuring the best of East Africa.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="rounded-xl border-orange-100 text-[#ff7e29] font-bold">Sort: Featured</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {safaris
              .filter(s => selectedCountry === "All" || s.country === selectedCountry || s.country === "Multi-Country")
              .filter(s => safariType === "all" || s.tourType === safariType)
              .map((safari) => (
                <Link key={safari.id} href={`/safaris/${safari.slug}`}>
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -8, scale: 1.01 }}
                    className="group cursor-pointer"
                  >
                    <Card className="overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white h-full transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/50">
                      <div className="relative h-64 md:h-72">
                        <img src={safari.image} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" alt={safari.title} />
                        <div className="absolute top-5 left-5 flex flex-col gap-2">
                          <Badge className={`w-fit ${safari.badgeColor} text-white border-none py-1.5 px-4 rounded-full font-black text-[10px] tracking-widest shadow-lg`}>
                            {safari.badge.toUpperCase()}
                          </Badge>
                          <Badge className="w-fit bg-white/90 backdrop-blur-md text-[#ff7e29] border-none py-1.5 px-4 rounded-full font-black text-[10px] tracking-widest shadow-lg uppercase">
                            {safari.type}
                          </Badge>
                        </div>
                        <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#ff7e29] transition-colors shadow-lg">
                          <Heart className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-5 left-5 text-white">
                          <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">Starting From</p>
                          <p className="text-3xl font-black">${safari.price}</p>
                        </div>
                      </div>
                      <CardContent className="p-8">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-2xl font-black text-gray-900 group-hover:text-[#ff7e29] transition-colors leading-tight">{safari.title}</h3>
                        </div>
                        <div className="space-y-4 mb-8">
                          <div className="flex items-center text-gray-500 font-bold">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3"><Clock className="w-4 h-4 text-[#ff7e29]" /></div>
                            <span className="text-sm">{safari.duration}</span>
                          </div>
                          <div className="flex items-center text-gray-500 font-bold">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3"><MapPin className="w-4 h-4 text-[#ff7e29]" /></div>
                            <span className="text-sm line-clamp-1">{safari.parks}</span>
                          </div>
                          <div className="flex items-center text-gray-500 font-bold">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3"><Star className="w-4 h-4 text-orange-500 fill-orange-500" /></div>
                            <span className="text-sm">{safari.rating} / 5.0 Rating</span>
                          </div>
                        </div>
                        <Button className="w-full h-14 rounded-2xl bg-[#fffaf5] hover:bg-[#ff7e29] text-[#ff7e29] hover:text-white border-2 border-orange-50 font-black text-lg transition-all group-hover:border-[#ff7e29]">
                          View Full Itinerary <ChevronRight className="ml-2 w-5 h-5" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-[#ff7e29] border-orange-100 mb-4 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest">The Jambo Edge</Badge>
            <h2 className="text-5xl font-black mb-6">Why Book Your Safari With Us?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "100% Financial Protection", desc: "Your safari is protected by the highest industry standards." },
              { icon: Zap, title: "Expert Local Guides", desc: "Decades of collective experience in tracking & wildlife biology." },
              { icon: Camera, title: "Best Price Guarantee", desc: "Luxury experiences at authentic prices, direct from local hosts." }
            ].map((f, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 rounded-[2rem] bg-[#fffaf5] border border-orange-50 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#ff7e29] transition-colors">
                  <f.icon className="w-10 h-10 text-[#ff7e29] group-hover:text-white" />
                </div>
                <h4 className="text-2xl font-black mb-3">{f.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Your Own Section */}
      <section id="custom-form" className="py-32 bg-[#fffaf5] px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="bg-[#ff7e29] text-white px-4 py-1.5 rounded-full mb-6 font-bold tracking-wider">TAILOR-MADE</Badge>
              <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">Can't Find Your <br/><span className="text-[#ff7e29]">Dream Safari?</span></h2>
              <p className="text-xl text-gray-500 mb-10 font-medium leading-relaxed">
                Every traveler is unique. Let our safari designers build a one-of-a-kind adventure specifically for you, your family, or your group.
              </p>
              <div className="space-y-6">
                {[
                  "Private 4x4 Land Cruisers",
                  "Expert Multi-lingual Guides",
                  "Flexible Itineraries & Dates",
                  "Priority Park Entry & Permits"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center"><Check className="w-4 h-4 text-green-600" /></div>
                    <span className="font-bold text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-orange-100 border border-orange-50">
              <h3 className="text-3xl font-black mb-8">Safari Customization</h3>
              <form className="space-y-6" onSubmit={handleCustomRequest}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name *</label>
                    <Input 
                      placeholder="Enter your name" 
                      value={customFullName}
                      onChange={(e) => setCustomFullName(e.target.value)}
                      className="h-14 rounded-2xl border-orange-50 bg-[#fffaf5] font-bold focus:ring-[#ff7e29]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address *</label>
                    <Input 
                      type="email" 
                      placeholder="email@example.com" 
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      className="h-14 rounded-2xl border-orange-50 bg-[#fffaf5] font-bold focus:ring-[#ff7e29]" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Phone Number (Optional)</label>
                  <Input 
                    type="tel" 
                    placeholder="+254 7XX XXX XXX" 
                    value={customPhone}
                    onChange={(e) => setCustomPhone(e.target.value)}
                    className="h-14 rounded-2xl border-orange-50 bg-[#fffaf5] font-bold focus:ring-[#ff7e29]" 
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Travel Month *</label>
                    <select 
                      value={customTravelMonth}
                      onChange={(e) => setCustomTravelMonth(e.target.value)}
                      className="w-full h-14 rounded-2xl border-orange-50 bg-[#fffaf5] px-4 font-bold outline-none focus:ring-2 focus:ring-[#ff7e29]"
                    >
                      <option value="">Select Month</option>
                      <option value="June - August (Peak)">June - August (Peak)</option>
                      <option value="Sept - Oct (Migration)">Sept - Oct (Migration)</option>
                      <option value="Nov - May (Green Season)">Nov - May (Green Season)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Safari Style *</label>
                    <select 
                      value={customSafariStyle}
                      onChange={(e) => setCustomSafariStyle(e.target.value)}
                      className="w-full h-14 rounded-2xl border-orange-50 bg-[#fffaf5] px-4 font-bold outline-none focus:ring-2 focus:ring-[#ff7e29]"
                    >
                      <option value="">Select Style</option>
                      <option value="Luxury Tented Camps">Luxury Tented Camps</option>
                      <option value="Family Friendly">Family Friendly</option>
                      <option value="Photography Focused">Photography Focused</option>
                      <option value="Solo Adventure">Solo Adventure</option>
                    </select>
                  </div>
                </div>
                <Button 
                  type="submit"
                  disabled={customRequestMutation.isPending}
                  className="w-full h-16 rounded-2xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-black text-xl shadow-2xl shadow-orange-200 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                >
                  {customRequestMutation.isPending ? (
                    <><Loader2 className="w-6 h-6 animate-spin mr-2" /> Submitting...</>
                  ) : (
                    "Start Designing My Safari"
                  )}
                </Button>
                <p className="text-center text-xs text-gray-400 font-medium">Free consultation. No commitment required.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating CTA */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          onClick={handleWhatsApp}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/40 flex items-center justify-center hover:bg-green-600 transition-colors"
        >
          <MessageCircle className="w-8 h-8" />
        </motion.button>
      </div>
    </div>
  );
}
