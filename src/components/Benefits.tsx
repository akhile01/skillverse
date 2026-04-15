"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const benefits = [
  {
    title: "Project-Based Learning",
    content: "Move beyond theory. Build functional AI applications from day one that solve real problems.",
  },
  {
    title: "Adaptive Curriculum",
    content: "Our system analyzes your progress and adjusts the complexity of tasks naturally.",
  },
  {
    title: "Enterprise Grade Tools",
    content: "Train on the same infrastructure used by leading tech companies, not simplified sandboxes.",
  },
];

export function Benefits() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 bg-foreground text-background min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase mb-12 text-accent text-center">
          What You Get
        </h3>
        
        <div className="flex flex-col gap-4">
          {benefits.map((benefit, i) => {
            const isActive = activeIndex === i;
            
            return (
              <motion.div 
                key={i}
                className={`border-b border-background/20 last:border-0 cursor-pointer overflow-hidden transition-colors ${isActive ? "bg-background/5 rounded-2xl" : ""}`}
                onClick={() => setActiveIndex(isActive ? null : i)}
                layout
              >
                <div className="p-6 md:p-8 flex items-center justify-between">
                  <h4 className={`text-2xl md:text-4xl font-medium transition-colors ${isActive ? "text-accent" : "text-background"}`}>
                    {benefit.title}
                  </h4>
                  <div className={`text-2xl transition-transform duration-500 transform ${isActive ? "rotate-45" : "rotate-0"}`}>
                    +
                  </div>
                </div>
                
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-lg md:text-xl text-background/60 max-w-2xl">
                        {benefit.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
