"use client"

import { useState } from "react"

import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { Download, FileText, BarChart3, Shield, Calendar, Eye } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function DownloadsPage() {
  const downloads = [
    {
      id: "investment-philosophy-2025",
      title: "Investment Philosophy & Strategy Overview",
      description:
        "Comprehensive overview of our investment approach, systematic strategies, and risk management framework.",
      type: "PDF",
      size: "2.4 MB",
      category: "Strategy",
      date: "2025-01-15",
      icon: <FileText className="w-6 h-6" />,
      featured: true,
    },
    {
      id: "market-outlook-q1-2025",
      title: "Market Outlook Q1 2025",
      description:
        "Quarterly market analysis covering global macro trends, emerging market opportunities, and risk factors.",
      type: "PDF",
      size: "1.8 MB",
      category: "Research",
      date: "2025-01-10",
      icon: <BarChart3 className="w-6 h-6" />,
      featured: true,
    },
    {
      id: "systematic-trading-whitepaper",
      title: "Systematic Trading in Emerging Markets",
      description: "In-depth analysis of quantitative strategies and their application in Indian and Asian markets.",
      type: "PDF",
      size: "3.2 MB",
      category: "Research",
      date: "2024-12-20",
      icon: <FileText className="w-6 h-6" />,
      featured: false,
    },
    {
      id: "risk-management-framework",
      title: "Risk Management Framework",
      description:
        "Detailed documentation of our risk control mechanisms, stress testing, and portfolio protection strategies.",
      type: "PDF",
      size: "2.1 MB",
      category: "Risk",
      date: "2024-12-15",
      icon: <Shield className="w-6 h-6" />,
      featured: false,
    },
    {
      id: "alternative-data-insights",
      title: "Alternative Data in Investment Decisions",
      description:
        "Research paper on leveraging satellite imagery, social sentiment, and economic indicators for alpha generation.",
      type: "PDF",
      size: "2.7 MB",
      category: "Research",
      date: "2024-12-01",
      icon: <BarChart3 className="w-6 h-6" />,
      featured: false,
    },
    {
      id: "regulatory-compliance-guide",
      title: "Regulatory Compliance Guide",
      description: "Comprehensive guide to regulatory requirements for hedge funds and asset managers in India.",
      type: "PDF",
      size: "1.5 MB",
      category: "Compliance",
      date: "2024-11-20",
      icon: <Shield className="w-6 h-6" />,
      featured: false,
    },
  ]

  const categories = ["All", "Strategy", "Research", "Risk", "Compliance"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredDownloads = downloads.filter(
    (download) => selectedCategory === "All" || download.category === selectedCategory,
  )

  const featuredDownloads = filteredDownloads.filter((download) => download.featured)
  const regularDownloads = filteredDownloads.filter((download) => !download.featured)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Strategy":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
      case "Research":
        return "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
      case "Risk":
        return "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
      case "Compliance":
        return "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300"
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300"
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 dark:from-gray-800 to-white dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Downloads", href: "/downloads" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 text-sm font-medium tracking-wide">
              RESEARCH & RESOURCES
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Knowledge Center.
              <br />
              <span className="text-gray-600 dark:text-gray-400">Strategic Resources.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Access our latest research, investment insights, and strategic analysis. Download comprehensive reports,
              whitepapers, and market commentary from our investment professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-12 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-['Poppins']"
                    : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 bg-white dark:bg-gray-900 font-['Poppins']"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Downloads */}
      {featuredDownloads.length > 0 && (
        <section className="pb-16 px-4 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
              Featured Resources
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredDownloads.map((download) => (
                <Card
                  key={download.id}
                  className="border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg bg-white dark:bg-gray-800 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-900 dark:text-gray-100">
                          {download.icon}
                        </div>
                        <div>
                          <Badge className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold mb-2">
                            Featured
                          </Badge>
                          <Badge className={`${getCategoryColor(download.category)} text-xs`}>
                            {download.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                      {download.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                      {download.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
                      <div className="flex items-center space-x-4">
                        <span>{download.type}</span>
                        <span>{download.size}</span>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(download.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <Button className="flex-1 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold font-['Poppins']">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 bg-white dark:bg-gray-800 font-['Poppins']"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Downloads */}
      <section className="pb-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">All Resources</h2>
          <div className="space-y-4">
            {regularDownloads.map((download) => (
              <Card
                key={download.id}
                className="border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-md bg-white dark:bg-gray-800"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-900 dark:text-gray-100">
                        {download.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white font-['Noto_Sans']">
                            {download.title}
                          </h3>
                          <Badge className={`${getCategoryColor(download.category)} text-xs`}>
                            {download.category}
                          </Badge>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-2 font-['Roboto']">{download.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span>{download.type}</span>
                          <span>{download.size}</span>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(download.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 bg-white dark:bg-gray-800 font-['Poppins']"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-['Poppins']"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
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
