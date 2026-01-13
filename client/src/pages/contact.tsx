"use client"

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  MessageSquare,
  Building2,
  Globe
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const offices = [
  {
    city: "Nairobi",
    type: "Headquarters",
    address: "Westlands Commercial Centre, 4th Floor, Westlands",
    phone: "+254 700 123 456",
    email: "nairobi@jamboxpress.com",
    hours: "Mon - Fri: 8:00 AM - 6:00 PM"
  },
  {
    city: "Mombasa",
    type: "Coastal Office",
    address: "Nyali Centre, 2nd Floor, Links Road",
    phone: "+254 700 789 012",
    email: "mombasa@jamboxpress.com",
    hours: "Mon - Fri: 8:00 AM - 6:00 PM"
  },
  {
    city: "Kisumu",
    type: "Western Office",
    address: "Mega City Mall, Ground Floor, Oginga Odinga Street",
    phone: "+254 700 345 678",
    email: "kisumu@jamboxpress.com",
    hours: "Mon - Fri: 9:00 AM - 5:00 PM"
  }
];

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "General Inquiry",
          message: formData.message
        })
      });

      const result = await response.json();
      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours"
        });
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast({
        title: "Failed to Send",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="font-heading font-black text-white">GET IN</span>
              <span className="font-heading font-thin italic text-orange-500 ml-4">TOUCH</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Have questions about our services? We're here to help you plan your perfect Kenyan adventure.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8">Fill out the form below and we'll respond within 24 hours</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-gray-600">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="h-12 rounded-xl border-gray-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-bold text-gray-600">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="h-12 rounded-xl border-gray-200"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-bold text-gray-600">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+254 700 000 000"
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-bold text-gray-600">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="How can we help?"
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-bold text-gray-600">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your inquiry..."
                    className="min-h-[150px] rounded-xl border-gray-200"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold rounded-xl text-lg"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" /> Send Message
                    </>
                  )}
                </Button>
              </form>
              
              <div className="mt-8 p-6 bg-green-50 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <FaWhatsapp className="w-6 h-6 text-green-600" />
                  <span className="font-bold text-green-800">Need Immediate Help?</span>
                </div>
                <p className="text-green-700 text-sm mb-4">Chat with us on WhatsApp for quick responses</p>
                <Button 
                  onClick={() => window.open("https://wa.me/254700123456?text=Hello%20Jambo%20Xpress!", "_blank")}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl"
                >
                  <FaWhatsapp className="w-4 h-4 mr-2" /> Chat on WhatsApp
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Offices</h2>
                <p className="text-gray-500 mb-8">Visit us at any of our locations across Kenya</p>
              </div>
              
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <Card key={index} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6 text-[#ff7e29]" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-gray-900 text-lg">{office.city}</h3>
                            <span className="text-xs font-bold text-[#ff7e29] bg-orange-50 px-2 py-1 rounded-full">
                              {office.type}
                            </span>
                          </div>
                          <p className="text-gray-500 text-sm mb-4">{office.address}</p>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <a href={`tel:${office.phone}`} className="text-gray-600 hover:text-[#ff7e29]">
                                {office.phone}
                              </a>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="w-4 h-4 text-gray-400" />
                              <a href={`mailto:${office.email}`} className="text-gray-600 hover:text-[#ff7e29]">
                                {office.email}
                              </a>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-600">{office.hours}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                <CardContent className="p-8">
                  <Globe className="w-12 h-12 mb-4 text-orange-400" />
                  <h3 className="text-2xl font-bold mb-2">24/7 Support</h3>
                  <p className="text-gray-300 mb-6">
                    Our customer support team is available around the clock to assist you with bookings, inquiries, and emergencies.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-orange-400" />
                      <span className="font-bold">+254 700 123 456</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-orange-400" />
                      <span className="font-bold">support@jamboxpress.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
            Find quick answers to common questions about our services
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { q: "How do I book a transfer?", a: "Simply visit our transfers page, enter your pickup and destination, select your vehicle, and complete the booking online." },
              { q: "What payment methods do you accept?", a: "We accept M-Pesa, credit/debit cards, and bank transfers. Payment can be made online or to the driver." },
              { q: "Can I cancel my booking?", a: "Yes, bookings can be cancelled up to 24 hours before the scheduled pickup for a full refund." },
              { q: "Are your drivers licensed?", a: "All our drivers are fully licensed, vetted, and have years of experience in passenger transport." },
              { q: "Do you offer group discounts?", a: "Yes, we offer special rates for groups of 10+ passengers. Contact us for a custom quote." },
              { q: "What areas do you cover?", a: "We cover all major cities in Kenya including Nairobi, Mombasa, Kisumu, Nakuru, and more." }
            ].map((faq, i) => (
              <Card key={i} className="border-none shadow-sm rounded-2xl text-left">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-[#ff7e29] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                      <p className="text-gray-500 text-sm">{faq.a}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
