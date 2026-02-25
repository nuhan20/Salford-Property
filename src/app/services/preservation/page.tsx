"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Shield, Eye, Hammer, TrendingUp, Lock, Zap } from "lucide-react";

export default function PreservationService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-20 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/preservation.png"
            alt="Preservation Services"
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
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">PRESERVATION SERVICES</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Property Preservation & Rehabilitation
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Strategic property preservation services to maintain and improve condition, protect asset value, and prepare properties for new opportunities.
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Specialized Preservation Solutions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Expert techniques to maintain, improve, and rehabilitate your properties</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Property Inspections",
                description: "Comprehensive inspections to identify maintenance needs and potential issues before they become costly."
              },
              {
                icon: Shield,
                title: "Preventative Care",
                description: "Strategic preventative maintenance programs designed to extend property lifespan and protect asset value."
              },
              {
                icon: Hammer,
                title: "Rehabilitation Services",
                description: "Full-scale property renovation and improvement projects to increase value and appeal."
              },
              {
                icon: TrendingUp,
                title: "Value Enhancement",
                description: "Strategic improvements that maximize property value and rental potential before sale or refinance."
              },
              {
                icon: Lock,
                title: "Seasonal Preparation",
                description: "Winterization, weatherproofing, and seasonal maintenance to protect properties year-round."
              },
              {
                icon: Zap,
                title: "Emergency Stabilization",
                description: "Rapid response to minimize damage during emergencies like water damage, fire, or natural disasters."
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

      {/* Preservation Areas */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Areas of Preservation Focus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Structural Integrity & Foundation",
                "Roof & Weather Protection",
                "Exterior & Siding",
                "Interior Systems & Infrastructure",
                "HVAC & Mechanical Systems",
                "Electrical & Utility Systems",
                "Plumbing & Water Management",
                "Energy Efficiency Upgrades",
                "Accessibility Improvements",
                "Code Compliance & Updates"
              ].map((area, idx) => (
                <div key={idx} className="flex gap-3 items-start p-4 bg-white rounded-lg border border-gray-200">
                  <Shield size={20} className="text-[#fd6801] flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-medium">{area}</p>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Property Preservation Benefits</h2>
            <div className="space-y-6">
              {[
                "Prevent expensive emergency repairs with proactive maintenance",
                "Maintain tenant satisfaction by keeping properties in excellent condition",
                "Increase property value and marketability",
                "Reduce insurance claims and liability risks",
                "Extend the lifespan of building systems and components",
                "Improve energy efficiency and reduce operating costs",
                "Prepare properties for refinancing or sale at peak value",
                "Maintain compliance with all building codes and regulations"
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

      {/* Case Studies Section */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Preservation Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Historic Apartment Complex", desc: "Restored 50-unit property increasing value by 35%" },
              { title: "Commercial Office Building", desc: "Energy-efficient upgrades reducing operating costs by 28%" },
              { title: "Multi-Use Property", desc: "Comprehensive renovation extending asset life by 25 years" }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-white rounded-xl border-2 border-[#fd6801]/20 hover:border-[#fd6801] transition-colors">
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Protect Your Property&apos;s Future</h2>
            <p className="text-xl text-gray-300 mb-10">Let our preservation experts develop a strategic maintenance plan for your portfolio.</p>
            <Link href="/#contact" className="inline-flex items-center bg-[#fd6801] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02]">
              Schedule Inspection <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
