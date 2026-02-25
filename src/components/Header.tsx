'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [hash, setHash] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [pathname, setPathname] = useState('');

  useEffect(() => {
    setHash(window.location.hash);
    setPathname(window.location.pathname);
    const onHashChange = () => setHash(window.location.hash);
    const onPathChange = () => setPathname(window.location.pathname);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onPathChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onPathChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services', hasDropdown: true },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Residential Management', href: '/services/residential' },
    { name: 'Commercial Management', href: '/services/commercial' },
    { name: 'Maintenance Coordination', href: '/services/maintenance' },
    { name: 'Preservation Services', href: '/services/preservation' },
    { name: 'Owner Support', href: '/services/owner-support' },
    { name: 'Owner Consultation', href: '/services/consultation' },
  ];

  // If we're not on the home page, prepend '/' to hash links
  const getNavHref = (href: string) => {
    if (pathname !== '/' && href.startsWith('#')) {
      return `/${href}`;
    }
    return href;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-2 border-b border-gray-200' 
        : 'bg-gradient-to-b from-gray-900 to-gray-900/95 py-4 border-b border-gray-800'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center group transition-all duration-300 hover:opacity-90">
            <div className={`flex items-center ${scrolled ? 'h-8' : 'h-10'} transition-all duration-300`}>
              <Image
                src={scrolled ? '/logo2.png' : '/logo3.png'}
                alt="Salford Property Management"
                width={280}
                height={90}
                className="h-full w-auto object-contain group-hover:scale-105 transition-transform"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <a
                  href={getNavHref(item.href)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-1 ${
                    hash === item.href
                      ? scrolled 
                        ? 'bg-[#fd6801]/10 text-[#fd6801]' 
                        : 'bg-white/10 text-white'
                      : scrolled
                        ? 'text-gray-600 hover:text-[#fd6801] hover:bg-[#fd6801]/5'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />}
                </a>
                
                {/* Services Dropdown */}
                {item.hasDropdown && (
                  <div className={`absolute left-0 mt-0 w-56 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 ${
                    scrolled ? 'bg-white' : 'bg-gray-800'
                  }`}>
                    <div className="py-2">
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          href={service.href}
                          className={`block px-4 py-3 text-sm transition-colors ${
                            scrolled 
                              ? 'text-gray-700 hover:bg-[#fd6801]/10 hover:text-[#fd6801]'
                              : 'text-gray-300 hover:bg-[#fd6801]/10 hover:text-[#fd6801]'
                          }`}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a 
              href={getNavHref('#contact')}
              className="inline-flex items-center gap-2 px-5 py-2 bg-[#fd6801] text-white rounded-lg font-medium hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 group"
            >
              Get Started
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-900 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden mt-4 pb-4 space-y-2 animate-fadeDown ${scrolled ? 'bg-gray-50' : 'bg-gray-800/50 backdrop-blur'}`}>
            {navItems.map((item) => (
              <div key={item.name}>
                {item.hasDropdown ? (
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-between ${
                      hash === item.href
                        ? 'bg-[#fd6801] text-white'
                        : scrolled
                          ? 'text-gray-700 hover:bg-gray-100'
                          : 'text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown size={16} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <a
                    href={getNavHref(item.href)}
                    className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                      hash === item.href
                        ? 'bg-[#fd6801] text-white'
                        : scrolled
                          ? 'text-gray-700 hover:bg-gray-100'
                          : 'text-gray-300 hover:bg-white/10'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )}
                
                {/* Mobile Services Submenu */}
                {item.hasDropdown && isServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className={`block px-4 py-2 rounded text-sm transition-colors ${
                          scrolled 
                            ? 'text-gray-600 hover:bg-[#fd6801]/10 hover:text-[#fd6801]'
                            : 'text-gray-300 hover:bg-[#fd6801]/10 hover:text-[#fd6801]'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a 
              href={getNavHref('#contact')}
              className="block px-4 py-3 bg-[#fd6801] text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeDown { animation: fadeDown 300ms ease-out; }
      `}</style>
    </header>
  );
}
