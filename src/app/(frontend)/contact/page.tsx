"use client"

import { Badge } from "@/globals/components/ui/badge"
import { Card, CardContent } from "@/globals/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Breadcrumbs from "../components/Breadcrumbs"
import ContactForm from "../components/ContactForm"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["Hyderabad, Telangana", "India, 530045"],
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 82946 89418", "+91 70793 13762"],
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["contact@venexusglobalcapital.in"],
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM"],
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <div className="mt-8 text-center">
            <Badge className="mb-6 bg-gray-900 text-white px-4 py-2 text-sm font-medium tracking-wide dark:bg-white dark:text-gray-900">
              GET IN TOUCH
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight font-['Noto_Sans']">
              Connect With Us.
              <br />
              <span className="text-gray-600 dark:text-gray-400">Start the Conversation.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-['Roboto']">
              Whether you're interested in our investment strategies, exploring partnership opportunities, or have
              questions about our services, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 dark:border-gray-700"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-900 dark:text-white">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 dark:text-gray-400 font-['Roboto']">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 font-['Noto_Sans']">Send Us a Message</h2>
            <p className="text-gray-600 dark:text-gray-400 font-['Roboto']">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
