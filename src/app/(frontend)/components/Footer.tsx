"use client";
import { Button } from "@/globals/components/ui/button";
import { Input } from "@/globals/components/ui/input";
import { Linkedin, Twitter, Mail, ArrowUp, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-40"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="text-2xl font-bold text-white mb-4 font-['Noto_Sans']">
                Venexus
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed font-['Roboto']">
                Strategic capital management and quantitative investment
                solutions for institutional and high-net-worth clients.
              </p>
              <div className="text-sm text-gray-500 font-['Roboto']">
                Hyderabad, Telangana, India
              </div>
              <div className="flex space-x-4 mt-6">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <Twitter className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
                >
                  <Mail className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-semibold mb-6 text-white text-lg font-['Noto_Sans']">
                Navigation
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/strategies"
                    className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
                  >
                    Strategies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-6 text-white text-lg font-['Noto_Sans']">
                Strategies
              </h4>
              <ul className="space-y-3 text-gray-400 font-['Roboto']">
                <li>Global Macro</li>
                <li>Long/Short Equity</li>
                <li>Event Driven</li>
                <li>Market Neutral</li>
                <li>Quantitative</li>
                <li>Alternative Data</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-6 text-white text-lg font-['Noto_Sans']">
                Contact
              </h4>
              <div className="space-y-4 mb-6">
                <div className="flex items-center text-gray-400">
                  <Phone className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span className="text-sm">+1 (212) 555-0123</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span className="text-sm">
                    contact@venexusglobalcapital.in
                  </span>
                </div>
                <div className="flex items-start text-gray-400">
                  <MapPin className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-sm">
                    350 Fifth Avenue
                    <br />
                    New York, NY 10118
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-gray-400 mb-4 text-sm">
                  Subscribe to our newsletter
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    placeholder="Your email"
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-blue-400 text-sm"
                  />
                  <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm px-4 py-2">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="w-full flex flex-col lg:flex-row justify-between items-start space-y-4 lg:space-y-0">
              <div className="text-gray-400 text-sm font-['Roboto'] leading-relaxed">
                <p className="mb-4">
                  The material contained in this website is not investment
                  advice and does not constitute an offer to buy or sell any
                  security. Opinions expressed are not factual in nature and are
                  subject to change at any time. Material based on information
                  from third-party sources is believed reliable, but no
                  representation is made that it is accurate or complete, and
                  should not be relied upon for an investment decision. Past
                  performance is not an indication of future performance.
                </p>
                <p>© Copyright Venexus 2025 - All rights reserved.</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm mt-6">
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
              >
                Terms of Use
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
              >
                Regulatory Disclosures
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
              >
                Data Protection Policy
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors font-['Roboto']"
              >
                Risk Disclosure
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
