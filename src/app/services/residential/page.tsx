"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Home, Users, FileText, TrendingUp, Shield } from "lucide-react";

export default function ResidentialService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-28 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/residential.jpg"
            alt="Residential Property Management"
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
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">RESIDENTIAL MANAGEMENT</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Professional Residential Property Management
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Complete management solutions for single-family homes, apartments, and multi-unit residential properties. We handle everything so you can focus on your investment portfolio.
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Comprehensive Residential Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Everything you need to manage residential properties efficiently and profitably</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Tenant Screening & Selection",
                description: "Rigorous background checks, credit verification, and reference validation to secure reliable tenants and minimize risk."
              },
              {
                icon: FileText,
                title: "Lease Management",
                description: "Professional lease preparation, renewal management, and compliance with all fair housing and local regulations."
              },
              {
                icon: TrendingUp,
                title: "Rent Collection",
                description: "Automated rent collection with online payment options, late fee management, and detailed tracking of all payments."
              },
              {
                icon: Home,
                title: "Maintenance Coordination",
                description: "24/7 maintenance request handling with our network of vetted contractors for repairs and preventative maintenance."
              },
              {
                icon: FileText,
                title: "Financial Reporting",
                description: "Detailed monthly statements, annual tax reports, and performance analytics for informed decision-making."
              },
              {
                icon: Shield,
                title: "Legal Compliance",
                description: "Stay compliant with eviction procedures, fair housing laws, and all local and federal regulations."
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

      {/* Benefits */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Why Choose Our Residential Management</h2>
            <div className="space-y-6">
              {[
                "Maximize rental income with optimized pricing and occupancy rates",
                "Reduce vacancy with market-leading tenant retention strategies",
                "Protect your investment with comprehensive property maintenance",
                "Experience peace of mind with 24/7 emergency support",
                "Save time and stress with complete hands-off management",
                "Access detailed reporting and performance analytics anytime",
                "Benefit from our 10+ years of residential management expertise"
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

      {/* Process */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Initial Consultation", desc: "Discuss your property and goals" },
              { step: "2", title: "Tenant Selection", desc: "Screen and place quality tenants" },
              { step: "3", title: "Ongoing Management", desc: "24/7 support and maintenance" },
              { step: "4", title: "Reporting & Analysis", desc: "Monthly updates and insights" }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-[#fd6801] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Optimize Your Residential Properties?</h2>
            <p className="text-xl text-gray-300 mb-10">Contact us today for a free consultation and property evaluation.</p>
            <Link href="/#contact" className="inline-flex items-center bg-[#fd6801] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02]">
              Schedule Consultation <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
