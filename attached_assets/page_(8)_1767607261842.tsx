"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Star, ThumbsUp, MessageCircle, TrendingUp } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ReviewsPage() {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [category, setCategory] = useState("all")

  const reviews = [
    {
      id: 1,
      user: "Sarah Johnson",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      date: "Dec 15, 2025",
      category: "transfer",
      title: "Excellent Airport Transfer",
      text: "Driver was on time, very professional, and the car was spotless. Would highly recommend!",
      helpful: 24,
      verified: true,
    },
    {
      id: 2,
      user: "Michael Chen",
      avatar: "/placeholder-user.jpg",
      rating: 5,
      date: "Dec 14, 2025",
      category: "experience",
      title: "Amazing Safari Experience",
      text: "The Nairobi National Park safari was incredible. Our guide was knowledgeable and we saw so many animals!",
      helpful: 18,
      verified: true,
    },
    {
      id: 3,
      user: "Emma Williams",
      avatar: "/placeholder-user.jpg",
      rating: 4,
      date: "Dec 12, 2025",
      category: "virtual",
      title: "Great Virtual Cooking Class",
      text: "Loved the interactive cooking class. Chef Amina was fantastic and the recipes were delicious!",
      helpful: 12,
      verified: true,
    },
  ]

  const filteredReviews = category === "all" ? reviews : reviews.filter((r) => r.category === category)

  const handleSubmitReview = () => {
    if (rating > 0 && reviewText.trim()) {
      alert("Thank you for your review!")
      setRating(0)
      setReviewText("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-32 pb-10 px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-3 text-center">Reviews & Ratings</h1>
          <p className="text-gray-600 text-center mb-8">See what our customers are saying</p>

          <div className="max-w-2xl mx-auto mb-12">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Leave a Review</h2>

                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Your Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            star <= (hoverRating || rating) ? "fill-[#ff7e29] text-[#ff7e29]" : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Your Review</label>
                  <Textarea
                    placeholder="Share your experience..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button onClick={handleSubmitReview} className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                  Submit Review
                </Button>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Overall Rating", value: "4.9/5", icon: Star },
            { label: "Total Reviews", value: "1,234", icon: MessageCircle },
            { label: "Verified Bookings", value: "98%", icon: TrendingUp },
            { label: "Recommended", value: "95%", icon: ThumbsUp },
          ].map((stat, i) => (
            <Card key={i}>
              <CardContent className="pt-6 text-center">
                <stat.icon className="w-8 h-8 text-[#ff7e29] mx-auto mb-2" />
                <div className="text-2xl font-bold text-[#ff7e29] mb-1">{stat.value}</div>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs value={category} onValueChange={setCategory} className="mb-8">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 mx-auto">
            <TabsTrigger value="all" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
              All Reviews
            </TabsTrigger>
            <TabsTrigger value="transfer" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
              Transfers
            </TabsTrigger>
            <TabsTrigger value="experience" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
              Experiences
            </TabsTrigger>
            <TabsTrigger value="virtual" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
              Virtual
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          {filteredReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={review.avatar || "/placeholder.svg"}
                      alt={review.user}
                      className="w-12 h-12 rounded-full object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{review.user}</h3>
                          <p className="text-sm text-gray-600">{review.date}</p>
                        </div>
                        {review.verified && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            Verified Booking
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                        ))}
                      </div>

                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-gray-700 mb-4">{review.text}</p>

                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#ff7e29]">
                          <ThumbsUp className="w-4 h-4 mr-2" />
                          Helpful ({review.helpful})
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#ff7e29]">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
