"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Target, Lightbulb, Heart, TrendingUp } from "lucide-react"
import Image from "next/image"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description:
        "At Venexus, we believe that true wealth creation is not just about making money, it's about doing so with a commitment to excellence in every decision, every strategy, and every client relationship. Our approach to wealth management is built on a foundation of trust, expertise, and a relentless pursuit of superior performance, all while managing risk responsibly.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "People",
      description:
        "Our people are empowered to do things differently and bring fresh, innovative thinking to each undertaking. We foster an environment where diverse perspectives drive better investment decisions and superior client outcomes.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Strategy",
      description:
        "We use quantitative, systematic and fundamental strategies, specialising predominantly in long/short equity. Our multi-strategy approach allows us to adapt to changing market conditions while maintaining disciplined risk management.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Technology",
      description:
        "We forge our own path and continuously invest in technology across all areas of the firm. From advanced analytics to execution systems, technology is integral to our competitive advantage.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Impact",
      description:
        "We value corporate social responsibility through partnerships and volunteering. Our commitment extends beyond financial returns to creating positive impact in the communities we serve.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide">
              ABOUT VENEXUS GLOBAL CAPITAL
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-['Noto_Sans']">
              Built on Legacy.
              <br />
              <span className="text-gray-600">Driven by Innovation.</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Venexus Global Capital represents the convergence of time-tested investment principles with cutting-edge
              analytical capabilities, serving institutional and high-net-worth clients across global markets.
            </p>
          </div>
        </div>
      </section>

      {/* Founding Story */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8 font-['Noto_Sans']">Our Founding</h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">
                  Founded with the vision of creating a premier asset management firm that combines institutional-grade
                  capabilities with entrepreneurial agility, Venexus Global Capital emerged from the recognition that
                  traditional investment approaches needed evolution.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">
                  Based in Hyderabad, India, we leverage our strategic location to access both developed and emerging
                  market opportunities, while maintaining the highest standards of fiduciary responsibility and
                  operational excellence.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">
                  Our founding principles remain unchanged: deliver superior risk-adjusted returns through disciplined
                  research, systematic processes, and unwavering commitment to our clients' success.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Venexus Global Capital Headquarters"
                width={600}
                height={500}
                className="w-full h-80 object-cover rounded-lg shadow-lg filter grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              These fundamental principles guide every decision we make and every relationship we build.
            </p>
          </div>
          <div className="space-y-12">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-12 flex flex-col justify-center">
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 mr-4">
                          {value.icon}
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 font-['Noto_Sans']">{value.title}</h3>
                      </div>
                      <p className="text-lg text-gray-700 leading-relaxed font-['Roboto']">{value.description}</p>
                    </div>
                    <div className="relative min-h-[300px]">
                      <Image
                        src={`/placeholder.svg?height=400&width=600&query=${value.title.toLowerCase()} in finance`}
                        alt={value.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover filter grayscale"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Investment Philosophy</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              Our approach to generating sustainable alpha in today's complex markets.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <Card className="border border-gray-200 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Innovation</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Continuous innovation in research methodologies, analytical frameworks, and investment processes to
                  maintain our competitive edge.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Adaptability</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Flexible strategies that evolve with market conditions while maintaining disciplined risk management
                  and consistent performance.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Risk Control</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Rigorous risk management frameworks that protect capital while allowing for optimal return generation
                  across market cycles.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-16 bg-gray-50 rounded-lg p-12">
            <blockquote className="text-2xl text-gray-800 italic text-center leading-relaxed font-['Roboto'] mb-8">
              "We believe that in a highly efficient, data-driven market, sustainable alpha depends on innovation,
              adaptability, and rigorous risk control. We treat research and strategy innovation as core pillars, not
              luxuries."
            </blockquote>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 font-['Noto_Sans']">Investment Committee</div>
              <div className="text-gray-600 font-['Roboto']">Venexus Global Capital</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
