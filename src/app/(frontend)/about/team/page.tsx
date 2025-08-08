"use client"

import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { Linkedin, Twitter, Mail, Award, GraduationCap, Building } from "lucide-react"
import Image from "next/image"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Breadcrumbs from "../../components/Breadcrumbs"

export default function TeamPage() {
  const teamMembers = [
    {
      name: "Alexander Thompson",
      role: "Managing Partner & CEO",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Alexander brings over 20 years of experience in investment banking and private equity. Former Goldman Sachs MD with expertise in emerging markets and alternative investments.",
      education: "MBA Harvard Business School, CFA",
      experience: "Goldman Sachs, JP Morgan, Blackstone",
      specialties: ["Private Equity", "Emerging Markets", "Strategic Advisory"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "alexander@venexusglobal.com",
      },
    },
    {
      name: "Dr. Priya Sharma",
      role: "Head of Venture Capital",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Former Silicon Valley VC with a track record of identifying unicorn startups. PhD in Computer Science with deep expertise in fintech and AI investments.",
      education: "PhD Computer Science Stanford, MBA Wharton",
      experience: "Sequoia Capital, Andreessen Horowitz, Google Ventures",
      specialties: ["Venture Capital", "Technology Investments", "AI & Fintech"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "priya@venexusglobal.com",
      },
    },
    {
      name: "David Chen",
      role: "Chief Investment Officer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Quantitative finance expert with deep experience in alternative investments and risk management. Former hedge fund manager with consistent alpha generation.",
      education: "PhD Financial Engineering MIT, CFA, FRM",
      experience: "Two Sigma, Renaissance Technologies, Citadel",
      specialties: ["Quantitative Analysis", "Risk Management", "Alternative Investments"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "david@venexusglobal.com",
      },
    },
    {
      name: "Maria Rodriguez",
      role: "Head of Strategic Advisory",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Former McKinsey partner specializing in financial services and M&A. Expert in corporate strategy and business transformation with global experience.",
      education: "MBA INSEAD, MS Finance LSE",
      experience: "McKinsey & Company, Bain Capital, Morgan Stanley",
      specialties: ["M&A Advisory", "Corporate Strategy", "Business Transformation"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "maria@venexusglobal.com",
      },
    },
    {
      name: "James Wilson",
      role: "Head of Wealth Management",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Wealth management veteran with 18 years serving ultra-high-net-worth families. Expert in tax-efficient strategies and multi-generational wealth planning.",
      education: "JD Tax Law NYU, CFP, CIMA",
      experience: "UBS Private Wealth, Credit Suisse, Northern Trust",
      specialties: ["Wealth Planning", "Tax Strategy", "Family Office Services"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "james@venexusglobal.com",
      },
    },
    {
      name: "Sarah Kim",
      role: "Head of ESG Investments",
      image: "/placeholder.svg?height=400&width=400",
      bio: "ESG investment pioneer with expertise in sustainable finance and impact investing. Former World Bank advisor on green finance initiatives.",
      education: "PhD Environmental Economics Oxford, CFA",
      experience: "World Bank, BlackRock Sustainable Investing, Vanguard ESG",
      specialties: ["ESG Investing", "Impact Finance", "Sustainable Strategy"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@venexusglobal.com",
      },
    },
  ]

  const getSpecialtyColor = (index: number) => {
    const colors = ["bg-blue-500/20 text-blue-400", "bg-amber-500/20 text-amber-400", "bg-green-500/20 text-green-400"]
    return colors[index % colors.length]
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Team", href: "/about/team" }]}
          />
          <div className="text-center mt-8">
            <Badge className="mb-6 bg-purple-500/20 text-purple-400 border-purple-400/30 dark:bg-purple-900/30 dark:text-purple-200">Our Leadership Team</Badge>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 text-gray-900 dark:text-white">
              Meet the Experts Behind Your Success
            </h1>
            <p className="text-xl lg:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Our diverse team of seasoned professionals brings together decades of experience from the world's leading financial institutions, combining traditional expertise with innovative thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="bg-card border border-card-foreground/10 dark:border-card-foreground/20 backdrop-blur-xl hover:scale-105 transition-all duration-500 group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      width={400}
                      height={400}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex space-x-3 justify-center">
                          <a
                            href={member.social.linkedin}
                            className="w-10 h-10 bg-background/80 dark:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                          >
                            <Linkedin className="w-5 h-5 text-foreground dark:text-white" />
                          </a>
                          <a
                            href={member.social.twitter}
                            className="w-10 h-10 bg-background/80 dark:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                          >
                            <Twitter className="w-5 h-5 text-foreground dark:text-white" />
                          </a>
                          <a
                            href={`mailto:${member.social.email}`}
                            className="w-10 h-10 bg-background/80 dark:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
                          >
                            <Mail className="w-5 h-5 text-foreground dark:text-white" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                    <Badge className="mb-4 bg-amber-500/20 text-amber-400 border-amber-400/30 dark:bg-amber-900/30 dark:text-amber-200">{member.role}</Badge>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{member.bio}</p>

                    <div className="space-y-4">
                      <div className="flex items-start">
                        <GraduationCap className="w-5 h-5 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Education</h4>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{member.education}</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Building className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Experience</h4>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{member.experience}</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Award className="w-5 h-5 text-purple-400 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">Specialties</h4>
                          <div className="flex flex-wrap gap-2">
                            {member.specialties.map((specialty, idx) => (
                              <Badge key={idx} className={`text-xs ${getSpecialtyColor(idx)}`}>{specialty}</Badge>
                            ))}
                          </div>
                        </div>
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
      <section className="py-20 px-4 bg-secondary dark:bg-black/20 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Ready to Work with Our Expert Team?</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
            Schedule a consultation with our experienced professionals and discover how we can help you achieve your financial goals.
          </p>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25">
            Schedule a Consultation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
