"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const maskLayerRef = useRef<HTMLDivElement>(null);
  const iconsContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Modern slow cinematic blur + scale reveal
      gsap.fromTo(
        ".hero-block",
        { opacity: 0, filter: "blur(20px)", scale: 0.95, y: 80 },
        { 
          opacity: 1, 
          filter: "blur(0px)", 
          scale: 1, 
          y: 0,
          duration: 2.5, 
          ease: "expo.out",
          delay: 0.1
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  // GSAP quickTo setup for cursor tracking with damping (Spring feel)
  useEffect(() => {
    if (!textContainerRef.current || !maskLayerRef.current || !iconsContainerRef.current) return;
    
    // Position tracking with slight lag/smoothing to mimic the Framer spring effect
    const xTo = gsap.quickTo(maskLayerRef.current, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(maskLayerRef.current, "y", { duration: 0.5, ease: "power3" });

    // Inner icon parallax
    const iconXTo = gsap.quickTo(iconsContainerRef.current, "x", { duration: 1.2, ease: "power2.out" });
    const iconYTo = gsap.quickTo(iconsContainerRef.current, "y", { duration: 1.2, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      if (!textContainerRef.current) return;
      
      const rect = textContainerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update GSAP trackers
      xTo(x);
      yTo(y);

      // Update inverse transform variables for the inner text
      // We use GSAP to set these variables smoothly
      gsap.set(maskLayerRef.current, { '--gsap-x': `${x}px`, '--gsap-y': `${y}px` });

      // Parallax for icons
      iconXTo((e.clientX - window.innerWidth / 2) * -0.15);
      iconYTo((e.clientY - window.innerHeight / 2) * -0.15);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const sharedTextStyle = {
    fontSize: "clamp(6rem, 22vw, 28rem)",
    fontFamily: "'Switzer', sans-serif",
    fontWeight: 900,
    lineHeight: "0.8",
    letterSpacing: "-0.04em",
  };

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen flex items-center justify-center bg-[#efede6] overflow-hidden"
    >
      {/* Background Thin Grids */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(#cd0000 1px, transparent 1px), linear-gradient(90deg, #cd0000 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div 
        ref={textContainerRef}
        className="hero-block relative z-10 select-none cursor-default"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          if (iconsContainerRef.current) {
            gsap.to(iconsContainerRef.current, { x: 0, y: 0, duration: 1, ease: "power3.out" });
          }
        }}
      >
        {/* 1. BASE LAYER (Solid Red Text) */}
        <h1
          className="text-[#cd0000] flex flex-col relative z-0"
          style={{
            ...sharedTextStyle,
            textShadow: "2px 6px 0px rgba(150, 0, 0, 0.4), 0px 15px 35px rgba(100, 0, 0, 0.3)"
          }}
        >
          <span className="block">Skill</span>
          <span className="block relative">
            Verse
            <span className="absolute inline-block w-[0.14em] h-[0.14em] bg-[#cd0000] rounded-full bottom-[0.08em] -right-[0.18em]" style={{ boxShadow: "2px 6px 0px rgba(150, 0, 0, 0.4), 0px 10px 25px rgba(100, 0, 0, 0.3)" }} />
          </span>
        </h1>

        {/* 2. MASK LAYER CONTAINER (Framer Style Reveal) */}
        <div 
          ref={maskLayerRef}
          className="absolute pointer-events-none z-10 w-[600px] h-[600px] top-0 left-0 flex items-center justify-center"
          style={{
            // Mask Scale driven by hover state
            transform: `translateX(var(--gsap-x, 0px)) translateY(var(--gsap-y, 0px)) scale(${isHovered ? 1 : 0})`,
            marginTop: '-300px',
            marginLeft: '-300px',
            transition: 'transform 0.6s cubic-bezier(0.19, 1, 0.22, 1)',
            // Organic SVG Mask
            WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath fill=\'black\' d=\'M44.7,-76.4C58.2,-69.2,69.7,-59.1,77.6,-46.9C85.5,-34.7,89.8,-20.4,90.1,-6.1C90.4,8.3,86.6,22.6,79.8,35.4C73,48.2,63.1,59.5,50.8,68.7C38.5,77.9,23.8,84.9,8.5,86.6C-6.8,88.3,-22.7,84.6,-36.8,77.2C-50.9,69.8,-63.2,58.7,-71.4,45.5C-79.6,32.3,-83.7,17,-84.3,1.8C-84.9,-13.4,-82.1,-28.4,-75.1,-41.8C-68.1,-55.2,-56.9,-67,-43.7,-74.5C-30.5,-82,-15.2,-85.1,0.1,-85.3C15.4,-85.5,31.2,-83.6,44.7,-76.4Z\' transform=\'translate(100 100)\' /%3E%3C/svg%3E")',
            maskImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath fill=\'black\' d=\'M44.7,-76.4C58.2,-69.2,69.7,-59.1,77.6,-46.9C85.5,-34.7,89.8,-20.4,90.1,-6.1C90.4,8.3,86.6,22.6,79.8,35.4C73,48.2,63.1,59.5,50.8,68.7C38.5,77.9,23.8,84.9,8.5,86.6C-6.8,88.3,-22.7,84.6,-36.8,77.2C-50.9,69.8,-63.2,58.7,-71.4,45.5C-79.6,32.3,-83.7,17,-84.3,1.8C-84.9,-13.4,-82.1,-28.4,-75.1,-41.8C-68.1,-55.2,-56.9,-67,-43.7,-74.5C-30.5,-82,-15.2,-85.1,0.1,-85.3C15.4,-85.5,31.2,-83.6,44.7,-76.4Z\' transform=\'translate(100 100)\' /%3E%3C/svg%3E")',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center'
          } as React.CSSProperties}
        >
          {/* 3. INNER CONTENT WITH COUNTER-POSITIONING */}
          <div 
            className="absolute flex items-center justify-center flex-col w-[100vw] h-[100vh]"
            style={{ 
               transform: `translate(calc(-1 * var(--gsap-x, 0px) + 50vw - 50%), calc(-1 * var(--gsap-y, 0px) + 50vh - 50%))`
            }}
          >
            <div className="flex flex-col items-start translate-y-[-50%]">
              <h1
                className="flex flex-col relative"
                style={{
                  ...sharedTextStyle,
                  color: "transparent",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                <span className="block">Skill</span>
                <span className="block relative">
                  Verse
                  <span className="absolute inline-block w-[0.14em] h-[0.14em] rounded-full bottom-[0.08em] -right-[0.18em]" />
                </span>

                {/* 4. THE ICONS GRID (Revealed by text clipping) */}
                <div 
                  ref={iconsContainerRef}
                  className="absolute inset-[-100%] flex flex-wrap content-start -z-10 bg-[#111]"
                >
                  {Array.from({ length: 150 }).map((_, i) => {
                    const icons = ["🤖", "🧠", "💻", "⚡", "🛰️", "🌐", "🦾"];
                    return (
                      <span 
                        key={i} 
                        className="text-4xl md:text-6xl m-2 md:m-4 opacity-90"
                        style={{ 
                          transform: `rotate(${Math.random() * 360}deg) scale(${0.7 + Math.random() * 0.6})`,
                        }}
                      >
                        {icons[i % icons.length]}
                      </span>
                    )
                  })}
                </div>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
