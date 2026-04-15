"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";

export function Proof() {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  useEffect(() => {
    if (isInView) {
      // Counter animation
      gsap.to({ val: 0 }, {
        val: 60,
        duration: 2,
        ease: "power2.out",
        onUpdate: function () {
          setCount(Math.round(this.targets()[0].val));
        },
      });
    }
  }, [isInView]);

  return (
    <section className="py-32 px-6 bg-background text-foreground flex items-center justify-center border-t border-foreground/10">
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-16">
        
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase text-accent">
            The Output
          </h3>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
            Valuable skills, measurable returns.
          </h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-md mx-auto md:mx-0">
            Our members routinely report earning back their subscription within the first month.
          </p>
        </div>

        <div className="flex-1 flex flex-col items-center md:items-end justify-center" ref={ref}>
          <div className="text-8xl md:text-[12rem] font-medium leading-none tracking-tighter text-balance">
            ${count}
          </div>
          <div className="flex items-center gap-4 mt-6 opacity-60">
            {/* Subtle waveform using simple css animations */}
            <div className="flex items-end gap-1 h-8">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-foreground"
                  initial={{ height: "20%" }}
                  animate={{ height: ["20%", "100%", "20%"] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            <span className="uppercase tracking-widest text-sm font-semibold">Avg. Hourly Rate Return</span>
          </div>
        </div>

      </div>
    </section>
  );
}
