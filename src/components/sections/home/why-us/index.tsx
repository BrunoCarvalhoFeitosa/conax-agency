
"use client";

import ArrowUpIcon from "@/components/ui/icons/arrow-up";
import { whyUsItems } from "@/lib/data";
import Image from "next/image";

const chartBars = [
  { height: "40%", color: "bg-black" },
  { height: "50%", color: "bg-amber-500" },
  { height: "80%", color: "bg-black" },
  { height: "60%", color: "bg-amber-500" },
  { height: "100%", color: "bg-[#E24A01]" },
  { height: "80%", color: "bg-black" },
  { height: "80%", color: "bg-[#E24A01]" },
  { height: "90%", color: "bg-amber-500" },
  { height: "65%", color: "bg-black" },
  { height: "85%", color: "bg-[#E24A01]" },
  { height: "59%", color: "bg-black" },
];

const WhyUsSection = () => {
  return (
    <section
      data-why-us-section
      id="section-why-us"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 pb-12 pt-16 sm:gap-10 sm:px-10 sm:pb-16 sm:pt-20 lg:justify-between lg:gap-12 lg:px-12 lg:pb-0 lg:pt-32 xl:px-20">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
            Why Choose Us
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2.5rem,7vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            Elevating Your Identity
          </h3>
        </div>
        <div className="pb-6 flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <p className="max-w-sm text-sm tracking-tighter text-white">
              The most ambitious brands partner with 
              us because we take bold approaches in our 
              projects, consistently combining our expertise 
              and skills with the client’s business concept.
            </p>
          </div>
          <div className="flex-1 lg:translate-x-8">
            <ul className="flex flex-col gap-4 md:gap-2">
              {whyUsItems.map((item, i) => (
                <li
                  key={i}
                  className="flex flex-col md:flex-row lg:items-center gap-2 lg:gap-12"
                >
                  <span className="tracking-tighter text-white">
                    {item.number}
                  </span>
                  <span className="tracking-tighter text-white">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-5 lg:flex-row">
          <div className="relative flex min-h-125 flex-1 rounded-lg bg-zinc-900 p-4 sm:min-h-137.5 sm:p-8 z-3">
            <div className="flex min-h-115 w-full flex-col rounded-lg bg-zinc-800 p-4 sm:min-h-117.5 sm:p-8">
              <div className="mb-8 sm:mb-10">
                <h4 className="font-inter-tight text-4xl tracking-tighter text-white sm:text-5xl">
                  Growth
                </h4>
              </div>
              <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mb-8">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <ArrowUpIcon
                      width="24"
                      height="24"
                      stroke="#FFF"
                    />
                    <span className="text-2xl font-bold tracking-tighter text-white">
                      280%
                    </span>
                  </div>
                  <div className="text-sm tracking-tighter text-zinc-400">
                    Conversion growth
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold tracking-tighter text-white">
                    -45%
                  </span>
                  <div className="text-sm tracking-tighter text-zinc-400">
                    Cost reduction
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 min-h-45 flex-1 rounded-lg bg-zinc-700 p-4 sm:p-5">
                <div className="flex min-h-35 w-full flex-1 items-end justify-between gap-2 sm:gap-3">
                  {chartBars.map((bar, i) => (
                    <div
                      key={i}
                      className="flex h-[80%] w-3 shrink-0 items-end overflow-hidden rounded-full bg-zinc-600 sm:w-4"
                    >
                      <div
                        className={`w-full rounded-full ${bar.color}`}
                        style={{ height: bar.height }}
                      />
                    </div>
                  ))}
                </div>
                <div className="hidden xl:flex items-center gap-8">
                  <div className="flex flex-col">
                    <div className="text-lg tracking-tighter">
                      3.5x <span className="text-sm tracking-wide text-zinc-400">ROI</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded-full bg-black" />
                      <span className="text-[8px] 2xl:text-xs tracking-tighter">
                        45% - Cost reduction
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-lg tracking-tighter">
                      280%
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded-full bg-[#E24A01]" />
                      <span className="text-[8px] 2xl:text-xs tracking-tighter">
                        280% - Conversion growth
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-lg tracking-tighter">
                      -45%
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-2 rounded-full bg-amber-500" />
                      <span className="text-[8px] 2xl:text-xs tracking-tighter">
                        45% - Cost reduction
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative min-h-125 flex-1 overflow-hidden rounded-2xl bg-[#E24A01] lg:min-h-137.5 z-3">
            <Image
              src="/images/home/why-us/image-why-us.webp"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Why choose us"
              className="cursor-zoom-in object-cover transition-transform duration-500 hover:scale-125 hover:animate-none animate-pulse [animation-duration:5s]"
            />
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
};

export default WhyUsSection;
