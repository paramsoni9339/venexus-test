"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/globals/components/ui/button"
import { Input } from "@/globals/components/ui/input"
import { Textarea } from "@/globals/components/ui/textarea"
import { Card, CardContent } from "@/globals/components/ui/card"
import { CheckCircle, Loader2, Upload } from "lucide-react"

interface JobApplicationFormProps {
  jobTitle: string
  jobId: string
}

export default function JobApplicationForm({ jobTitle, jobId }: JobApplicationFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedinUrl: "",
    githubUrl: "",
    coverLetter: "",
    whyJoinUs: "",
  })
  const [resume, setResume] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setIsLoading(false)
    setIsSuccess(true)

    // Reset form after success
    setTimeout(() => {
      setIsSuccess(false)
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        linkedinUrl: "",
        githubUrl: "",
        coverLetter: "",
        whyJoinUs: "",
      })
      setResume(null)
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0])
    }
  }

  if (isSuccess) {
    return (
      <Card className="border border-gray-200 shadow-lg bg-white">
        <CardContent className="p-12 text-center">
          <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-gray-900 mb-4 font-['Noto_Sans']">Application Submitted!</h3>
          <p className="text-lg text-gray-600 mb-4 font-['Roboto']">
            Thank you for your interest in the <strong>{jobTitle}</strong> position.
          </p>
          <p className="text-gray-600 font-['Roboto']">
            Our recruitment team will review your application and get back to you within 5-7 business days.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border border-gray-200 shadow-lg bg-white">
      <CardContent className="p-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">Apply for {jobTitle}</h3>
          <p className="text-gray-600 font-['Roboto']">
            Please fill out all required fields. We'll review your application and get back to you soon.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">Full Name *</label>
              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="border-gray-300 focus:border-gray-900 font-['Roboto']"
                placeholder="Your full name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">Email *</label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="border-gray-300 focus:border-gray-900 font-['Roboto']"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">Phone *</label>
            <Input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border-gray-300 focus:border-gray-900 font-['Roboto']"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          {/* Resume Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">Resume *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                required
                className="hidden"
                id="resume-upload"
              />
              <label htmlFor="resume-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <div className="text-sm text-gray-600 font-['Roboto']">
                  {resume ? (
                    <span className="text-gray-900 font-semibold">{resume.name}</span>
                  ) : (
                    <>
                      Click to upload or drag and drop
                      <br />
                      PDF, DOC, DOCX (max 5MB)
                    </>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* URLs */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">LinkedIn URL</label>
              <Input
                name="linkedinUrl"
                type="url"
                value={formData.linkedinUrl}
                onChange={handleChange}
                className="border-gray-300 focus:border-gray-900 font-['Roboto']"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">GitHub URL</label>
              <Input
                name="githubUrl"
                type="url"
                value={formData.githubUrl}
                onChange={handleChange}
                className="border-gray-300 focus:border-gray-900 font-['Roboto']"
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>

          {/* Cover Letter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">Cover Letter</label>
            <Textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              className="border-gray-300 focus:border-gray-900 font-['Roboto'] min-h-[100px] resize-none"
              placeholder="Tell us about your relevant experience and qualifications..."
            />
          </div>

          {/* Why Join Us */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900 font-['Noto_Sans']">
              Why do you want to join us? *
            </label>
            <Textarea
              name="whyJoinUs"
              value={formData.whyJoinUs}
              onChange={handleChange}
              required
              className="border-gray-300 focus:border-gray-900 font-['Roboto'] min-h-[100px] resize-none"
              placeholder="What attracts you to Venexus Global Capital and this specific role?"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 text-lg font-['Poppins'] transition-all duration-300 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting Application...
              </>
            ) : (
              "Submit Application"
            )}
          </Button>

          <p className="text-xs text-gray-500 text-center font-['Roboto']">
            By submitting this application, you agree to our privacy policy and terms of service.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
