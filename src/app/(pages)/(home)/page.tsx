
"use client";

import { useRef } from "react";
import { useHomeAnimations } from "@/hooks/useHomeAnimations";

import HomeHeroSection from "@/components/sections/home/hero";
import AboutSection from "@/components/sections/home/about";
import OurApproachSection from "@/components/sections/home/our-approach";
import WhyUsSection from "@/components/sections/home/why-us";
import NumberSection from "@/components/sections/home/numbers";
import WhatWeDoSection from "@/components/sections/home/what-we-do";

const HomePage = () => {
  const sequenceRef = useRef<HTMLDivElement>(null);

  useHomeAnimations(sequenceRef);

  return (
    <main>
      <div
        ref={sequenceRef}
        id="home-sequence"
      >
        <HomeHeroSection />
        <AboutSection />
        <OurApproachSection />
        <WhyUsSection />
        <NumberSection />
        <WhatWeDoSection />
      </div>
    </main>
  );
};

export default HomePage;
