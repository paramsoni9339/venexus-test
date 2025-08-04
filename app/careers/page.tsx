"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Clock, Users, Search, Briefcase } from "lucide-react"
import Link from "next/link"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("All")
  const [selectedType, setSelectedType] = useState("All")

  const locations = ["All", "Hyderabad", "Mumbai", "Bangalore", "Remote"]
  const jobTypes = ["All", "Full-time", "Contract", "Internship"]

  const jobs = [
    {
      id: "quantitative-researcher-001",
      title: "Senior Quantitative Researcher",
      department: "Research",
      location: "Hyderabad",
      type: "Full-time",
      experience: "5-8 years",
      posted: "2 days ago",
      description:
        "Lead quantitative research initiatives to develop systematic trading strategies using machine learning and statistical models.",
      requirements: ["PhD/MS in Mathematics, Physics, or Computer Science", "5+ years in quantitative finance"],
    },
    {
      id: "portfolio-manager-002",
      title: "Portfolio Manager - Long/Short Equity",
      department: "Investment Management",
      location: "Hyderabad",
      type: "Full-time",
      experience: "8-12 years",
      posted: "1 week ago",
      description:
        "Manage long/short equity portfolio with focus on Indian and Asian markets, implementing fundamental and quantitative strategies.",
      requirements: ["CFA or equivalent", "8+ years portfolio management experience"],
    },
    {
      id: "risk-analyst-003",
      title: "Risk Analyst",
      department: "Risk Management",
      location: "Mumbai",
      type: "Full-time",
      experience: "3-5 years",
      posted: "3 days ago",
      description:
        "Monitor and analyze portfolio risk across all strategies, develop risk models and stress testing frameworks.",
      requirements: ["MS in Finance/Economics", "Experience with risk management systems"],
    },
    {
      id: "data-scientist-004",
      title: "Data Scientist - Alternative Data",
      department: "Technology",
      location: "Bangalore",
      type: "Full-time",
      experience: "4-6 years",
      posted: "5 days ago",
      description:
        "Develop models using alternative data sources including satellite imagery, social media, and economic indicators.",
      requirements: ["PhD in Data Science/ML", "Experience with alternative data"],
    },
    {
      id: "operations-analyst-005",
      title: "Operations Analyst",
      department: "Operations",
      location: "Hyderabad",
      type: "Full-time",
      experience: "2-4 years",
      posted: "1 week ago",
      description: "Support daily operations including trade settlement, reconciliation, and regulatory reporting.",
      requirements: ["Bachelor's in Finance/Accounting", "Knowledge of financial markets"],
    },
    {
      id: "intern-quant-006",
      title: "Quantitative Research Intern",
      department: "Research",
      location: "Remote",
      type: "Internship",
      experience: "0-1 years",
      posted: "4 days ago",
      description:
        "Summer internship program for students interested in quantitative finance and systematic trading strategies.",
      requirements: ["Currently pursuing MS/PhD in quantitative field", "Programming skills in Python/R"],
    },
  ]

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation = selectedLocation === "All" || job.location === selectedLocation
    const matchesType = selectedType === "All" || job.type === selectedType
    return matchesSearch && matchesLocation && matchesType
  })

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Careers", href: "/careers" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide">
              JOIN OUR TEAM
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-['Noto_Sans']">
              Shape the Future.
              <br />
              <span className="text-gray-600">Build Your Legacy.</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Join a team of exceptional professionals who are redefining quantitative finance. We offer challenging
              opportunities, competitive compensation, and the chance to work with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Card className="border border-gray-200 shadow-lg bg-white">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search positions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300 focus:border-gray-900 font-['Roboto']"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-gray-400 w-4 h-4" />
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm font-['Roboto'] focus:border-gray-900 focus:outline-none"
                    >
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="text-gray-400 w-4 h-4" />
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm font-['Roboto'] focus:border-gray-900 focus:outline-none"
                    >
                      {jobTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Job Listings */}
      <section className="pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">
              Open Positions ({filteredJobs.length})
            </h2>
            <p className="text-gray-600 font-['Roboto']">
              Discover opportunities to advance your career in quantitative finance
            </p>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <Card
                key={job.id}
                className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">{job.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                            <span className="font-semibold">{job.department}</span>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {job.location}
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {job.type}
                            </div>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {job.experience}
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-gray-100 text-gray-700 text-xs">{job.posted}</Badge>
                      </div>
                      <p className="text-gray-700 mb-4 leading-relaxed font-['Roboto']">{job.description}</p>
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2 font-['Noto_Sans']">
                          Key Requirements:
                        </h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-center text-gray-600 text-sm font-['Roboto']">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="lg:ml-8 lg:flex-shrink-0">
                      <Link href={`/careers/${job.id}`}>
                        <Button className="w-full lg:w-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 font-semibold font-['Poppins'] transition-all duration-300">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Briefcase className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-['Noto_Sans']">No positions found</h3>
              <p className="text-gray-600 font-['Roboto']">
                Try adjusting your search criteria or check back later for new opportunities.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Why Venexus?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Roboto']">
              Join a culture that values innovation, excellence, and professional growth.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Exceptional Team</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Work alongside industry leaders and brilliant minds who are passionate about quantitative finance and
                  innovation.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Growth Opportunities</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Accelerate your career with challenging projects, mentorship programs, and continuous learning
                  opportunities.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Work-Life Balance</h3>
                <p className="text-gray-600 leading-relaxed font-['Roboto']">
                  Enjoy flexible working arrangements, comprehensive benefits, and a culture that values personal
                  well-being.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
