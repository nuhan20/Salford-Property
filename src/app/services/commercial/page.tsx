"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Building2, BarChart3, Zap, Users, FileText, Lock } from "lucide-react";

export default function CommercialService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-28 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/commercial.jpg"
            alt="Commercial Property Management"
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
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">COMMERCIAL MANAGEMENT</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Expert Commercial Property Management
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Strategic management of office buildings, retail spaces, and industrial properties. We maximize occupancy, tenant satisfaction, and property values.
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Premium Commercial Solutions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Designed for landlords and property owners who demand professional, results-driven management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: "Tenant Acquisition",
                description: "Strategic marketing and negotiation to attract and retain quality commercial tenants at optimal rates."
              },
              {
                icon: BarChart3,
                title: "Revenue Optimization",
                description: "Market analysis and dynamic pricing strategies to maximize rental income and occupancy rates."
              },
              {
                icon: Zap,
                title: "Maintenance Management",
                description: "Comprehensive preventative maintenance programs that reduce downtime and extend property lifespan."
              },
              {
                icon: FileText,
                title: "Financial Administration",
                description: "Complete accounting, expense tracking, tax preparation, and detailed financial reporting."
              },
              {
                icon: Users,
                title: "Tenant Relations",
                description: "Professional communication and conflict resolution to maintain positive long-term tenant relationships."
              },
              {
                icon: Lock,
                title: "Compliance & Legal",
                description: "Navigate complex commercial lease agreements and ensure compliance with all regulations."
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
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Commercial Property Owner Benefits</h2>
            <div className="space-y-6">
              {[
                "Increase net operating income through professional management",
                "Reduce tenant turnover and vacancy rates with proactive stewardship",
                "Protect asset value with strategic capital improvement planning",
                "Gain market advantage with competitive analysis and benchmarking",
                "Receive detailed financial reporting and performance metrics",
                "Access our network of commercial contractors and service providers",
                "Benefit from expert knowledge of commercial real estate trends"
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

      {/* Property Types */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Property Types We Manage</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Office Buildings", desc: "Multi-tenant and single-tenant office properties" },
              { title: "Retail Centers", desc: "Shopping centers, strips, and standalone retail" },
              { title: "Industrial Facilities", desc: "Warehouses, distribution centers, and logistics hubs" }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-[#fd6801]/20 text-center">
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Maximize Your Commercial Property&apos;s Potential</h2>
            <p className="text-xl text-gray-300 mb-10">Let our experienced team develop a customized strategy for your commercial portfolio.</p>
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
