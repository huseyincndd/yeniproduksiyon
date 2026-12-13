"use client";

import React, { useRef, useEffect, useState } from 'react';
import styles from './ImageSlider.module.css';
import { MEDIA } from '../../lib/media';

interface ImageSliderSectionProps {
  duration?: number;
  className?: string;
  noBg?: boolean;
}

const topImages = MEDIA.commercialTop;

const bottomImages = MEDIA.commercialBottom;

const ImageSliderSection: React.FC<ImageSliderSectionProps> = ({
  duration = 65,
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

  const renderCard = (item: { src: string; alt: string }, key: string) => (
    <div key={key} className="flex-shrink-0 mx-2 lg:mx-4">
      <div className="relative w-80 h-48 lg:w-96 lg:h-56 overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
        <img
          src={item.src}
          alt={item.alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );

  return (
    <section className={`relative py-10 lg:py-16 overflow-hidden ${noBg ? 'bg-transparent' : 'bg-black'} ${className}`}>
      <div className="relative z-10">
        <div ref={containerRef} className="w-full">
          <div className="mb-4 lg:mb-8">
            <div
              className={`flex ${styles.imageRow} ${isVisible ? styles.slideLeft : ''}`}
              style={{ animationDuration: `${duration}s` }}
            >
              {topImages.map((item, index) => renderCard(item, `top-orig-${index}`))}
              {topImages.map((item, index) => renderCard(item, `top-clone-${index}`))}
            </div>
          </div>

          <div>
            <div
              className={`flex ${styles.imageRow} ${isVisible ? styles.slideRight : ''}`}
              style={{ animationDuration: `${duration}s` }}
            >
              {bottomImages.map((item, index) => renderCard(item, `bottom-orig-${index}`))}
              {bottomImages.map((item, index) => renderCard(item, `bottom-clone-${index}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageSliderSection;
