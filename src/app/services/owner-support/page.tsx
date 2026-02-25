"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Users, FileText, BarChart3, Phone, Shield } from "lucide-react";

export default function OwnerSupportService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-20 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/support.jpg"
            alt="Owner Support"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-black/60" />
          <div className="absolute -top-16 right-10 w-72 h-72 rounded-full bg-[#fd6801]/25 blur-3xl opacity-80 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[28rem] h-40 bg-gradient-to-r from-[#fd6801]/35 to-transparent blur-2xl opacity-70 pointer-events-none" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">OWNER SUPPORT</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Dedicated Owner Support Services
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Comprehensive support and coordination with legal, financial, and maintenance professionals. Your dedicated point of contact for all property matters.
            </p>
            <a href="#contact" className="inline-flex items-center bg-[#fd6801] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02]">
              Get Started <ArrowRight size={20} className="ml-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Premium Owner Support Features</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">We reduce your workload by handling coordination and communication with all professionals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Dedicated Account Manager",
                description: "A single point of contact who knows your properties and priorities inside and out."
              },
              {
                icon: Phone,
                title: "24/7 Accessibility",
                description: "Reach your account manager anytime for urgent issues or questions about your properties."
              },
              {
                icon: FileText,
                title: "Comprehensive Documentation",
                description: "Maintain organized records of all leases, maintenance, communications, and financial data."
              },
              {
                icon: BarChart3,
                title: "Monthly Reporting",
                description: "Detailed reports on occupancy, income, expenses, and property performance metrics."
              },
              {
                icon: Phone,
                title: "Proactive Communication",
                description: "Stay informed about upcoming maintenance, lease renewals, and important deadlines."
              },
              {
                icon: Shield,
                title: "Professional Coordination",
                description: "We coordinate with your accountant, attorney, and insurance agent on your behalf."
              }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <feature.icon size={32} className="text-[#fd6801] mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Services Included in Owner Support</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Monthly financial statements and analysis",
                "Annual tax documentation package",
                "Lease management and renewals",
                "Tenant communication coordination",
                "Contractor vendor management",
                "Emergency response coordination",
                "Compliance and legal assistance",
                "Insurance coordination and claims",
                "Capital planning and budgeting",
                "Market analysis and benchmarking",
                "Property improvement planning",
                "Refinance documentation support"
              ].map((service, idx) => (
                <div key={idx} className="flex gap-3 items-start p-4 bg-white rounded-lg border border-gray-200">
                  <Check size={20} className="text-[#fd6801] flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-medium">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Why You Need Dedicated Owner Support</h2>
            <div className="space-y-6">
              {[
                "Reduce stress by delegating property coordination to professionals",
                "Save time with a single point of contact for all property matters",
                "Improve decision-making with detailed analysis and regular reporting",
                "Stay organized with comprehensive documentation and records",
                "Reduce errors with professional coordination across vendors",
                "Maximize returns with strategic planning and optimization",
                "Protect your investment with expert guidance and oversight",
                "Access to our network of trusted legal, financial, and maintenance professionals"
              ].map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <Check size={24} className="text-[#fd6801] flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Communication Channels */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Stay Connected</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Email Updates", desc: "Regular reports and communications to your inbox" },
              { title: "Phone Support", desc: "Direct contact with your dedicated account manager" },
              { title: "Owner Portal", desc: "24/7 access to property documents and reports online" }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-white rounded-xl border-2 border-[#fd6801]/20 text-center hover:border-[#fd6801] transition-colors">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Experience True Peace of Mind</h2>
            <p className="text-xl text-gray-300 mb-10">Let us handle the complexity while you focus on your investment strategy.</p>
            <Link href="/#contact" className="inline-flex items-center bg-[#fd6801] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02]">
              Connect With Us <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
