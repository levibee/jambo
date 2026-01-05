"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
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
          className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-lg w-full"
        >
          <motion.div
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CheckCircle2 className="w-20 h-20 text-[#ff7e29] mx-auto mb-6" />
          </motion.div>

          <h1 className="text-3xl font-bold text-[#ff7e29] mb-3">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-6">Your ride has been successfully booked</p>

          <div className="bg-[#fff8f2] rounded-xl p-6 mb-6">
            <p className="text-gray-700 mb-2">
              <strong>Booking Reference:</strong>
            </p>
            <p className="text-2xl font-bold text-[#ff7e29] mb-4">{bookingRef}</p>
            <p className="text-sm text-gray-600">We've sent your booking details to your email</p>
          </div>

          <Link href="/">
            <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white" size="lg">
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
