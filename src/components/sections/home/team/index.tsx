"use client";

import Image from "next/image";
import { teamItems, teamServiceItems } from "@/lib/data";

const TeamSection = () => {
  return (
    <section
      data-team-section
      id="section-team"
      className="relative w-full overflow-hidden bg-zinc-100"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 sm:gap-10 py-20 sm:px-10 lg:px-12 xl:px-20 lg:justify-between lg:gap-8">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-black sm:text-base">
            Our Team
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2.5rem,7vw,8rem)] leading-[0.9] tracking-tighter text-black lg:mt-0 lg:text-8xl">
            The minds behind pixels
          </h3>
        </div>
        <div className="pb-6">
          <p className="max-w-sm tracking-tighter text-black">
            A diverse team of designers, developers, 
            and strategists obsessed with
            perfection. Our time is obsessed with 
            delivering minimalist projects that convert.
          </p>
        </div>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
          <div className="lg:w-55 xl:w-75">
            <div className="w-full">
              <ul className="flex flex-col gap-4 md:gap-3">
                {teamServiceItems.map((item, i) => (
                  <li
                    key={i}
                    className="flex flex-col md:flex-row lg:items-center gap-2 lg:gap-12 transition-transform duration-300 hover:translate-x-3"
                  >
                    <span className="text-sm tracking-tighter text-black">
                     .00{i + 1} {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex-1 grid md:grid-cols-3 gap-3">
            {teamItems.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl cursor-pointer z-3"
              >
                <div className="overflow-hidden">
                  <Image
                    src={item.image}
                    width={300}
                    height={300}
                    alt="Chloe"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-white">
                  <div className="lg:translate-y-17 xl:translate-y-16 p-4 lg:p-2 h-full flex items-end gap-2 transition-transform duration-700 group-hover:translate-y-0">
                    <div className="w-px h-26 bg-white" />
                    <div>
                      <p className="font-inter-tight tracking-tighter text-lg text-black">
                        {item.name}
                      </p>
                      <p className="text-xs tracking-tighter text-black">
                        {item.job}
                      </p>
                      <p className="my-3 text-[10px] text-black">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="relative bg-zinc-200 rounded-xl z-3">
              <div className="p-12 md:p-5 h-full flex flex-col justify-between items-center gap-10">
                <div className="flex justify-center">
                  <ul className="group translate-x-1 relative flex justify-center items-center gap z-3">
                    <li className="size-16 md:size-11 xl:size-14 rounded-full overflow-hidden transition-transform duration-500 group-hover:translate-x-[200%]">
                      <Image
                        src="/images/home/team/image-team-people-01.webp"
                        width={120}
                        height={120}
                        alt="People testimonial"
                        className="transition-transform duration-500 hover:scale-125 cursor-zoom-in"
                      />
                    </li>
                    <li className="relative size-16 md:size-11 xl:size-14 rounded-full overflow-hidden z-1">
                      <Image
                        src="/images/home/team/image-team-people-02.webp"
                        width={120}
                        height={120}
                        alt="People testimonial"
                        className="transition-all duration-500 animate-pulse [animation-duration:3s] hover:animate-none hover:scale-125 cursor-zoom-in"
                      />
                    </li>
                    <li className="size-16 md:size-11 xl:size-14 rounded-full overflow-hidden transition-transform duration-500 group-hover:-translate-x-[200%]">
                      <Image
                        src="/images/home/team/image-team-people-03.webp"
                        width={120}
                        height={120}
                        alt="People testimonial"
                        className="transition-transform duration-500 hover:scale-125 cursor-zoom-in"
                      />
                    </li>
                    <li className="-translate-x-2 size-16 md:size-11 xl:size-14 flex justify-center items-center font-inter-tight text-base font-bold text-white rounded-full overflow-hidden transition-transform duration-500 bg-black">
                      50+
                    </li>
                  </ul>
                </div>
                <p className="font-inter-tight tracking-tighter text-2xl md:text-xl xl:text-2xl text-black">
                  View members behind
                </p>
                <div className="w-full">
                  <button
                    className="py-3 w-full bg-black rounded-full transition-colors duration-300 hover:bg-[#E24A01] cursor-pointer"
                  >
                    View all members
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 h-full w-full grid grid-cols-5 z-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-full w-full border-r border-black/20 first:border-l"
          />
        ))}
      </div>
    </section>
  );
}

export default TeamSection;
