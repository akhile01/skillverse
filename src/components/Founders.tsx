"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Founders() {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const imgY2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} className="py-32 px-6 bg-background text-foreground overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-16 md:gap-24">
        
        {/* Typography / Copy */}
        <div className="flex-1 space-y-8 relative z-10 text-center md:text-left">
          <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase text-accent">
            The Architects
          </h3>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-balance leading-tight">
            Built by practitioners. For practitioners.
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 max-w-md mx-auto md:mx-0">
            We spent years navigating the noise of the AI space. SkillVerse is the system we wish we had – clear, powerful, and deeply human.
          </p>
        </div>

        {/* Editorial Parallax Images */}
        <div className="flex-1 flex gap-6 md:gap-12 w-full justify-center md:justify-end">
          
          <div className="w-[45%] md:w-64 flex flex-col pt-12">
            <motion.div 
              style={{ y: imgY1 }}
              className="relative aspect-[3/4] w-full bg-foreground/5 rounded-sm overflow-hidden group cursor-pointer"
            >
              {/* Fallback image placeholder since we don't have access to the actual image assets */}
              <div className="absolute inset-0 bg-gradient-to-tr from-foreground/20 to-transparent mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700" />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" 
                alt="Founder 1" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </motion.div>
          </div>

          <div className="w-[45%] md:w-64 flex flex-col">
            <motion.div 
              style={{ y: imgY2 }}
              className="relative aspect-[3/4] w-full bg-foreground/5 rounded-sm overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-foreground/20 to-transparent mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700" />
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop" 
                alt="Founder 2" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
