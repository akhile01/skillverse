"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";

const segments = [
  { audience: "Freelancers", desc: "Automate client acquisition and delivery workflows. Do the work of an agency alone." },
  { audience: "Businesses", desc: "10x your team's output without expanding headcount. Deploy AI agents internally." },
  { audience: "Creators", desc: "Scale content production. From script generation to automated editing pipelines." },
  { audience: "Students", desc: "Leapfrog entry-level hurdles. Equip yourself with skills universities aren't teaching yet." },
];

export function TargetUsers() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate background color purely through framer motion string mapping
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    ["#efede6", "#111111", "#111111", "#efede6"]
  );

  const color = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    ["#111111", "#efede6", "#efede6", "#111111"]
  );

  return (
    <motion.section 
      ref={containerRef} 
      className="relative h-[400vh] w-full"
      style={{ backgroundColor, color }}
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-6 overflow-hidden">
        
        {/* Animated fluid blob indicator */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full blur-[80px] pointer-events-none"
          style={{
            backgroundColor: useTransform(
              scrollYProgress,
              [0, 0.33, 0.66, 1],
              ["rgba(205,0,0,0.1)", "rgba(255,255,255,0.05)", "rgba(205,0,0,0.1)", "rgba(0,0,0,0.05)"]
            )
          }}
        />

        <div className="max-w-4xl w-full text-center z-10 relative">
          <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase mb-16 opacity-60">
            Engineered For
          </h3>

          <div className="relative h-[20vh] md:h-[30vh]">
            {segments.map((seg, i) => {
              // Create overlapping scroll windows for each segment
              const start = i * 0.25;
              const end = (i + 1) * 0.25;
              const fadeStart = start;
              const fadePeak = start + 0.125;
              const fadeEnd = end;

              return (
                <ContentBlock 
                  key={i} 
                  seg={seg} 
                  scrollYProgress={scrollYProgress} 
                  fadeStart={fadeStart} 
                  fadePeak={fadePeak} 
                  fadeEnd={fadeEnd} 
                />
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function ContentBlock({ seg, scrollYProgress, fadeStart, fadePeak, fadeEnd }: any) {
  const opacity = useTransform(
    scrollYProgress,
    [fadeStart, fadePeak, fadeEnd],
    [0, 1, 0]
  );
  
  const y = useTransform(
    scrollYProgress,
    [fadeStart, fadePeak, fadeEnd],
    [50, 0, -50]
  );

  return (
    <motion.div 
      className="absolute top-0 left-0 w-full"
      style={{ opacity, y, pointerEvents: "none" }}
    >
      <h2 className="text-5xl md:text-8xl font-medium tracking-tight mb-8">
        {seg.audience}
      </h2>
      <p className="text-xl md:text-2xl opacity-70 max-w-xl mx-auto text-balance">
        {seg.desc}
      </p>
    </motion.div>
  );
}
