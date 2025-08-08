"use client";

import { useState, useEffect } from "react";
import { Button } from "@/globals/components/ui/button";
import { Card, CardContent } from "@/globals/components/ui/card";
import { Badge } from "@/globals/components/ui/badge";
import {
  TrendingUp,
  Users,
  ArrowRight,
  Building2,
  BarChart3,
  Shield,
  Globe,
  Award,
  ChevronRight,
  DollarSign,
  Play,
  Star,
  CheckCircle,
  Target,
  Zap,
  Cpu,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import StatsCounter from "./components/StatsCounter";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Animate stats counter
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % 4);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const clients = [
    { name: "Goldman Sachs", logo: "/placeholder.svg?height=60&width=120" },
    { name: "JP Morgan", logo: "/placeholder.svg?height=60&width=120" },
    { name: "BlackRock", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Vanguard", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Fidelity", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Morgan Stanley", logo: "/placeholder.svg?height=60&width=120" },
  ];

  const stats = [
    {
      value: 2.5,
      suffix: "B+",
      label: "Assets Under Management",
      icon: <DollarSign className="w-6 h-6" />,
    },
    {
      value: 150,
      suffix: "+",
      label: "High-Net-Worth Clients",
      icon: <Users className="w-6 h-6" />,
    },
    {
      value: 15,
      suffix: "+",
      label: "Years of Excellence",
      icon: <Award className="w-6 h-6" />,
    },
    {
      value: 98,
      suffix: "%",
      label: "Client Satisfaction",
      icon: <Star className="w-6 h-6" />,
    },
  ];

  const keyStrategies = [
    {
      title: "Global Macro",
      description:
        "Trading based on economic and geopolitical trends across multiple asset classes.",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      title: "Long/Short Equity",
      description:
        "Long undervalued and short overvalued stocks for sustainable alpha generation.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      title: "Quantitative",
      description:
        "Using machine learning and algorithms to detect market inefficiencies.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "Market Neutral",
      description:
        "Hedged positions to isolate asset mispricing while minimizing market risk.",
      icon: <Shield className="w-6 h-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-[#0a1931] dark:via-[#1a2332] dark:to-[#232b3e]">
      <Header />

      {/* Premium Hero Section with Pixelated Background */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
        {/* Pixelated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-black/80 dark:from-black/70 dark:to-black/90"></div>
        
        {/* Overlay for better text readability - pointer-events-none to allow mouse interaction */}
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60 pointer-events-none"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating Icons */}
          <div className="absolute top-20 left-20 text-white/20 animate-bounce">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div className="absolute top-40 right-32 text-white/15 animate-bounce delay-1000">
            <Target className="w-6 h-6" />
          </div>
          <div className="absolute bottom-40 left-32 text-white/10 animate-bounce delay-2000">
            <Cpu className="w-7 h-7" />
          </div>
          <div className="absolute bottom-20 right-20 text-white/15 animate-bounce delay-1500">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-7xl mx-auto px-4 pointer-events-none">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Premium Badge */}
            <Badge className="mt-20 mb-8 bg-white/10 text-white border-white/20 backdrop-blur-sm px-6 py-3 text-sm font-semibold">
              <Shield className="w-4 h-4 mr-2" />
              Trusted by Fortune 500 Companies
            </Badge>
            
            {/* Main Headline */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tight leading-none text-white">
              <span className="bg-gradient-to-r from-white via-[#000080] to-white bg-clip-text text-transparent">
                Creating
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#000080] via-white to-[#000080] bg-clip-text text-transparent">
                Wealth
              </span>
              <br />
              <span className="bg-gradient-to-r from-white via-[#000080] to-white bg-clip-text text-transparent">
                with Excellence
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-5xl mx-auto leading-relaxed mb-12 font-light">
              Boutique investment advisory for the next generation of capital.
              <br />
              <span className="text-[#000080] font-semibold">
                Precision. Innovation. Results.
              </span>
            </p>
          </div>

          {/* Animated Stats Preview */}
          <div className="mb-12">
            <div className="inline-flex items-center space-x-8 bg-white/10 backdrop-blur-md rounded-2xl px-8 py-4 border border-white/20">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 transition-all duration-500 ${
                    currentStat === index
                      ? "text-[#000080] scale-110"
                      : "text-white/70 scale-100"
                  }`}
                >
                  <div className="text-[#000080]">{stat.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-sm font-medium text-white/80">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pointer-events-auto">
            <Button
              size="lg"
              className="bg-[#000080] hover:bg-[#000060] text-white font-bold px-10 py-6 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#000080]/25 hover:scale-105 text-lg"
            >
              Explore Our Services
              <ChevronRight className="ml-3 w-6 h-6" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-10 py-6 rounded-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm hover:shadow-2xl hover:shadow-white/25 text-lg font-bold"
            >
              <Play className="mr-3 w-6 h-6" />
              Watch Our Story
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce pointer-events-none">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 px-4 bg-white dark:bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-400">
              Partnering with the world's most prestigious financial
              institutions
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clients.map((client, index) => (
              <div key={index} className="group">
                <div className="bg-black/10 dark:bg-white/5 backdrop-blur-sm border-black/10 border dark:border-white/10 rounded-xl p-6 hover:bg-black/20 dark:hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <Image
                    src={client.logo || "/placeholder.svg"}
                    alt={client.name}
                    width={120}
                    height={60}
                    className="w-full h-12 object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300 filter grayscale group-hover:grayscale-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-[#000080]/20 text-[#000080] border-[#000080]/30">
                About Venexus
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
                Redefining Wealth Management for the
                <span className="text-transparent bg-gradient-to-l from-black to-[#000080] dark:bg-gradient-to-r dark:from-[#000080] dark:to-[#000080] bg-clip-text">
                  {" "}
                  Digital Age
                </span>
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                At Venexus Global Capital, we combine traditional investment
                wisdom with cutting-edge technology to deliver exceptional
                returns for our clients. Our boutique approach ensures
                personalized attention while leveraging institutional-grade
                resources.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">
                    SEC-registered investment advisor
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Fiduciary standard of care
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Award-winning investment strategies
                  </span>
                </div>
              </div>
              <Link href="/about">
                <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#000080]/25">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-black/10 to-black/5 backdrop-blur-xl border border-black/20 dark:border-white/20 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <Card className="bg-white/10 border-[#000080]/30 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <Shield className="w-12 h-12 text-[#000080] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                        Trust & Security
                      </h3>
                      <p className="text-gray-700 dark:text-gray-400 text-sm">
                        Bank-level security with full transparency
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 border-[#000080]/30 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <TrendingUp className="w-12 h-12 text-[#000080] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                        Proven Results
                      </h3>
                      <p className="text-gray-700 dark:text-gray-400 text-sm">
                        Consistent outperformance across market cycles
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 border-[#000080]/30 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <Globe className="w-12 h-12 text-[#000080] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                        Global Reach
                      </h3>
                      <p className="text-gray-700 dark:text-gray-400 text-sm">
                        International markets and opportunities
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 border-[#000080]/30 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <Users className="w-12 h-12 text-[#000080] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                        Personal Touch
                      </h3>
                      <p className="text-gray-700 dark:text-gray-400 text-sm">
                        Dedicated relationship managers
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 backdrop-blur-sm dark:bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
              Our Track Record Speaks
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-400">
              Numbers that reflect our commitment to excellence
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-black/10 to-black/5 dark:from-white/10 dark:to-white/5 border-black/20 dark:border-white/20 backdrop-blur-xl hover:from-black/15 hover:to-black/10 dark:hover:from-white/15 dark:hover:to-white/10 transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-8 text-center">
                  <div className="text-[#000080] mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-black dark:text-white mb-2">
                    <StatsCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-gray-700 dark:text-gray-400 font-medium">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Philosophy Section */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
                Investment Philosophy
              </h2>
              <div className="space-y-6">
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  We believe that in a highly efficient, data-driven market,
                  sustainable alpha depends on innovation, adaptability, and
                  rigorous risk control.
                </p>
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  We treat research and strategy innovation as core pillars, not
                  luxuries. Our systematic approach combines quantitative
                  analysis with fundamental insights to identify opportunities
                  others miss.
                </p>
                <div className="pt-4">
                  <Link href="/about">
                    <Button className="bg-[#000080] hover:bg-[#000060] text-white px-6 py-3 font-semibold font-['Poppins'] transition-all duration-300">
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
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
              Our Strategic Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              Diversified strategies designed to generate consistent returns
              across market cycles while managing downside risk.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {keyStrategies.map((strategy, index) => (
              <Card
                key={index}
                className="border border-gray-200 hover:border-[#000080] transition-all duration-300 hover:shadow-lg bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#000080]/10 rounded-lg flex items-center justify-center text-[#000080] flex-shrink-0">
                      {strategy.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 font-['Noto_Sans']">
                        {strategy.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed font-['Roboto']">
                        {strategy.description}
                      </p>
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
                className="bg-[#000080] hover:bg-[#000060] text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300"
              >
                View All Strategies
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-10 font-['Roboto']">
            Discover how our strategic approach to capital management can help
            achieve your investment objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-[#000080] hover:bg-[#000060] text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300"
              >
                Get In Touch
              </Button>
            </Link>
            <Link href="/careers">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-[#000080] text-[#000080] hover:bg-[#000080] hover:text-white px-8 py-4 text-base font-semibold font-['Poppins'] transition-all duration-300 bg-transparent"
              >
                Join Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-[#000080]/20 text-[#000080] border-[#000080]/30">
                Get In Touch
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black dark:text-white leading-tight">
                Ready to Transform Your Financial Future?
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                Schedule a consultation with our expert advisors and discover
                how we can help you achieve your wealth management goals.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#000080]/20 rounded-xl flex items-center justify-center mr-4">
                    <Building2 className="w-6 h-6 text-[#000080]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">
                      New York Office
                    </h3>
                    <p className="text-gray-700 dark:text-gray-400">
                      350 Fifth Avenue, Suite 7400, New York, NY 10118
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#000080]/20 rounded-xl flex items-center justify-center mr-4">
                    <Globe className="w-6 h-6 text-[#000080]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">
                      Global Presence
                    </h3>
                    <p className="text-gray-700 dark:text-gray-400">
                      Offices in London, Singapore, and Hong Kong
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
