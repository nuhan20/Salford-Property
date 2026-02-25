"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Wrench, Clock, Users, BarChart3 } from "lucide-react";

export default function MaintenanceService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-20 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/maintenance.jpeg"
            alt="Maintenance Coordination"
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
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">MAINTENANCE COORDINATION</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              24/7 Maintenance Request Handling
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Professional maintenance coordination with our network of vetted, licensed contractors. Emergency response available around the clock.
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Comprehensive Maintenance Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Proactive and reactive maintenance to keep your properties in top condition</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Clock,
                title: "24/7 Emergency Response",
                description: "Immediate response to urgent maintenance issues anytime, day or night."
              },
              {
                icon: Wrench,
                title: "Preventative Maintenance",
                description: "Scheduled inspections and maintenance to prevent costly repairs and downtime."
              },
              {
                icon: Users,
                title: "Vetted Contractors",
                description: "Access to our network of licensed, insured, and background-checked service providers."
              },
              {
                icon: BarChart3,
                title: "Work Order Tracking",
                description: "Complete visibility into all maintenance requests with digital tracking and updates."
              }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <feature.icon size={32} className="text-[#fd6801] mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Services We Provide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "HVAC Systems Maintenance & Repair",
                "Plumbing Services & Emergency Repairs",
                "Electrical System Maintenance",
                "Roof Inspections & Repairs",
                "Carpet & Floor Maintenance",
                "Painting & Drywall Repair",
                "Appliance Repair & Replacement",
                "Landscaping & Grounds Maintenance",
                "Snow Removal & Seasonal Services",
                "Pest Control & Extermination",
                "Security System Maintenance",
                "General Handyman Services"
              ].map((service, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <Check size={20} className="text-[#fd6801] flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{service}</p>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Why Partner With Us</h2>
            <div className="space-y-6">
              {[
                "Reduce maintenance costs with preventative care and competitive bidding",
                "Minimize property downtime with rapid response times",
                "Protect tenant satisfaction with prompt service resolution",
                "Ensure quality work from licensed, vetted professionals",
                "Access comprehensive maintenance reports and budgeting",
                "Simplify vendor management with centralized coordination",
                "Maintain accurate records for insurance and legal protection"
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
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Our Maintenance Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Request Submission", desc: "Tenants or owners submit maintenance requests" },
              { step: "2", title: "Assessment", desc: "We evaluate and prioritize the maintenance need" },
              { step: "3", title: "Coordination", desc: "Schedule contractor and manage the repair" },
              { step: "4", title: "Follow-up", desc: "Verify completion and tenant satisfaction" }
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Never Worry About Maintenance Again</h2>
            <p className="text-xl text-gray-300 mb-10">Let our team handle all maintenance coordination for your properties.</p>
            <Link href="/#contact" className="inline-flex items-center bg-[#fd6801] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02]">
              Get in Touch <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
