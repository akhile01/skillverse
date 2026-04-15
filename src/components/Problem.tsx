"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Friction state visual effect
  // As user scrolls, the lines of text feel "misaligned" and then "resolve"
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".problem-clip",
        { clipPath: "inset(0% 100% 0% 0%)", x: -50, opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative min-h-screen py-32 flex flex-col items-center justify-center bg-foreground text-background"
    >
      <div className="max-w-5xl mx-auto px-6 font-medium text-center md:text-left flex flex-col gap-6 text-4xl md:text-6xl lg:text-7xl leading-tight">
        <h2 className="problem-clip whitespace-nowrap overflow-hidden">
          Feeling Left Behind
        </h2>
        <h2 className="problem-clip whitespace-nowrap overflow-hidden text-accent italic pr-8 md:pl-20">
          by the AI Revolution?
        </h2>
      </div>

      <div className="mt-24 max-w-2xl px-6 text-lg md:text-xl text-background/60 text-center md:text-left md:ml-32 leading-relaxed">
        <p className="problem-clip">
          The landscape shifts daily. Tools evolve faster than teams can adapt.
          We designed SkillVerse to transform passive observers into confident creators.
        </p>
      </div>
      
      {/* Visual metaphor for compression */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-[1px] bg-background/20"
        style={{
          scaleX: useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.5])
        }}
      />
    </section>
  );
}
