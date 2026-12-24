
"use client";

import { ourServicesItems } from "@/lib/data";
import Image from "next/image";

const WhatWeDoSection = () => {
  return (
    <section
      data-what-we-do-section
      id="section-what-we-do"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 sm:gap-10 py-10 sm:px-10 lg:px-12 xl:px-20 lg:justify-between lg:gap-8">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
            Our Services
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2rem,6.4vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            What We Do
          </h3>
        </div>
        <div className="lg:mt-12 relative z-30 bg-[#0F0F0F]">
          <ul className="flex flex-col">
            {ourServicesItems.map((item, i) => (
              <li
                key={item.id}
                data-service-card
                className="py-10 pr-5 w-full border-t border-zinc-700"
              >
                <div
                  data-service-header
                  className="px-5 flex justify-between items-center"
                >
                  <span
                    data-service-number
                    className="lg:w-40 font-inter-tight text-2xl md:text-5xl tracking-tighter text-white"
                  >
                    {item.id}
                  </span>
                  <div className="flex-1 flex items-center flex-col">
                    <h5 className="font-inter-tight text-2xl md:text-5xl tracking-tighter text-white">
                      {item.category}
                    </h5>
                  </div>
                  <div className="lg:w-40 flex justify-end">
                    <button
                      type="button"
                      data-service-toggle
                      data-service-index={i}
                      aria-label={`${
                        i === 0 ? "Close" : "Open"
                      } ${item.category}`}
                      aria-expanded={i === 0}
                      className="relative size-12 flex justify-center items-center py-2 px-3 outline-none cursor-pointer"
                    >
                      <div
                        data-service-icon-line
                        className="absolute left-3 top-1/2 w-7 h-0.5 bg-white -translate-y-1/2"
                      />
                      <div
                        data-service-icon-line
                        className="absolute left-3 top-1/2 w-7 h-0.5 bg-white -translate-y-1/2 rotate-90"
                      />
                    </button>
                  </div>
                </div>
                <div
                  data-service-content
                  className="px-5 lg:ml-40 lg:mr-40"
                >
                  <div className="mt-12 flex flex-col md:flex-row gap-4">
                    {item.images.map((picture, imageIndex) => (
                      <div
                        key={`${item.id}-${imageIndex}`}
                        className="w-65 h-55 overflow-hidden shadow-zinc-900 shadow-2xl"
                      >
                        <Image
                          src={picture.image}
                          width={220}
                          height={80}
                          alt={picture.alt}
                          className="w-full h-full rounded-lg object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="my-5">
                    <p className="text-sm tracking-tighter text-white">
                      {item.text}
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <span className="-ml-1 mb-2 text-sm tracking-tighter text-white">
                      Categories
                    </span>
                    <ul className="-ml-2 flex flex-col md:flex-row md:items-center gap-1">
                      {item.categories.map((category, index) => (
                        <li
                          key={index}
                          className="py-2 px-4 w-fit bg-[#1C1C1C] rounded-full text-[10px] md:text-xs uppercase tracking-tighter text-white"
                        >
                          {category}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 h-full w-full grid grid-cols-5 z-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-full w-full border-r border-white/20 first:border-l"
          />
        ))}
      </div>
    </section>
  );
};

export default WhatWeDoSection;
