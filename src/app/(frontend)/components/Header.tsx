"use client";

import { useState, useEffect } from "react";
import { Button } from "@/globals/components/ui/button";
import { GradientButton } from "@/globals/components/ui/gradient-button";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { name: "Home", href: "/" },
    {
      name: "About",
      href: "/about",
      subItems: [
        { name: "Our Team", href: "/about/team" },
        { name: "Impact", href: "/impact" },
      ],
    },
    { name: "Strategy", href: "/strategies" },
    { name: "Career", href: "/careers" },
    { name: "Downloads", href: "/downloads" },
    { name: "Contact", href: "/contact" },
    { name: "Articles", href: "/articles" },
    { name: "Insight", href: "/insights" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800"
          : "bg-white/0 dark:bg-gray-900/90 bg-gradient-to-r from-white/0 to-white/95 dark:from-white/0 dark:to-white/0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white font-['Noto_Sans']">
              Venexus
            </div>
            <div className="ml-2 text-sm text-gray-600 dark:text-gray-400 hidden sm:block font-['Roboto']">
              Global Capital
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) =>
              item.subItems ? (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className="flex items-center text-sm font-medium font-['Poppins'] text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    {item.name}
                    <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform" />
                  </Link>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-[#0a1931]/95 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    {item.subItems.map((subItem, i) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className={`block px-4 py-3 text-white hover:text-blue-400 hover:bg-white/10 transition-colors ${
                          i === 0
                            ? "rounded-t-xl"
                            : i === item.subItems.length - 1
                              ? "rounded-b-xl"
                              : ""
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`transition-colors font-medium font-['Poppins'] text-sm ${
                    isActive(item.href)
                      ? "text-gray-900 dark:text-white"
                      : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
            <ThemeToggle />
            <GradientButton className="font-semibold font-['Poppins']">
              Get Started
            </GradientButton>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors p-2"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800">
          <div className="px-4 pt-4 pb-6 space-y-4">
            {navItems.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className={`block transition-colors font-medium py-2 font-['Poppins'] ${
                    isActive(item.href)
                      ? "text-gray-900 dark:text-white font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.subItems &&
                  item.subItems.map((subItem) => (
                    <Link
                      key={subItem.name}
                      href={subItem.href}
                      className="block ml-4 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {subItem.name}
                    </Link>
                  ))}
              </div>
            ))}
            <GradientButton className="w-full font-semibold font-['Poppins'] mt-4">
              Get Started
            </GradientButton>
          </div>
        </div>
      )}
    </nav>
  );
}
