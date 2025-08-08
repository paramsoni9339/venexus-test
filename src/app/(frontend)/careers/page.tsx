"use client"

import { useState } from "react"
import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { Input } from "@/globals/components/ui/input"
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
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Careers", href: "/careers" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-[#000080] text-white px-4 py-2 text-sm font-medium tracking-wide">
              JOIN OUR TEAM
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Build Your Future.
              <br />
              <span className="text-[#000080]">Shape the Industry.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Join a team of exceptional professionals who are passionate about innovation, excellence, and creating
              lasting value for our clients and stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
              />
            </div>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              {jobTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8">
            {filteredJobs.map((job) => (
              <Card
                key={job.id}
                className="border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 dark:border-gray-700"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-['Noto_Sans']">
                        {job.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 font-['Roboto']">{job.department}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 lg:mt-0">
                      <Badge className="bg-[#000080]/10 text-[#000080] dark:bg-[#000080]/20 dark:text-white">
                        {job.location}
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        {job.type}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 font-['Roboto']">{job.description}</p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm font-['Roboto']">{job.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm font-['Roboto']">{job.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="text-sm font-['Roboto']">{job.department}</span>
                    </div>
                  </div>
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 font-['Noto_Sans']">Requirements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 font-['Roboto']">
                      {job.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-['Roboto']">
                      Posted {job.posted}
                    </span>
                    <Link href={`/careers/${job.id}`}>
                      <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300">
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 font-['Noto_Sans']">
            Don't See the Right Fit?
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 font-['Roboto']">
            We're always looking for exceptional talent. Send us your resume and we'll keep you in mind for future
            opportunities.
          </p>
          <Button className="bg-[#000080] hover:bg-[#000060] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300">
            Submit General Application
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
