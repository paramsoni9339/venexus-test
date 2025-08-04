"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 dark:from-gray-800 to-white dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 text-sm font-medium tracking-wide">
              STRATEGIC INSIGHTS
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Market Intelligence.
              <br />
              <span className="text-gray-600 dark:text-gray-400">Strategic Perspective.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Deep market analysis, strategic commentary, and performance insights from our investment professionals.
              Stay informed with our latest thinking on market trends and investment opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="pb-12 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <Card className="border border-gray-200 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-800">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                  <Input
                    placeholder="Search insights..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600 focus:border-gray-900 dark:focus:border-gray-300 font-['Roboto'] bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="text-gray-400 dark:text-gray-500 w-5 h-5" />
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category)}
                        className={
                          selectedCategory === category
                            ? "bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-['Poppins']"
                            : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 bg-white dark:bg-gray-800 font-['Poppins']"
                        }
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Insights */}
      {featuredInsights.length > 0 && (
        <section className="pb-16 px-4 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center mb-8">
              <BarChart3 className="w-6 h-6 text-gray-900 dark:text-white mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-['Noto_Sans']">Featured Analysis</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredInsights.map((insight) => (
                <Card
                  key={insight.id}
                  className="border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg bg-white dark:bg-gray-800 group overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <Image
                        src={insight.image || "/placeholder.svg"}
                        alt={insight.title}
                        width={500}
                        height={300}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold">
                          Featured
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-gray-100 backdrop-blur-sm">
                          {insight.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors font-['Noto_Sans']">
                        {insight.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                        {insight.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            {insight.author}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(insight.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {insight.readTime}
                          </div>
                        </div>
                      </div>
                      <Link href={`/insights/${insight.id}`}>
                        <Button className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold px-6 py-2 font-['Poppins'] transition-all duration-300">
                          Read Insight
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Insights Grid */}
      <section className="pb-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">Latest Insights</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularInsights.map((insight) => (
              <Card
                key={insight.id}
                className="border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg bg-white dark:bg-gray-800 group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <Image
                      src={insight.image || "/placeholder.svg"}
                      alt={insight.title}
                      width={500}
                      height={300}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-gray-100 backdrop-blur-sm text-xs">
                        {insight.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors line-clamp-2 font-['Noto_Sans']">
                      {insight.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3 font-['Roboto']">
                      {insight.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {insight.author}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {insight.readTime}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(insight.date).toLocaleDateString()}
                      </div>
                      <Link href={`/insights/${insight.id}`}>
                        <Button
                          size="sm"
                          className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold px-4 py-2 font-['Poppins'] transition-all duration-300"
                        >
                          Read More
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
