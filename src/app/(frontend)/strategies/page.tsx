"use client"

import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Globe, TrendingUp, Calendar, Shield, Zap, BarChart3, ArrowLeftRight, Satellite } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function StrategiesPage() {
  const strategies = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Macro",
      description:
        "Trading based on economic and geopolitical trends across equities, currencies, bonds, and commodities.",
      details: [
        "Macroeconomic analysis and forecasting",
        "Geopolitical risk assessment",
        "Cross-asset momentum strategies",
        "Currency and interest rate positioning",
      ],
      riskLevel: "Medium-High",
      timeHorizon: "3-12 months",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Long/Short Equity",
      description: "Long undervalued and short overvalued stocks for alpha generation while managing market exposure.",
      details: [
        "Fundamental equity research",
        "Quantitative stock selection",
        "Sector and regional diversification",
        "Dynamic hedging strategies",
      ],
      riskLevel: "Medium",
      timeHorizon: "6-18 months",
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Event Driven",
      description: "Profiting from corporate events including earnings, mergers, acquisitions, and restructurings.",
      details: [
        "Merger arbitrage opportunities",
        "Earnings momentum strategies",
        "Special situations analysis",
        "Corporate restructuring plays",
      ],
      riskLevel: "Medium",
      timeHorizon: "1-6 months",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Market Neutral",
      description: "Hedged positions to isolate asset mispricing while minimizing overall market risk exposure.",
      details: [
        "Statistical arbitrage models",
        "Pairs trading strategies",
        "Beta-neutral positioning",
        "Factor-based hedging",
      ],
      riskLevel: "Low-Medium",
      timeHorizon: "1-3 months",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Commodities",
      description: "Trading based on supply-demand dynamics, geopolitical factors, and macroeconomic indicators.",
      details: [
        "Supply chain analysis",
        "Weather and seasonal patterns",
        "Geopolitical impact assessment",
        "Contango and backwardation strategies",
      ],
      riskLevel: "High",
      timeHorizon: "1-12 months",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Quantitative",
      description: "Using machine learning and algorithms to detect market inefficiencies and systematic patterns.",
      details: [
        "Machine learning models",
        "Pattern recognition algorithms",
        "High-frequency data analysis",
        "Systematic signal generation",
      ],
      riskLevel: "Medium",
      timeHorizon: "Minutes to months",
    },
    {
      icon: <ArrowLeftRight className="w-8 h-8" />,
      title: "Arbitrage",
      description: "Exploiting pricing inefficiencies between related instruments or across different markets.",
      details: [
        "Cross-market arbitrage",
        "Convertible bond arbitrage",
        "Index arbitrage strategies",
        "Volatility arbitrage",
      ],
      riskLevel: "Low",
      timeHorizon: "Days to weeks",
    },
    {
      icon: <Satellite className="w-8 h-8" />,
      title: "Alternative Data",
      description: "Using satellite imagery, traffic patterns, and social signals for informational edge.",
      details: [
        "Satellite imagery analysis",
        "Social sentiment monitoring",
        "Economic nowcasting",
        "Alternative data integration",
      ],
      riskLevel: "Medium-High",
      timeHorizon: "Weeks to months",
    },
  ]

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "bg-green-100 text-green-800"
      case "Low-Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Medium":
        return "bg-blue-100 text-blue-800"
      case "Medium-High":
        return "bg-orange-100 text-orange-800"
      case "High":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Strategies", href: "/strategies" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-[#000080] text-white px-4 py-2 text-sm font-medium tracking-wide">
              INVESTMENT STRATEGIES
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Systematic Excellence.
              <br />
              <span className="text-[#000080]">Strategic Innovation.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Our diversified investment strategies combine quantitative rigor with fundamental insights to deliver
              consistent returns across market cycles.
            </p>
          </div>
        </div>
      </section>

      {/* Strategies Grid */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {strategies.map((strategy, index) => (
              <Card
                key={index}
                className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[#000080]/10 rounded-full flex items-center justify-center mb-6">
                    {strategy.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                    {strategy.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-['Roboto']">
                    {strategy.description}
                  </p>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 font-['Noto_Sans']">
                        Key Features:
                      </h4>
                      <ul className="space-y-1">
                        {strategy.details.map((detail, idx) => (
                          <li key={idx} className="text-gray-600 dark:text-gray-400 text-sm font-['Roboto']">
                            • {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">Risk Level</div>
                      <div className={`font-semibold ${getRiskColor(strategy.riskLevel)}`}>
                        {strategy.riskLevel}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">Time Horizon</div>
                      <div className="font-semibold text-gray-900 dark:text-white font-['Roboto']">
                        {strategy.timeHorizon}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
            Ready to Explore Our Strategies?
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 font-['Roboto']">
            Connect with our team to learn more about how our investment strategies can help achieve your financial
            objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
            >
              Get Started
            </a>
            <a
              href="/about"
              className="border-2 border-[#000080] text-[#000080] hover:bg-[#000080] hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
