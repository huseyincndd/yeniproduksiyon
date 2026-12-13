"use client";

import React from 'react';
import { motion } from 'framer-motion';

const processSteps = [
  { number: "01", title: "Geliştirme", description: "Fikir, senaryo ve konsept." },
  { number: "02", title: "Hazırlık", description: "Bütçe, ekip, lokasyon ve çekim planı." },
  { number: "03", title: "Prodüksiyon", description: "Set yönetimi ve çekim." },
  { number: "04", title: "Post-Prodüksiyon", description: "Kurgu, renk, ses ve teslim." }
];

const StatsSection = ({ noBg = false }: { noBg?: boolean }) => {
  return (
    <section className={`relative py-14 lg:py-24 ${noBg ? 'bg-transparent' : 'bg-black'} overflow-hidden`}>
      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-14 lg:mb-20 text-left lg:text-center"
          >
            <h2 className="text-4xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 leading-tight">
              Üretim Sürecimiz
            </h2>
            <div className="w-24 h-0.5 bg-white lg:mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 lg:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/25 transition-colors duration-300"
              >
                <div className="text-4xl lg:text-5xl font-bold text-white/30 mb-4 font-montserrat">
                  {step.number}
                </div>
                <h3 className="text-xl lg:text-2xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-base text-white/75 leading-relaxed font-light">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
