"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const navItems = [
    { id: 'home', label: 'Ana Sayfa', href: '/' },
    { id: 'about', label: 'Hakkımızda', href: '/about' },
    { id: 'services', label: 'Neler Yapıyoruz', href: '/services' },
    { id: 'behind-the-scenes', label: 'Kamera Arkası', href: '/settenkareler' },
    { id: 'contact', label: 'İletişim', href: '/contact' }
  ];

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Mouse tracking for magnetic effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (isMenuOpen) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMenuOpen]);

  // Magnetic hover effect
  const getMagneticTransform = (element: HTMLElement | null) => {
    if (!element || !isMenuOpen) return { x: 0, y: 0 };

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = mousePosition.x - centerX;
    const distanceY = mousePosition.y - centerY;
    
    const maxDistance = 100;
    const strength = 0.3;
    
    const magneticX = Math.max(-maxDistance, Math.min(maxDistance, distanceX)) * strength;
    const magneticY = Math.max(-maxDistance, Math.min(maxDistance, distanceY)) * strength;
    
    return { x: magneticX, y: magneticY };
  };

  return (
    <>
      {/* Main Header Bar - Transparent and integrated with HeroSection */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 z-50 bg-transparent"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center"
            >
              <a 
                href="/" 
                className="flex items-center hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <Image
                  src="/images/yeni-produksiyon-logo.png"
                  alt="Yeni Prodüksiyon Logo"
                  width={220}
                  height={64}
                  className="h-12 sm:h-14 w-auto object-contain group-hover:brightness-110 transition-all duration-300"
                  priority
                />
              </a>
            </motion.div>

            {/* Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="text-white/80 hover:text-white font-light tracking-wide transition-all duration-300 relative group cursor-pointer font-body"
                >
                  {item.label}
                  {/* Animated underline with premium red */}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-premium-red transition-all duration-500 group-hover:w-full"></span>
                  {/* Subtle glow effect */}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-premium-red/30 blur-sm transition-all duration-500 group-hover:w-full"></span>
                </motion.a>
              ))}
            </nav>

            {/* CTA Button - Premium Red Gradient */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block relative z-40"
            >
              <a
                href="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-none bg-gradient-to-r from-premium-red via-premium-red-light to-premium-red text-white font-semibold hover:scale-105 transition-all duration-300 font-body shadow-xl border border-premium-red/30 hover:border-premium-red/60 relative overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-premium-red-dark via-premium-red to-premium-red-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="tracking-wide relative z-10">Proje Başlat</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-12 relative z-10"
                >
                  <path
                    d="M5 12H19M12 5L19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </motion.div>

            {/* Mobile Menu Button - Only Red */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden flex items-center justify-center w-12 h-12 rounded-full bg-transparent text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 shadow-lg relative z-40"
            >
              {/* Hamburger Icon: 3 lines */}
              <motion.div
                animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute w-6 h-0.5 bg-white rounded-full"
              />
              <motion.div
                animate={isMenuOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute w-6 h-0.5 bg-white rounded-full"
              />
              <motion.div
                animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute w-6 h-0.5 bg-white rounded-full"
              />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Interactive Gallery Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 right-0 w-full h-full z-30 bg-black overflow-hidden"
          >
            {/* No background elements, just pure black */}

            {/* Main Content Container */}
            <div className="relative h-full flex flex-col justify-center items-center px-6">
              {/* Navigation Links - Centered */}
              <div className="flex flex-col items-center space-y-6">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 200 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 150,
                      damping: 15,
                      delay: 0.3 + index * 0.15,
                      mass: 1.2
                    }}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="text-center"
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block text-lg font-medium tracking-wide uppercase transition-all duration-300 ${
                        hoveredItem === item.id ? 'text-white' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 150,
                  damping: 15,
                  delay: 1.0,
                  mass: 1.2
                }}
                className="mt-10"
              >
                <a
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 rounded-lg text-white text-sm font-medium hover:bg-white/10 transition-all duration-300"
                >
                  <span>PROJE BAŞLAT</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header; 