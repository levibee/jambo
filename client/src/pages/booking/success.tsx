"use client"

import { motion } from "framer-motion"
import { Link } from "wouter"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function BookingSuccessPage() {
  const bookingRef = `JBX-${Math.floor(Math.random() * 100000)}`

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-card shadow-xl rounded-2xl p-10 text-center max-w-lg w-full border"
        >
          <motion.div
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
          </motion.div>

          <h1 className="text-3xl font-bold text-primary mb-3">Booking Confirmed!</h1>
          <p className="text-muted-foreground mb-6">Your ride has been successfully booked</p>

          <div className="bg-primary/5 rounded-xl p-6 mb-6 border border-primary/10">
            <p className="text-foreground mb-2">
              <strong>Booking Reference:</strong>
            </p>
            <p className="text-2xl font-bold text-primary mb-4">{bookingRef}</p>
            <p className="text-sm text-muted-foreground">We've sent your booking details to your email</p>
          </div>

          <Link href="/">
            <Button className="w-full h-12 text-lg" size="lg">
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}