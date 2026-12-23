"use client"

import Image from "next/image";
import { numberItems } from "@/lib/data";

const NumberSection = () => {
  return (
    <section
      data-number-section
      id="section-results"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 sm:px-10 lg:px-12 xl:px-20 lg:py-20 sm:gap-10 lg:justify-between lg:gap-12">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
           Our results
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2.5rem,7vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            Numbers that speak
          </h3>
          <p className="mt-5 max-w-md tracking-tighter text-white">
            Our impact resonates
            across adiverse spectrum of global
            industries, where we empower ambitious
            brands to shatter their growth ceilings.
          </p>
        </div>
        <div className="flex flex-col xl:flex-row gap-12 xl:gap-0">
          <div className="xl:w-md flex flex-col justify-between">
            <div className="flex flex-col">
              <h4 className="mb-6 font-inter-tight md:text-4xl">
                Over 23K+ clients
              </h4>
              <ul className="group relative flex items-center gap z-3">
                <li className="size-17 rounded-full overflow-hidden transition-transform duration-500 group-hover:translate-x-[200%]">
                  <Image
                    src="/images/home/numbers/image-numbers-testimonial-01.webp"
                    width={120}
                    height={120}
                    alt="People testimonial"
                    className="transition-transform duration-500 hover:scale-125 cursor-zoom-in"
                  />
                </li>
                <li className="relative size-17 rounded-full overflow-hidden z-1">
                  <Image
                    src="/images/home/numbers/image-numbers-testimonial-02.webp"
                    width={120}
                    height={120}
                    alt="People testimonial"
                    className="transition-all duration-500 animate-pulse [animation-duration:3s] hover:animate-none hover:scale-125 cursor-zoom-in"
                  />
                </li>
                <li className="size-17 rounded-full overflow-hidden transition-transform duration-500 group-hover:-translate-x-[200%]">
                  <Image
                    src="/images/home/numbers/image-numbers-testimonial-03.webp"
                    width={120}
                    height={120}
                    alt="People testimonial"
                    className="transition-transform duration-500 hover:scale-125 cursor-zoom-in"
                  />
                </li>
                <li className="-translate-x-3 size-17 flex justify-center items-center font-inter-tight text-xl font-bold text-white rounded-full overflow-hidden transition-transform duration-500 bg-[#FF3416]">
                  +23K
                </li>
              </ul>
            </div>
            <div>
              <h5 className="mt-2 md:text-lg xl:text-3xl tracking-tighter text-white">
                Ready to be our next success story?
              </h5>
            </div>
          </div>
          <div className="relative w-full flex flex-col md:flex-row gap-4 z-3">
            {numberItems.map((item, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col justify-center gap-4"
              >
                <div className="p-6 flex items-center justify-between bg-zinc-800 rounded-lg">
                  <span className="text-4xl tracking-tighter text-white">
                    {item.value}
                  </span>
                  <span className="text-lg font-medium tracking-tighter text-zinc-500">
                    {item.index}
                  </span>
                </div>
                <div className="p-6 bg-zinc-800 rounded-lg">
                  <h5 className="mb-4 font-inter-tight text-xl lg:text-lg xl:text-2xl text-end text-white">
                    {item.title}
                  </h5>
                  <p className="text-sm text-end tracking-tighter text-white">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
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
}

export default NumberSection;
