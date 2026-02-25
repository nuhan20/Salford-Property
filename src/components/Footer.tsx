import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="h-20 flex items-center">
                <Image
                  src="/logo3.png"
                  alt="Salford Property Management"
                  width={280}
                  height={90}
                  className="h-full w-auto object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional property management solutions designed to maximize returns and minimize stress for property owners nationwide.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-lg bg-[#fd6801]/20 text-[#fd6801] hover:bg-[#fd6801] hover:text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-[#fd6801]/20 text-[#fd6801] hover:bg-[#fd6801] hover:text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-[#fd6801]/20 text-[#fd6801] hover:bg-[#fd6801] hover:text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">→</span>Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">→</span>About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">→</span>Services</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">→</span>Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Our Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services/residential" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Residential Management</Link></li>
              <li><Link href="/services/commercial" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Commercial Management</Link></li>
              <li><Link href="/services/maintenance" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Maintenance Coordination</Link></li>
              <li><Link href="/services/preservation" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Preservation Services</Link></li>
              <li><Link href="/services/owner-support" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Owner Support</Link></li>
              <li><Link href="/services/consultation" className="text-gray-400 hover:text-[#fd6801] transition-colors duration-300 flex items-center gap-2"><span className="text-[#fd6801]">▸</span>Owner Consultation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Contact</h4>
            <div className="space-y-4">
              <div className="flex gap-3 group cursor-pointer">
                <div className="flex-shrink-0 text-[#fd6801] group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="text-gray-400 text-sm group-hover:text-[#fd6801] transition-colors truncate">info@salfordpm.com</p>
                </div>
              </div>
              <div className="flex gap-3 group cursor-pointer">
                <div className="flex-shrink-0 text-[#fd6801] group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-500 text-xs">Phone</p>
                  <p className="text-gray-400 text-sm group-hover:text-[#fd6801] transition-colors">24/7 Available</p>
                </div>
              </div>
              <div className="flex gap-3 group cursor-pointer">
                <div className="flex-shrink-0 text-[#fd6801] group-hover:scale-110 transition-transform">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-500 text-xs">Location</p>
                  <p className="text-gray-400 text-sm group-hover:text-[#fd6801] transition-colors">USA Nationwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 mb-6">
            <div>
              <h5 className="text-white font-semibold mb-3">Why Choose Us</h5>
              <p className="text-gray-400 text-sm leading-relaxed">
                We combine expertise, technology, and customer-centric service to deliver exceptional property management that drives results.
              </p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">Our Commitment</h5>
              <p className="text-gray-400 text-sm leading-relaxed">
                Transparent communication, rapid response times, and strategic partnership approach ensure your investment grows with confidence.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Salford Property Management. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-[#fd6801] transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-[#fd6801] transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-[#fd6801] transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
