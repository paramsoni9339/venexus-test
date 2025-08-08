"use client"

import { useState } from "react"
import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { Input } from "@/globals/components/ui/input"
import { Calendar, Clock, User, Search, Filter, ArrowRight, BarChart3 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const categories = ["All", "Market Commentary", "Strategy Updates", "Economic Analysis", "Performance Review"]

  const insights = [
    {
      id: "q1-2025-market-outlook",
      title: "Q1 2025 Market Outlook: Navigating Uncertainty",
      excerpt:
        "Our comprehensive analysis of market conditions heading into Q1 2025, covering global macro trends, emerging market opportunities, and strategic positioning.",
      category: "Market Commentary",
      author: "Investment Committee",
      date: "2025-01-15",
      readTime: "12 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: "systematic-strategies-performance",
      title: "Systematic Strategies Performance Review",
      excerpt:
        "Detailed analysis of our quantitative strategies performance across different market conditions, with insights into factor attribution and risk-adjusted returns.",
      category: "Performance Review",
      author: "Quantitative Research",
      date: "2025-01-12",
      readTime: "15 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: "india-regulatory-changes",
      title: "Impact of Recent Regulatory Changes in India",
      excerpt:
        "Analysis of SEBI's latest regulatory updates and their implications for hedge funds, systematic trading, and alternative investment strategies.",
      category: "Economic Analysis",
      author: "Compliance Team",
      date: "2025-01-10",
      readTime: "8 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: "long-short-equity-update",
      title: "Long/Short Equity Strategy Update",
      excerpt:
        "Monthly update on our long/short equity positions, sector allocation, and market neutral strategies in current market environment.",
      category: "Strategy Updates",
      author: "Portfolio Management",
      date: "2025-01-08",
      readTime: "10 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: "alternative-data-evolution",
      title: "The Evolution of Alternative Data in Investment Decisions",
      excerpt:
        "How satellite imagery, social sentiment, and real-time economic indicators are reshaping our investment process and alpha generation.",
      category: "Market Commentary",
      author: "Research Team",
      date: "2025-01-05",
      readTime: "11 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
  ]

  const filteredInsights = insights.filter((insight) => {
    const matchesCategory = selectedCategory === "All" || insight.category === selectedCategory
    const matchesSearch =
      insight.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredInsights = filteredInsights.filter((insight) => insight.featured)
  const regularInsights = filteredInsights.filter((insight) => !insight.featured)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-[#000080] text-white px-4 py-2 text-sm font-medium tracking-wide">
              MARKET INSIGHTS
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Strategic Perspectives.
              <br />
              <span className="text-[#000080]">Market Intelligence.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Stay informed with our latest market analysis, strategy updates, and economic insights from our expert
              research team.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Featured Insights */}
      {featuredInsights.length > 0 && (
        <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
              Featured Insights
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredInsights.map((insight) => (
                <Card
                  key={insight.id}
                  className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 dark:border-gray-700"
                >
                  <CardContent className="p-0">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <Image
                        src={insight.image}
                        alt={insight.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className="bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white">
                          {insight.category}
                        </Badge>
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                          {insight.readTime}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                        {insight.title}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                        {insight.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            {insight.author}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {new Date(insight.date).toLocaleDateString()}
                          </div>
                        </div>
                        <Link href={`/insights/${insight.id}`}>
                          <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300">
                            Read More
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Insights */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
            Latest Insights
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularInsights.map((insight) => (
              <Card
                key={insight.id}
                className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700"
              >
                <CardContent className="p-0">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={insight.image}
                      alt={insight.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white">
                        {insight.category}
                      </Badge>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                        {insight.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                      {insight.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                      {insight.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          {insight.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(insight.date).toLocaleDateString()}
                        </div>
                      </div>
                      <Link href={`/insights/${insight.id}`}>
                        <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300">
                          Read More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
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
  )
}
