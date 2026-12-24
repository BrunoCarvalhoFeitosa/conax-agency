"use client";

import { pricingPlansItems } from "@/lib/data";

const PricingPlansSection = () => {
  return (
    <section
      data-pricing-plans-section
      id="section-prices"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 sm:gap-10 py-10 sm:px-10 lg:px-12 xl:px-20 lg:justify-between lg:gap-8">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
            Our price
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2rem,6.4vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            Pricing Plans
          </h3>
        </div>
        <div className="mt-5 max-w-md">
          <p className="tracking-tighter text-white">
            Our pricing is competitive, and what sets us apart is the genuine pleasure we take in meeting and exceeding your expectations—whether they are modest or go well beyond what might be anticipated.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-4">
          {pricingPlansItems.map((item, i) => (
            <div
              key={i}
              className="flex-1 flex flex-col gap-4"
            >
              <div className="relative w-full z-3">
                <button className="py-3 w-full bg-white rounded-lg font-inter-tight tracking-tighter text-xl text-black transition-colors duration-300 hover:bg-[#E24A01] hover:text-white cursor-pointer">
                  {item.buttonText}
                </button>
              </div>
              <div className="py-12 px-6 w-full h-full rounded-lg bg-white">
                <div className="pb-4 flex">
                  <div className="flex-1 flex flex-col gap-8">
                    <h5 className="font-inter-tight text-3xl md:text-2xl lg:text-4xl xl:text-5xl font-medium tracking-tighter text-black">
                      {item.title}
                    </h5>
                    <p className="max-w-md text-sm tracking-tighter text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                  <div className="lg:w-20 text-lg font-medium text-end text-black">
                    {item.index}
                  </div>
                </div>
                <div className="py-4 w-full border-t border-zinc-200 bg-white">
                  <div className="flex-1 flex flex-col gap-2">
                    <h5 className="text-base font-medium tracking-tighter text-black">
                      Included
                    </h5>
                    <ul className="ml-3">
                      {item.included.map((include, i) => (
                        <li
                          key={i}
                          className="list-disc text-sm tracking-tighter text-black"
                        >
                          {include}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="py-4 flex flex-col items-center">
                  <p className="text-sm tracking-tighter text-black">
                    Starting at
                  </p>
                  <p className="mb-4 font-inter-tight text-7xl font-medium tracking-tighter text-black">
                    {item.price}
                  </p>
                  <button
                    type="button"
                    className="py-1.5 px-5 outline-none rounded-full bg-black font-inter-tight text-lg tracking-tighter text-white transition-colors duration-300 hover:bg-[#E24A01] cursor-pointer"
                  >
                    Get started
                  </button>
                </div>
              </div>
            </div>
          ))}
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

export default PricingPlansSection;
