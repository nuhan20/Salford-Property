"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Check, Brain, TrendingUp, BarChart3, Navigation, Lightbulb, Award } from "lucide-react";

export default function ConsultationService() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Hero */}
      <section className="relative pt-20 lg:pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/consultation.jpg"
            alt="Owner Consultation"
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
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-6 border border-[#fd6801]/30">OWNER CONSULTATION</span>
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-white/70 hover:text-[#fd6801] transition-colors mb-4">
                ← Back to Home
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Strategic Property Investment Consultation
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Expert guidance, market analysis, and strategic advice to help you make smarter acquisition and asset-management decisions.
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Consultation Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Expert guidance from seasoned real estate professionals with over 10 years of market experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Market Analysis",
                description: "Deep dive into local market trends, comparable properties, and investment opportunities in your target areas."
              },
              {
                icon: TrendingUp,
                title: "Investment Strategy",
                description: "Custom strategies designed to maximize returns based on your goals, risk tolerance, and investment timeline."
              },
              {
                icon: BarChart3,
                title: "Financial Planning",
                description: "Comprehensive analysis of acquisition costs, operating expenses, and projected returns on investment."
              },
              {
                icon: Navigation,
                title: "Portfolio Optimization",
                description: "Strategic recommendations to improve overall portfolio performance and achieve your investment objectives."
              },
              {
                icon: Lightbulb,
                title: "Deal Evaluation",
                description: "Expert assessment of potential acquisitions to identify hidden opportunities and potential red flags."
              },
              {
                icon: Award,
                title: "Risk Management",
                description: "Identification and mitigation of potential risks across your portfolio to protect your investments."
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

      {/* Consultation Types */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Types of Consultations We Offer</h2>
            <div className="space-y-8">
              {[
                {
                  title: "Pre-Acquisition Consultation",
                  items: ["Property analysis and evaluation", "Market opportunity assessment", "Financial projections and ROI analysis", "Due diligence recommendations"]
                },
                {
                  title: "Portfolio Review Consultation",
                  items: ["Current portfolio performance analysis", "Benchmarking against market standards", "Improvement opportunities identification", "Strategic recommendations"]
                },
                {
                  title: "Strategic Planning Consultation",
                  items: ["Long-term investment goals assessment", "Market positioning strategy", "Growth opportunity planning", "Risk mitigation strategies"]
                },
                {
                  title: "Exit Strategy Consultation",
                  items: ["Refinancing opportunity analysis", "Sale timing and preparation", "Capital gains optimization", "1031 exchange strategies"]
                }
              ].map((consultation, idx) => (
                <div key={idx} className="p-8 bg-white rounded-lg border border-gray-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{consultation.title}</h3>
                  <ul className="space-y-3">
                    {consultation.items.map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <Check size={20} className="text-[#fd6801] flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Why Invest in Professional Consultation</h2>
            <div className="space-y-6">
              {[
                "Avoid costly mistakes with expert guidance based on market experience",
                "Identify hidden opportunities that maximize investment returns",
                "Make data-driven decisions with comprehensive market analysis",
                "Reduce risk through professional forecasting and scenario planning",
                "Accelerate wealth building with strategic portfolio optimization",
                "Stay ahead of market trends with expert insights and analysis",
                "Gain competitive advantage through informed decision-making",
                "Achieve your financial goals with customized investment strategies"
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

      {/* Consultation Process */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Our Consultation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Discovery Call", desc: "Understand your goals and current situation" },
              { step: "2", title: "Analysis", desc: "Conduct comprehensive market and property analysis" },
              { step: "3", title: "Recommendations", desc: "Present actionable strategies and opportunities" },
              { step: "4", title: "Implementation", desc: "Support your decisions with ongoing guidance" }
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

      {/* Expertise */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Expertise</h2>
            <p className="text-lg text-gray-600 mb-12">Our consultants bring decades of combined experience across residential, commercial, and industrial property sectors.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {["Market Analysis", "Portfolio Strategy", "Financial Modeling", "Risk Assessment", "Deal Evaluation", "Exit Planning"].map((expertise, idx) => (
                <div key={idx} className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200">
                  <p className="font-semibold text-gray-900">{expertise}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Grow Your Real Estate Portfolio?</h2>
            <p className="text-xl text-gray-300 mb-10">Schedule a consultation with our experts to discuss your investment goals and opportunities.</p>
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
