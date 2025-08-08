"use client"

import { useState } from "react"
import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { Input } from "@/globals/components/ui/input"
import { Calendar, Clock, User, Search, Filter, TrendingUp, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const categories = ["All", "Market Analysis", "Investment Strategy", "Quantitative Research", "Risk Management"]

  const articles = [
    {
      id: "systematic-trading-evolution",
      title: "The Evolution of Systematic Trading in Indian Markets",
      excerpt:
        "How quantitative strategies are reshaping investment approaches in emerging markets, with focus on Indian equity markets and regulatory developments.",
      category: "Quantitative Research",
      author: "Research Team",
      date: "2025-01-15",
      readTime: "8 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: "risk-management-frameworks",
      title: "Advanced Risk Management Frameworks for Multi-Strategy Funds",
      excerpt:
        "Comprehensive analysis of risk control mechanisms across different investment strategies, including stress testing and scenario analysis.",
      category: "Risk Management",
      author: "Risk Management Team",
      date: "2025-01-12",
      readTime: "12 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: "alternative-data-insights",
      title: "Leveraging Alternative Data for Investment Alpha",
      excerpt:
        "Exploring how satellite imagery, social sentiment, and economic indicators can provide informational advantages in systematic strategies.",
      category: "Investment Strategy",
      author: "Quantitative Research",
      date: "2025-01-10",
      readTime: "10 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: "market-neutral-strategies",
      title: "Market Neutral Strategies in Volatile Environments",
      excerpt:
        "Analysis of market neutral approaches during high volatility periods, with emphasis on factor exposure and hedging techniques.",
      category: "Investment Strategy",
      author: "Portfolio Management",
      date: "2025-01-08",
      readTime: "9 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: "regulatory-landscape-india",
      title: "Navigating India's Evolving Regulatory Landscape",
      excerpt:
        "Understanding recent regulatory changes affecting hedge funds and asset managers in India, with compliance considerations.",
      category: "Market Analysis",
      author: "Compliance Team",
      date: "2025-01-05",
      readTime: "7 min read",
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
  ]

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredArticles = filteredArticles.filter((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Articles", href: "/articles" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-[#000080] text-white px-4 py-2 text-sm font-medium tracking-wide">
              ARTICLES
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              In-Depth Analysis.
              <br />
              <span className="text-[#000080]">Expert Perspectives.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Explore our latest articles on quantitative research, investment strategy, and market analysis from the Venexus team.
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
                placeholder="Search articles..."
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

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
              Featured Articles
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 dark:border-gray-700"
                >
                  <CardContent className="p-0">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className="bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white">
                          {article.category}
                        </Badge>
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                        {article.title}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            {article.author}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {new Date(article.date).toLocaleDateString()}
                          </div>
                        </div>
                        <Link href={`/articles/${article.id}`}>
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

      {/* Regular Articles */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
            Latest Articles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <Card
                key={article.id}
                className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700"
              >
                <CardContent className="p-0">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white">
                        {article.category}
                      </Badge>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                      {article.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(article.date).toLocaleDateString()}
                        </div>
                      </div>
                      <Link href={`/articles/${article.id}`}>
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
