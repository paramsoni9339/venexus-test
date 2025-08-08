"use client"

import { useState } from "react"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { ChevronLeft, ChevronRight, TrendingUp, Building2, Target, PieChart, Leaf, Shield } from "lucide-react"

export default function ServiceCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const services = [
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Venture Capital",
      description:
        "Strategic investments in high-growth startups and emerging technologies with exceptional potential for disruption and scale.",
      features: ["Early-stage funding", "Mentorship programs", "Network access", "Exit strategy planning"],
      color: "blue",
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Private Equity",
      description:
        "Comprehensive private equity solutions for established businesses seeking growth capital and operational optimization.",
      features: ["Growth capital", "Management buyouts", "Operational improvement", "Value creation"],
      color: "amber",
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Strategic Advisory",
      description:
        "Expert guidance on mergers, acquisitions, and strategic business transformations to maximize shareholder value.",
      features: ["M&A advisory", "Due diligence", "Valuation services", "Strategic planning"],
      color: "green",
    },
    {
      icon: <PieChart className="w-12 h-12" />,
      title: "Wealth Management",
      description:
        "Tailored wealth management and financial planning services for high-net-worth individuals and families.",
      features: ["Portfolio management", "Tax optimization", "Estate planning", "Risk assessment"],
      color: "purple",
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "ESG Investments",
      description:
        "Sustainable investment strategies that deliver strong returns while creating positive environmental and social impact.",
      features: ["Impact investing", "ESG screening", "Sustainability metrics", "Green finance"],
      color: "emerald",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Risk Management",
      description:
        "Advanced risk assessment and mitigation strategies to protect and preserve capital across market cycles.",
      features: ["Risk analysis", "Hedging strategies", "Portfolio protection", "Stress testing"],
      color: "red",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "border-blue-400/30 text-blue-400 bg-blue-500/20",
      amber: "border-amber-400/30 text-amber-400 bg-amber-500/20",
      green: "border-green-400/30 text-green-400 bg-green-500/20",
      purple: "border-purple-400/30 text-purple-400 bg-purple-500/20",
      emerald: "border-emerald-400/30 text-emerald-400 bg-emerald-500/20",
      red: "border-red-400/30 text-red-400 bg-red-500/20",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(services.length / 3))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(services.length / 3)) % Math.ceil(services.length / 3))
  }

  return (
    <div className="relative">
      {/* Desktop View - 3 cards */}
      <div className="hidden lg:block">
        <div className="grid lg:grid-cols-3 gap-8">
          {services.slice(currentSlide * 3, currentSlide * 3 + 3).map((service, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 border-white/20 backdrop-blur-xl hover:from-white/15 hover:to-white/10 transition-all duration-300 hover:scale-105 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div
                  className={`w-20 h-20 rounded-2xl ${getColorClasses(service.color)} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed flex-grow">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-400">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Mobile/Tablet View - 1 card */}
      <div className="lg:hidden">
        <Card className="bg-gradient-to-br from-white/10 to-white/5 border-white/20 backdrop-blur-xl">
          <CardContent className="p-8">
            <div
              className={`w-20 h-20 rounded-2xl ${getColorClasses(services[currentSlide].color)} flex items-center justify-center mb-6`}
            >
              {services[currentSlide].icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{services[currentSlide].title}</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">{services[currentSlide].description}</p>
            <ul className="space-y-2">
              {services[currentSlide].features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-gray-400">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center mt-8 space-x-4">
        <Button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex space-x-2">
          {Array.from({ length: window.innerWidth >= 1024 ? Math.ceil(services.length / 3) : services.length }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "bg-blue-400" : "bg-white/30"
                }`}
              />
            ),
          )}
        </div>

        <Button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </Button>
      </div>
    </div>
  )
}
