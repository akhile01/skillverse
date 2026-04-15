"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <section ref={ref} className="py-0 px-4 md:px-6 mb-6">
      <motion.div 
        style={{ scale, y }}
        className="w-full rounded-3xl bg-foreground text-background py-32 md:py-48 px-6 flex flex-col items-center justify-center text-center relative overflow-hidden"
      >
        {/* Soft upward flow gradient metaphor */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-gradient-to-t from-accent/20 to-transparent opacity-50" />
        </div>

        <h2 className="text-5xl md:text-8xl font-medium tracking-tight mb-12 relative z-10 text-balance">
          Start Your AI Journey
        </h2>

        <div className="relative z-10 w-full max-w-md">
          <div className="group relative flex items-center bg-background/10 rounded-full p-2 border border-background/20 focus-within:border-accent focus-within:bg-background/20 transition-all duration-500">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-none outline-none text-background placeholder:text-background/50 px-6 py-4 w-full"
            />
            <button className="bg-background text-foreground rounded-full p-4 flex items-center justify-center hover:bg-accent hover:text-background transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
          <p className="mt-6 text-sm text-background/50">
            Join 10,000+ creators building the future.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
