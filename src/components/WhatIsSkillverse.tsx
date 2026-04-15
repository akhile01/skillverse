"use client";

import { useEffect, useRef } from "react";
import { animate, scroll, spring } from "motion";

const features = [
  "Curated learning paths for specialized AI roles",
  "Hands-on project building capabilities",
  "Real-time feedback and peer networking",
];

export function WhatIsSkillverse(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;

    const section = containerRef.current;
    const scrollContent = scrollRef.current;
    const items = scrollContent.querySelectorAll(".feature-card");
    
    // Move fully by the number of slides minus one
    const scrollDistance = (items.length - 1) * 100; // in vw units

    // Horizontal Scroll Animation
    const controls = animate(
      scrollContent,
      {
        transform: ["none", `translateX(-${scrollDistance}vw)`],
      } as any,
      { easing: spring() }
    );

    scroll(controls, { target: section });

  }, []);

  return (
    <section ref={containerRef} className="h-[500vh] relative bg-background">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        {/* Fixed Header */}
        <div className="max-w-7xl mx-auto w-full px-6 mb-12">
          <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase mb-6 text-accent">
            Clarity System
          </h3>
          
          <h2 className="text-4xl md:text-7xl font-medium tracking-tight leading-[1.1] max-w-4xl text-balance">
            A structured approach to an unstructured paradigm.
          </h2>
        </div>

        {/* Horizontal Content */}
        <div className="w-full">
          <div 
            ref={scrollRef} 
            className="flex w-max"
          >
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="feature-card flex flex-col justify-center gap-8 w-screen px-6 md:px-[10%]"
              >
                <div className="w-24 h-24 rounded-full border border-foreground/20 flex items-center justify-center bg-background text-3xl font-medium shadow-sm">
                  0{i + 1}
                </div>
                <p className="text-3xl md:text-5xl font-medium text-foreground/80 leading-snug max-w-2xl">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
