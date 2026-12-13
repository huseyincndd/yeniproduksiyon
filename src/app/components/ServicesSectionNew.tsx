"use client";

import React, { useState, useRef, useEffect, createContext, useContext, Children, ReactNode } from 'react';
import { motion, Transition } from 'framer-motion';

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  year: string;
  poster?: string;
}

const projectsData: ProjectItem[] = Array.from({ length: 16 }, (_, i) => {
  const num = i + 1;
  const categories = ["SİNEMA", "DİZİ", "REKLAM", "DİJİTAL"];
  return {
    id: num,
    title: `Seçili Yapım ${num}`,
    category: categories[i % categories.length],
    year: "2026",
    poster: `https://villaqrmenu.b-cdn.net/nora/noraafis/nora%20yap%C4%B1m-poster-${num}.webp`
  };
});

type CarouselContextType = {
  index: number;
  setIndex: (newIndex: number) => void;
  itemsCount: number;
  setItemsCount: (newItemsCount: number) => void;
};

const CarouselContext = createContext<CarouselContextType | undefined>(undefined);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error('useCarousel must be used within a CarouselProvider');
  }
  return context;
}

function CarouselProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number>(0);
  const [itemsCount, setItemsCount] = useState<number>(0);

  return (
    <CarouselContext.Provider value={{ index, setIndex, itemsCount, setItemsCount }}>
      {children}
    </CarouselContext.Provider>
  );
}

function CarouselNavigation() {
  const { index, setIndex, itemsCount } = useCarousel();
  const [visibleItemsCount, setVisibleItemsCount] = useState(4);

  useEffect(() => {
    const update = () => {
      setVisibleItemsCount(window.innerWidth >= 1024 ? 4 : 2);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, itemsCount - visibleItemsCount);

  return (
    <div className="flex justify-end gap-3 mb-6">
      <button
        type="button"
        aria-label="Önceki proje"
        disabled={index === 0}
        onClick={() => setIndex(Math.max(0, index - 1))}
        className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Sonraki proje"
        onClick={() => setIndex(index >= maxIndex ? 0 : index + 1)}
        className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

function CarouselContent({
  children,
  className,
  transition,
}: {
  children: ReactNode;
  className?: string;
  transition?: Transition;
}) {
  const { index, setIndex, setItemsCount } = useCarousel();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsLength = Children.count(children);
  const [visibleItemsCount, setVisibleItemsCount] = useState(4);

  useEffect(() => {
    const update = () => {
      setVisibleItemsCount(window.innerWidth >= 1024 ? 4 : 2);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, itemsLength - visibleItemsCount);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(index >= maxIndex ? 0 : index + 1);
    }, 4500);
    return () => clearInterval(interval);
  }, [index, setIndex, maxIndex]);

  useEffect(() => {
    if (itemsLength) {
      setItemsCount(itemsLength);
    }
  }, [itemsLength, setItemsCount]);

  return (
    <motion.div
      animate={{ translateX: `-${index * (100 / visibleItemsCount)}%` }}
      transition={transition || { damping: 22, stiffness: 90, type: 'spring' }}
      className={`flex items-center ${className}`}
      ref={containerRef}
    >
      {children}
    </motion.div>
  );
}

const ProjectCard = ({ project }: { project: ProjectItem }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl w-full aspect-[27/35] max-w-[320px] mx-auto shadow-2xl border border-white/10 bg-zinc-950 group hover:border-white/30 transition-all duration-300">
      {project.poster && (
        <img
          src={project.poster}
          alt={`${project.title} - Yeni Prodüksiyon`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
    </div>
  );
};

const ServicesSectionNew = ({ noBg = false }: { noBg?: boolean }) => {
  return (
    <section className={`py-14 lg:py-24 ${noBg ? 'bg-transparent' : 'bg-black'} overflow-hidden relative`}>
      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="text-left lg:text-center mb-12 lg:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 text-white leading-tight"
          >
            Seçili Projeler
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-3xl lg:mx-auto font-light"
          >
            Film, dizi, reklam ve dijital içerikten seçili işler.
          </motion.p>
        </div>

        <CarouselProvider>
          <CarouselNavigation />
          <div className="relative w-full overflow-hidden pb-4">
            <CarouselContent className="-ml-4">
              {projectsData.map((project) => (
                <div key={project.id} className="w-full min-w-0 shrink-0 grow-0 basis-1/2 lg:basis-1/4 pl-4">
                  <ProjectCard project={project} />
                </div>
              ))}
            </CarouselContent>
          </div>
        </CarouselProvider>
      </div>
    </section>
  );
};

export default ServicesSectionNew;
