
"use client";

import QuoteIcon from "@/components/ui/icons/quote";
import Image from "next/image";

const aboutText = "We help ambitious teams build brands, interfaces, and websites that earn attention. From identity to launch, every detail is crafted to make your business look confident and perform better.";

const AboutSection = () => {
  return (
    <section
      data-about-section
      id="section-about"
      className="w-full"
    >
      <div className="relative w-full bg-black">
        <div className="container mx-auto flex flex-col items-center justify-between gap-12 px-6 pt-20 pb-20 lb:pb-0 lg:pt-64 sm:px-10 lg:flex-row lg:gap-52 lg:px-12 xl:px-20">
          <div className="order-2 lg:order-1 flex flex-col gap-y-4 lg:w-72 lg:shrink-0">
            <div className="relative z-3 overflow-hidden">
              <Image
                src="/images/home/about/image-about-us.webp"
                width={300}
                height={300}
                alt="About us"
                className="w-full cursor-zoom-in transition-transform duration-500 hover:scale-125"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex flex-col items-end">
                <span className="font-inter-tight text-lg tracking-tighter text-white">
                  Since 2020
                </span>
                <p className="text-end text-sm tracking-tighter text-white">
                  We bridge the gap between technology and
                  intuitive human experience through high-end
                  design and strategic engineering.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 min-w-0 flex-1 lg:-translate-y-32">
            <div className="mb-16 flex flex-col gap-5">
              <h2 className="bg-[#E24A01] px-3 font-inter-tight text-5xl md:text-7xl xl:text-8xl uppercase tracking-tighter text-white">
                About
              </h2>
              <p
                data-about-text
                className="wrap-break-word font-inter-tight text-lg md:text-2xl xl:text-5xl tracking-tighter text-white"
              >
                {aboutText.split("").map((char, index) => (
                  <span
                    key={index}
                    data-about-char
                    className="inline-block"
                    style={{
                      color: "rgba(255, 255, 255, 0.2)",
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </p>
            </div>
            <div>
              <QuoteIcon width="150" height="140" fill="#FFF" />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 z-2 grid h-full w-full grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-full w-full border-r border-white/20 first:border-l"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
