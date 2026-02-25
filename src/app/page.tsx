"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import { ArrowRight, Star, Globe, HeadphonesIcon, Mail, CheckCircle2, Zap } from "lucide-react";

const reviews = [
  {
    name: "Sarah Mitchell",
    initials: "SM",
    company: "Skyline Properties LLC",
    review: "Their attention to detail and proactive approach transformed how we manage our portfolio. ROI increased significantly within the first year.",
  },
  {
    name: "James Chen",
    initials: "JC",
    company: "Urban Development Inc",
    review: "Professional, efficient, and always available. They handle everything seamlessly so we can focus on growth and strategy.",
  },
  {
    name: "Emma Rodriguez",
    initials: "ER",
    company: "Heritage Estates Group",
    review: "Outstanding service quality and communication. Their team truly understands our vision and delivers results beyond expectations.",
  },
  {
    name: "Marcus Thompson",
    initials: "MT",
    company: "Summit Real Estate Partners",
    review: "Best investment we made for property management. The cost savings and improved tenant satisfaction speak volumes about their work.",
  },
  {
    name: "Diana Lee",
    initials: "DL",
    company: "Pacific Coast Properties",
    review: "Responsive, knowledgeable, and committed to excellence. They've become an essential partner in our success.",
  },
  {
    name: "Robert Walsh",
    initials: "RW",
    company: "Metropolitan Holdings",
    review: "Five-star service from start to finish. Their systematic approach and transparency set them apart from other management companies.",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(null);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [testimonialsVisible, setTestimonialsVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((current + 1) % reviews.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [current]);

  useEffect(() => {
    setAboutVisible(true);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setServicesVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTestimonialsVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setContactVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSubmitStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION - UNCHANGED */}
      <section
        id="home"
        className="relative pt-20 lg:pt-24 overflow-hidden"
        style={{
          backgroundImage: "url('/hero1.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/65 to-black/45 backdrop-blur-[1px]" />
        <div className="absolute -top-16 right-10 w-72 h-72 rounded-full bg-[#fd6801]/25 blur-3xl opacity-80 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[28rem] h-40 bg-gradient-to-r from-[#fd6801]/35 to-transparent blur-2xl opacity-70 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 font-semibold px-4 py-1.5 rounded-full border border-white/15 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#fd6801]" />
                Trusted • Since 2025
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-24 md:w-32">
                  <Image src="/logo3.png" alt="Salford Property Management logo" width={300} height={60} priority unoptimized className="w-full h-auto object-contain" />
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-white/90 text-xs uppercase tracking-[0.3em]">Property Management</span>
                  <span className="text-[#fd6801] text-xs font-semibold">Est. 2025</span>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white drop-shadow-xl mb-5">
                Salford Property Management
              </h1>

              <p className="text-lg sm:text-xl text-white/90 mb-4">
                Professional management for residential and commercial assets, focused on stability, compliance, and tenant satisfaction.
              </p>

              <p className="text-base text-white/80 mb-8 max-w-2xl">
                We handle leasing, inspections, maintenance coordination, and transparent financial reporting so owners can protect value and scale with confidence.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  onClick={() => {
                    const contactSection = document.getElementById("contact");
                    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center bg-[#fd6801] text-[#041f60] font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-[1.03] shadow-lg focus:outline-none focus:ring-4 focus:ring-[#fd6801]/30 relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Request a Consultation
                    <ArrowRight size={18} className="ml-3 transform transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                </button>

                <a href="#services" className="inline-flex items-center text-sm font-medium text-white/90 bg-white/10 px-4 py-2 rounded-md border border-white/20 hover:bg-white/20 transition">
                  Explore Services
                </a>
              </div>

              <div className="mt-8 flex items-center gap-3 flex-wrap">
                <div className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm border border-white/10">24/7 Support</div>
                <div className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm border border-white/10">1,000+ Units Managed</div>
                <div className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm border border-white/10">Licensed Contractors</div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-6 text-white shadow-2xl">
                <div className="text-xs uppercase tracking-[0.25em] text-white/70">Performance Snapshot</div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-[#fd6801]">98%</div>
                    <div className="text-sm text-white/80">On-time rent collection</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-[#fd6801]">48 hrs</div>
                    <div className="text-sm text-white/80">Average response time</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-[#fd6801]">30+</div>
                    <div className="text-sm text-white/80">Vetted vendors</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-[#fd6801]">10 yrs</div>
                    <div className="text-sm text-white/80">Local expertise</div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-sm font-semibold text-white">Core Services</div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/80">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fd6801]" />
                      Tenant screening
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fd6801]" />
                      Maintenance coordination
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fd6801]" />
                      Lease management
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fd6801]" />
                      Financial reporting
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ABOUT SECTION - MODERN DESIGN */}
      <section id="about" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`max-w-5xl mx-auto ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-700`}>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-4 border border-[#fd6801]/30">ABOUT US</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Real Estate Solutions for Today&apos;s Challenges
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                From single-family homes to large commercial portfolios, we deliver strategic property management that drives growth and reduces risk.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#fd6801] text-white">
                      <CheckCircle2 size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Comprehensive Coverage</h3>
                    <p className="mt-2 text-gray-600">Full-spectrum property management covering tenant relations, maintenance, financials, and legal compliance.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#fd6801] text-white">
                      <Zap size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Rapid Response</h3>
                    <p className="mt-2 text-gray-600">Emergency support available 24/7 with average response times under 48 hours for any issues.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#fd6801] text-white">
                      <Globe size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Data-Driven Insights</h3>
                    <p className="mt-2 text-gray-600">Advanced analytics and reporting tools that help you understand performance and optimize returns.</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#fd6801] to-orange-400 rounded-2xl blur opacity-25"></div>
                <div className="relative bg-white p-8 rounded-2xl border border-gray-200">
                  <div className="text-6xl font-bold text-[#fd6801] mb-2">5K+</div>
                  <p className="text-gray-600 text-lg mb-6">Properties successfully managed across diverse markets</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-700">Portfolio Value Managed</span>
                      <span className="font-bold text-gray-900">$2.3B+</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-700">Average Tenant Retention</span>
                      <span className="font-bold text-gray-900">87%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Years of Combined Experience</span>
                      <span className="font-bold text-gray-900">50+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SERVICES SECTION */}
      <section id="services" className="py-20 lg:py-28 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-700`}>
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-4 border border-[#fd6801]/30">WHAT WE OFFER</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Complete Property Management Solutions
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Tailored services designed to maximize your investment returns while minimizing operational headaches
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Residential Property Management",
                description: "Full-service management for single-family homes, apartments, and multi-unit residential properties including tenant screening, lease management, and rent collection.",
                image: "/residential.jpg",
                link: "/services/residential"
              },
              {
                title: "Commercial Property Management",
                description: "Expert management of office buildings, retail spaces, and industrial properties with a focus on maximizing occupancy and maintaining long-term property value."
,
                image: "/commercial.jpg",
                link: "/services/commercial"
              },
              {
                title: "Maintenance Coordination",
                description: "24/7 maintenance request handling with our network of trusted, licensed contractors for prompt, professional repairs and preventative maintenance.",
                image: "/maintenance.jpeg",
                link: "/services/maintenance"
              },
              {
                title: "Preservation Services",
                description: "Property preservation and rehabilitation services to maintain or improve condition, including regular inspections and preventative work to protect asset value.",
                image: "/preservation.png",
                link: "/services/preservation"
              },
              {
                title: "Owner Support",
                description: "Transparent reporting, a dedicated point of contact, and coordination with legal, financial, and maintenance professionals to reduce your workload.",
                image: "/support.jpg",
                link: "/services/owner-support"
              },
                {
                  title: "Owner Consultation",
                description: "Strategic advice, market analysis, and performance optimization to help you make smarter acquisition and asset-management decisions.",
                image: "/consultation.jpg",
                link: "/services/consultation"
              }
            ].map((service, idx) => (
              <div
                key={idx}
                style={{ animationDelay: `${idx * 0.1}s` }}
                className={`${servicesVisible ? 'service-entrance opacity-100' : 'opacity-0'} overflow-hidden bg-gray-800 rounded-xl border border-gray-700 hover:border-[#fd6801]/50 hover:shadow-2xl hover:shadow-[#fd6801]/20 transition-all duration-300 group cursor-pointer`}
              >
                <a href={service.link} className="flex flex-col h-full">
                  <div className="relative w-full h-48 overflow-hidden bg-gray-700">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={500}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#fd6801] transition-colors">{service.title}</h3>
                      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{service.description}</p>
                    </div>
                    <div className="inline-flex items-center text-sm font-semibold text-gray-300 hover:text-[#fd6801] transition-colors group/link">
                      Learn More <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes serviceEntry { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          .service-entrance { animation: serviceEntry 700ms cubic-bezier(.22,.9,.28,1) forwards; }
        `}</style>
      </section>

      {/* NEW TESTIMONIALS SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-700`}>
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-4 border border-[#fd6801]/30">CLIENT SUCCESS</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Property Owners Nationwide
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See how our clients achieve their property management goals with confidence and ease
            </p>
          </div>

          <div className="flex justify-center items-center mb-10">
            <button
              onClick={() => setCurrent((current - 1 + reviews.length) % reviews.length)}
              className="p-3 rounded-full bg-gray-100 hover:bg-[#fd6801] hover:text-white transition-all duration-300 mr-6"
              aria-label="Previous Review"
            >
              &#8592;
            </button>

            <div className="w-full max-w-2xl">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-10 border-2 border-[#fd6801]/20 relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#fd6801] flex items-center justify-center border-4 border-white">
                  <span className="text-white font-bold">{reviews[current].initials}</span>
                </div>

                <div className="flex justify-center mb-4 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-[#fd6801] fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 text-lg text-center mb-6 italic">
                  &quot;{reviews[current].review}&quot;
                </p>

                <div className="text-center border-t border-gray-200 pt-6">
                  <p className="font-bold text-gray-900 text-lg">{reviews[current].name}</p>
                  <p className="text-gray-600 text-sm">{reviews[current].company}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrent((current + 1) % reviews.length)}
              className="p-3 rounded-full bg-gray-100 hover:bg-[#fd6801] hover:text-white transition-all duration-300 ml-6"
              aria-label="Next Review"
            >
              &#8594;
            </button>
          </div>

          <div className="flex justify-center gap-3">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === current ? 'bg-[#fd6801] w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NEW CONTACT SECTION */}
      <section id="contact" className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-[#0a1628] to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-center mb-16 ${contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-700`}>
            <span className="inline-block px-4 py-2 bg-[#fd6801]/15 text-[#fd6801] rounded-full text-sm font-semibold mb-4 border border-[#fd6801]/30">GET IN TOUCH</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Optimize Your Portfolio?
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Let our experts develop a custom management strategy for your properties
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className={`space-y-8 ${contactVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'} transition-all duration-700 delay-100`}>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Let&apos;s Connect</h3>
                  <p className="text-gray-400">Ready to take your property management to the next level? Get in touch with our team today.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4 group cursor-pointer">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#fd6801]/20 group-hover:bg-[#fd6801] transition-colors text-[#fd6801] group-hover:text-white">
                        <Mail size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-white group-hover:text-[#fd6801] transition-colors">Email</p>
                      <p className="text-gray-400">info@salfordpropertymanagement.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group cursor-pointer">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#fd6801]/20 group-hover:bg-[#fd6801] transition-colors text-[#fd6801] group-hover:text-white">
                        <HeadphonesIcon size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-white group-hover:text-[#fd6801] transition-colors">phone</p>
                      <p className="text-gray-400">24/7 Support Available</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group cursor-pointer">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#fd6801]/20 group-hover:bg-[#fd6801] transition-colors text-[#fd6801] group-hover:text-white">
                        <Globe size={20} />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-white group-hover:text-[#fd6801] transition-colors">Location</p>
                      <p className="text-gray-400">Serving Nationwide</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className={`${contactVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'} transition-all duration-700 delay-100`}>
                <form onSubmit={handleSubmit} className="space-y-5">
                  {submitStatus === "success" && (
                    <div className="p-4 bg-green-500/20 border border-green-500 text-green-100 rounded-lg">
                      Thank you! We&apos;ll be in touch soon.
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="p-4 bg-red-500/20 border border-red-500 text-red-100 rounded-lg">
                      Error sending message. Please try again.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#fd6801] focus:ring-2 focus:ring-[#fd6801]/20 transition-colors outline-none"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#fd6801] focus:ring-2 focus:ring-[#fd6801]/20 transition-colors outline-none"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#fd6801] focus:ring-2 focus:ring-[#fd6801]/20 transition-colors outline-none"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#fd6801] focus:ring-2 focus:ring-[#fd6801]/20 transition-colors outline-none"
                  />

                  <textarea
                    name="message"
                    placeholder="Tell us about your properties..."
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-[#fd6801] focus:ring-2 focus:ring-[#fd6801]/20 transition-colors outline-none resize-none"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#fd6801] hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Sending..." : (
                      <>
                        Send Message <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
