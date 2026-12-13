"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ChannelLogoSlider.module.css';

interface ChannelLogoSliderProps {
  duration?: number;
  className?: string;
  noBg?: boolean;
}

const channelLogos = [
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(1).png", alt: "İş birliği kanalı 1" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(1).webp", alt: "İş birliği kanalı 2" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(2).png", alt: "İş birliği kanalı 3" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(2).webp", alt: "İş birliği kanalı 4" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(3).png", alt: "İş birliği kanalı 5" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(3).webp", alt: "İş birliği kanalı 6" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(4).webp", alt: "İş birliği kanalı 7" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(7).png", alt: "İş birliği kanalı 8" },
  { src: "https://villaqrmenu.b-cdn.net/nora/norakanallarlogo/nora%20yap%C4%B1m%20kanallar%20(8).png", alt: "İş birliği kanalı 9" }
];

const ChannelLogoSlider: React.FC<ChannelLogoSliderProps> = ({
  duration = 35,
  className = "",
  noBg = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderLogo = (logo: { src: string; alt: string }, key: string) => (
    <div key={key} className="flex-shrink-0 mx-4 lg:mx-8">
      <div className="relative w-32 h-16 lg:w-40 lg:h-20 overflow-hidden flex items-center justify-center">
        <img
          src={logo.src}
          alt={logo.alt}
          className="w-full h-full object-contain opacity-65 hover:opacity-100 transition-opacity duration-300"
          loading="lazy"
        />
      </div>
    </div>
  );

  return (
    <section className={`relative py-12 lg:py-20 overflow-hidden ${noBg ? 'bg-transparent' : 'bg-black'} ${className}`}>
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 lg:px-8 text-left lg:text-center mb-10 lg:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            İş Birlikleri
          </h2>
          <div className="w-20 h-0.5 bg-white lg:mx-auto" />
        </motion.div>

        <div ref={containerRef} className="w-full">
          <div
            className={`flex ${styles.logoRow} ${isVisible ? styles.slideLeft : ''}`}
            style={{ animationDuration: `${duration}s` }}
          >
            {channelLogos.map((logo, index) => renderLogo(logo, `logo-orig-${index}`))}
            {channelLogos.map((logo, index) => renderLogo(logo, `logo-clone-${index}`))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChannelLogoSlider;
