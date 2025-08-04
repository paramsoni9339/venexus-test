"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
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
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Strategies", href: "/strategies" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide">
              INVESTMENT STRATEGIES
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-['Noto_Sans']">
              Diversified Approaches.
              <br />
              <span className="text-gray-600">Consistent Performance.</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Our multi-strategy platform combines systematic and discretionary approaches to generate alpha across
              market cycles while managing downside risk through rigorous portfolio construction.
            </p>
          </div>
        </div>
      </section>

      {/* Strategies Grid */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {strategies.map((strategy, index) => (
              <Card
                key={index}
                className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl bg-white group"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-900 group-hover:bg-gray-900 group-hover:text-white transition-all duration-300">
                      {strategy.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 font-['Noto_Sans']">{strategy.title}</h3>
                      <p className="text-gray-600 leading-relaxed font-['Roboto'] mb-4">{strategy.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2 font-['Noto_Sans'] uppercase tracking-wide">
                        Key Components
                      </h4>
                      <ul className="space-y-1">
                        {strategy.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-gray-600 font-['Roboto']">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1 font-['Noto_Sans'] uppercase tracking-wide">
                        Risk Level
                      </div>
                      <Badge className={`${getRiskColor(strategy.riskLevel)} text-xs font-medium`}>
                        {strategy.riskLevel}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-gray-500 mb-1 font-['Noto_Sans'] uppercase tracking-wide">
                        Time Horizon
                      </div>
                      <div className="text-sm text-gray-700 font-['Roboto']">{strategy.timeHorizon}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy Philosophy */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 font-['Noto_Sans']">Our Strategic Philosophy</h2>
          <div className="bg-white rounded-lg shadow-lg p-12">
            <blockquote className="text-xl text-gray-800 italic leading-relaxed font-['Roboto'] mb-8">
              "Diversification across strategies, not just assets, is the cornerstone of sustainable performance. Each
              strategy serves a specific purpose in our portfolio construction, designed to perform in different market
              environments while maintaining overall risk discipline."
            </blockquote>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">8</div>
                <div className="text-gray-600 font-['Roboto']">Core Strategies</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">24/7</div>
                <div className="text-gray-600 font-['Roboto']">Market Monitoring</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">Global</div>
                <div className="text-gray-600 font-['Roboto']">Market Coverage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
