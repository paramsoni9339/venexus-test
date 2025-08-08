"use client"

import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Button } from "@/globals/components/ui/button"
import { MapPin, Clock, Users, Calendar, ArrowLeft, ExternalLink } from "lucide-react"
import Link from "next/link"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Breadcrumbs from "../../components/Breadcrumbs"
import JobApplicationForm from "../../components/JobApplicationForm"

export default function JobDetailPage({ params }: { params: { jobId: string } }) {
  // Mock job data - in real app, this would be fetched based on jobId
  const job = {
    id: "quantitative-researcher-001",
    title: "Senior Quantitative Researcher",
    department: "Research",
    location: "Hyderabad",
    type: "Full-time",
    experience: "5-8 years",
    posted: "2 days ago",
    salary: "₹25-35 LPA",
    description:
      "We are seeking a Senior Quantitative Researcher to lead our systematic trading strategy development. You will work with large datasets, develop predictive models, and implement systematic trading strategies across multiple asset classes.",
    responsibilities: [
      "Develop and implement quantitative trading strategies using statistical and machine learning techniques",
      "Conduct research on market microstructure, alternative data sources, and systematic patterns",
      "Build and maintain predictive models for asset price movements and risk assessment",
      "Collaborate with portfolio managers to translate research insights into actionable strategies",
      "Monitor strategy performance and conduct post-trade analysis",
      "Present research findings to investment committee and senior management",
      "Mentor junior researchers and contribute to team knowledge sharing",
    ],
    qualifications: [
      "PhD or MS in Mathematics, Physics, Computer Science, Statistics, or related quantitative field",
      "5+ years of experience in quantitative finance, preferably in systematic trading or asset management",
      "Strong programming skills in Python, R, or C++ with experience in data analysis libraries",
      "Deep understanding of statistical methods, machine learning, and time series analysis",
      "Experience with financial databases (Bloomberg, Refinitiv, etc.) and market data",
      "Knowledge of portfolio optimization, risk management, and performance attribution",
      "Strong communication skills and ability to present complex concepts clearly",
      "CFA, FRM, or similar professional certification preferred",
    ],
    benefits: [
      "Competitive salary with performance-based bonuses",
      "Comprehensive health insurance for employee and family",
      "Flexible working hours and remote work options",
      "Professional development budget for conferences and training",
      "Stock options and profit-sharing programs",
      "Modern office facilities with state-of-the-art technology",
      "Collaborative and intellectually stimulating work environment",
    ],
    reportingTo: "Head of Quantitative Research",
    teamSize: "8-10 researchers",
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Careers", href: "/careers" },
              { label: job.title, href: `/careers/${job.id}` },
            ]}
          />
          <div className="mt-8">
            <Link href="/careers">
              <Button variant="outline" className="mb-6 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Careers
              </Button>
            </Link>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">{job.title}</h1>
                <div className="flex items-center space-x-6 text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Badge className="bg-gray-900 text-white mr-2">{job.department}</Badge>
                  </div>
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
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Posted {job.posted}
                  </div>
                  <div>Salary: {job.salary}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Details */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">About This Role</h2>
                  <p className="text-gray-700 leading-relaxed font-['Roboto']">{job.description}</p>
                </CardContent>
              </Card>

              {/* Responsibilities */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">Key Responsibilities</h2>
                  <ul className="space-y-3">
                    {job.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 leading-relaxed font-['Roboto']">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Qualifications */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">
                    Qualifications & Requirements
                  </h2>
                  <ul className="space-y-3">
                    {job.qualifications.map((qualification, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 leading-relaxed font-['Roboto']">{qualification}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 font-['Noto_Sans']">What We Offer</h2>
                  <ul className="space-y-3">
                    {job.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 leading-relaxed font-['Roboto']">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 font-['Noto_Sans']">Position Details</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-semibold text-gray-900">Reporting To</div>
                      <div className="text-gray-600">{job.reportingTo}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Team Size</div>
                      <div className="text-gray-600">{job.teamSize}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Location</div>
                      <div className="text-gray-600">{job.location}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Employment Type</div>
                      <div className="text-gray-600">{job.type}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Apply Button */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 font-semibold font-['Poppins'] mb-4">
                    Apply for This Position
                  </Button>
                  <div className="text-center">
                    <Link
                      href="/careers"
                      className="text-sm text-gray-600 hover:text-gray-900 inline-flex items-center font-['Roboto']"
                    >
                      View Other Positions
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Share */}
              <Card className="border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 font-['Noto_Sans']">Share This Position</h3>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      LinkedIn
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      Twitter
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Apply for This Position</h2>
            <p className="text-gray-600 font-['Roboto']">
              Ready to join our team? Submit your application and we'll get back to you within 48 hours.
            </p>
          </div>
          <JobApplicationForm jobTitle={job.title} jobId={job.id} />
        </div>
      </section>

      <Footer />
    </div>
  )
}
