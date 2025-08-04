"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/articles" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide">
              MARKET INSIGHTS
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-['Noto_Sans']">
              Research & Analysis.
              <br />
              <span className="text-gray-600">Market Intelligence.</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Stay informed with our latest research, market analysis, and strategic insights from our investment
              professionals and quantitative research team.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="pb-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300 focus:border-gray-900 font-['Roboto']"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="text-gray-400 w-5 h-5" />
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category)}
                        className={
                          selectedCategory === category
                            ? "bg-gray-900 hover:bg-gray-800 text-white font-['Poppins']"
                            : "border-gray-300 text-gray-700 hover:bg-gray-50 bg-white font-['Poppins']"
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

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="pb-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center mb-8">
              <TrendingUp className="w-6 h-6 text-gray-900 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 font-['Noto_Sans']">Featured Research</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg bg-white group overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <Image
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        width={500}
                        height={300}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-gray-900 text-white font-semibold">Featured</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm">{article.category}</Badge>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors font-['Noto_Sans']">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed font-['Roboto']">{article.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            {article.author}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(article.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {article.readTime}
                          </div>
                        </div>
                      </div>
                      <Link href={`/articles/${article.id}`}>
                        <Button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-2 font-['Poppins'] transition-all duration-300">
                          Read Article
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

      {/* Regular Articles Grid */}
      <section className="pb-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 font-['Noto_Sans']">Latest Insights</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <Card
                key={article.id}
                className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg bg-white group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      width={500}
                      height={300}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm text-xs">{article.category}</Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors line-clamp-2 font-['Noto_Sans']">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3 font-['Roboto']">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(article.date).toLocaleDateString()}
                      </div>
                      <Link href={`/articles/${article.id}`}>
                        <Button
                          size="sm"
                          className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-4 py-2 font-['Poppins'] transition-all duration-300"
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

      {/* Newsletter CTA */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Stay Informed</h2>
          <p className="text-xl text-gray-600 mb-8 font-['Roboto']">
            Subscribe to receive our latest research, market insights, and strategic analysis directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="border-gray-300 focus:border-gray-900 font-['Roboto'] bg-white"
            />
            <Button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-2 font-['Poppins'] transition-all duration-300">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
