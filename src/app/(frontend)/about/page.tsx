"use client";

import { Badge } from "@/globals/components/ui/badge";
import { Card, CardContent } from "@/globals/components/ui/card";
import { Button } from "@/globals/components/ui/button";
import {
  Shield,
  Target,
  Globe,
  TrendingUp,
  Users,
  Award,
  Lightbulb,
  Heart,
  Zap,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

export default function AboutPage() {
  const coreValues = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Integrity First",
      description:
        "We operate with unwavering ethical standards, ensuring complete transparency in all our dealings and maintaining the highest fiduciary responsibility to our clients.",
      color: "navy",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation Drive",
      description:
        "We leverage cutting-edge technology and innovative investment strategies to stay ahead of market trends and deliver superior returns for our clients.",
      color: "navy",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Client-Centric",
      description:
        "Every decision we make is guided by our clients' best interests. We build lasting relationships based on trust, performance, and personalized service.",
      color: "navy",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Excellence Pursuit",
      description:
        "We continuously strive for excellence in everything we do, from investment research to client service, setting new standards in wealth management.",
      color: "navy",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Perspective",
      description:
        "Our international outlook and diverse expertise enable us to identify opportunities across global markets and provide comprehensive investment solutions.",
      color: "navy",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Spirit",
      description:
        "We believe in the power of collaboration, both within our team and with our clients, to achieve extraordinary results and mutual success.",
      color: "navy",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      navy: "border-[#000080]/30 text-[#000080] bg-[#000080]/20",
    };
    return colors[color as keyof typeof colors] || colors.navy;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 h-100svh bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-[#000080]/20 text-[#000080] border-[#000080]/30 dark:bg-[#000080]/30 dark:text-white dark:border-[#000080]/50">
            About Venexus Global Capital
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-gray-900 via-[#000080] to-gray-900 dark:from-white dark:via-[#000080] dark:to-white bg-clip-text text-transparent">
            Pioneering the Future of Wealth Management
          </h1>
          <p className="text-xl lg:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Founded on the principles of innovation, integrity, and excellence,
            Venexus Global Capital has been at the forefront of transforming how
            high-net-worth individuals and institutions approach wealth creation
            and preservation.
          </p>
        </div>
      </section>

      {/* Our Core Values Section */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              These fundamental principles guide every decision we make and
              every relationship we build
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 border-white/20 backdrop-blur-xl hover:from-white/15 hover:to-white/10 transition-all duration-300 hover:scale-105 group"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 rounded-2xl ${getColorClasses(
                      value.color
                    )} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <Badge className="mb-6 bg-[#000080]/20 text-[#000080] border-[#000080]/30">
                Our Vision
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                Shaping Tomorrow's Financial Landscape
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We envision a world where sophisticated investment strategies
                are accessible to all qualified investors, where technology
                enhances human expertise, and where sustainable wealth creation
                drives positive global impact.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Target className="w-6 h-6 text-[#000080] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Global Leadership
                    </h3>
                    <p className="text-gray-400">
                      Becoming the world's most trusted boutique investment firm
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="w-6 h-6 text-[#000080] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Innovation Pioneer
                    </h3>
                    <p className="text-gray-400">
                      Leading the integration of AI and traditional investment
                      wisdom
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="w-6 h-6 text-[#000080] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Excellence Standard
                    </h3>
                    <p className="text-gray-400">
                      Setting new benchmarks for client service and investment
                      performance
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#000080]/20 to-[#000080]/10 backdrop-blur-xl border border-[#000080]/30 rounded-3xl p-8 h-full">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Venexus Global Capital Vision"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <blockquote className="text-lg italic text-gray-200 mb-4">
                  "Our vision extends beyond traditional wealth management.
                  We're building the financial infrastructure for the next
                  generation of global prosperity."
                </blockquote>
                <cite className="text-[#000080] font-semibold">
                  — Alexander Thompson, Managing Partner
                </cite>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <Badge className="mb-6 bg-[#000080]/20 text-[#000080] border-[#000080]/30">
                Our Mission
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                Empowering Wealth Creation Through Excellence
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Our mission is to provide exceptional investment advisory
                services that create lasting value for our clients while
                contributing to sustainable economic growth. We achieve this
                through rigorous research, innovative strategies, and unwavering
                commitment to our fiduciary responsibilities.
              </p>
              <div className="bg-gradient-to-r from-[#000080]/20 to-[#000080]/20 backdrop-blur-sm border border-[#000080]/30 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Commitment
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#000080] rounded-full mr-3"></div>
                    Deliver superior risk-adjusted returns across market cycles
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#000080] rounded-full mr-3"></div>
                    Maintain the highest standards of transparency and ethics
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#000080] rounded-full mr-3"></div>
                    Foster long-term partnerships built on trust and performance
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#000080] rounded-full mr-3"></div>
                    Contribute to sustainable and responsible investing
                    practices
                  </li>
                </ul>
              </div>
              <Link href="/about/team">
                <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#000080]/25">
                  Meet Our Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="lg:order-1 relative">
              <div className="bg-gradient-to-br from-[#000080]/20 to-[#000080]/10 backdrop-blur-xl border border-[#000080]/30 rounded-3xl p-8 h-full">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Venexus Global Capital Mission"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">15+</div>
                    <div className="text-sm text-gray-400">
                      Years Experience
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">$2.5B+</div>
                    <div className="text-sm text-gray-400">Assets Managed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">150+</div>
                    <div className="text-sm text-gray-400">
                      Satisfied Clients
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">98%</div>
                    <div className="text-sm text-gray-400">
                      Client Retention
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 font-['Noto_Sans']">
              Investment Philosophy
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-['Roboto']">
              Our approach to generating sustainable alpha in today's complex
              markets.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <Card className="border border-gray-200 shadow-lg bg-white dark:bg-gray-800">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#000080]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-[#000080]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                  Innovation
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-['Roboto']">
                  Continuous innovation in research methodologies, analytical
                  frameworks, and investment processes to maintain our
                  competitive edge.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-lg bg-white dark:bg-gray-800">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#000080]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-[#000080]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                  Adaptability
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-['Roboto']">
                  Flexible strategies that evolve with market conditions while
                  maintaining disciplined risk management and consistent
                  performance.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-lg bg-white dark:bg-gray-800">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#000080]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-[#000080]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">
                  Risk Control
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-['Roboto']">
                  Rigorous risk management frameworks that protect capital while
                  allowing for optimal return generation across market cycles.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-16 bg-gray-50 dark:bg-gray-800 rounded-lg p-12">
            <blockquote className="text-2xl text-gray-800 dark:text-gray-200 italic text-center leading-relaxed font-['Roboto'] mb-8">
              "We believe that in a highly efficient, data-driven market,
              sustainable alpha depends on innovation, adaptability, and
              rigorous risk control. We treat research and strategy innovation
              as core pillars, not luxuries."
            </blockquote>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white font-['Noto_Sans']">
                Investment Committee
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-['Roboto']">
                Venexus Global Capital
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
