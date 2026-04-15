import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { WhatIsSkillverse } from "@/components/WhatIsSkillverse";
import { Benefits } from "@/components/Benefits";
import { Proof } from "@/components/Proof";
import { TargetUsers } from "@/components/TargetUsers";
import { Founders } from "@/components/Founders";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-accent/20">
      <Navbar />
      <Hero />
      <Problem />
      <WhatIsSkillverse />
      <Benefits />
      <Proof />
      <TargetUsers />
      <Founders />
      <CTA />
      <Footer />
    </main>
  );
}
  
