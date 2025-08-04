"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Users,
  Target,
  Lightbulb,
  ArrowRight,
  BarChart3,
  Shield,
  Globe,
  Award,
  ChevronRight,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const coreValues = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description:
        "True wealth creation built on trust, expertise, and relentless pursuit of superior performance while managing risk responsibly.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "People",
      description:
        "Our people are empowered to do things differently and bring fresh, innovative thinking to each undertaking.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Strategy",
      description:
        "We use quantitative, systematic and fundamental strategies, specialising predominantly in long/short equity.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Technology",
      description: "We forge our own path and continuously invest in technology across all areas of the firm.",
    },
  ]

  const keyStrategies = [
    {
      title: "Global Macro",
      description: "Trading based on economic and geopolitical trends across multiple asset classes.",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      title: "Long/Short Equity",
      description: "Long undervalued and short overvalued stocks for sustainable alpha generation.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      title: "Quantitative",
      description: "Using machine learning and algorithms to detect market inefficiencies.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "Market Neutral",
      description: "Hedged positions to isolate asset mispricing while minimizing market risk.",
      icon: <Shield className="w-6 h-6" />,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide">
                HEDGE FUND & ASSET MANAGEMENT
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-['Noto_Sans']">
                Strategic Capital.
                <br />
                <span className="text-gray-600">Sustainable Alpha.</span>
              </h1>
              <p className="text-xl text-gray-700 mb-10 leading-relaxed font-['Roboto'] max-w-2xl">
                At Venexus Global Capital, we believe sustainable alpha depends on innovation, adaptability, and
                rigorous risk control in today's highly efficient, data-driven markets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/strategies">
                  <Button
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300 hover:shadow-lg"
                  >
                    Explore Our Strategies
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300 bg-transparent"
                  >
                    Learn About Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Venexus Global Capital Trading Floor"
                  width={800}
                  height={600}
                  className="w-full h-96 object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gray-900/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Our Foundation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              Built on principles that have guided successful investment management for decades, adapted for today's
              dynamic markets.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-900">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-['Roboto']">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Philosophy Section */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8 font-['Noto_Sans']">Investment Philosophy</h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">
                  We believe that in a highly efficient, data-driven market, sustainable alpha depends on innovation,
                  adaptability, and rigorous risk control.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">
                  We treat research and strategy innovation as core pillars, not luxuries. Our systematic approach
                  combines quantitative analysis with fundamental insights to identify opportunities others miss.
                </p>
                <div className="pt-4">
                  <Link href="/about">
                    <Button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 font-semibold font-['Poppins'] transition-all duration-300">
                      Read Our Full Philosophy
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Investment Analysis"
                width={600}
                height={500}
                className="w-full h-80 object-cover rounded-lg shadow-lg filter grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Strategies Preview */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Our Strategic Approach</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              Diversified strategies designed to generate consistent returns across market cycles while managing
              downside risk.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {keyStrategies.map((strategy, index) => (
              <Card
                key={index}
                className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-900 flex-shrink-0">
                      {strategy.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 font-['Noto_Sans']">{strategy.title}</h3>
                      <p className="text-gray-600 leading-relaxed font-['Roboto']">{strategy.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Link href="/strategies">
              <Button
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300"
              >
                View All Strategies
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-['Noto_Sans']">Ready to Partner With Us?</h2>
          <p className="text-xl text-gray-300 mb-10 font-['Roboto']">
            Discover how our strategic approach to capital management can help achieve your investment objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300"
              >
                Get In Touch
              </Button>
            </Link>
            <Link href="/careers">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300 bg-transparent"
              >
                Join Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
