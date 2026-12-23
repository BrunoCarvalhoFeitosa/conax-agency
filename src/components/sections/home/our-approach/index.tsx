
"use client";

import Image from "next/image";
import BinaryIcon from "@/components/ui/icons/binary";
import CommentIcon from "@/components/ui/icons/comment";
import RocketIcon from "@/components/ui/icons/rocket";
import StarIcon from "@/components/ui/icons/star";

const OurApproachSection = () => {
  return (
    <section
      data-approach-section
      id="section-approach"
      className="relative w-full overflow-hidden bg-zinc-100"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 pb-12 pt-16 sm:gap-10 sm:px-10 sm:pb-16 sm:pt-20 lg:justify-between lg:gap-12 lg:px-12 xl:px-20 lg:pb-0 lg:pt-32">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-black sm:text-base">
            Our Approach
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-tighter text-black lg:mt-0 lg:text-8xl">
            Strategy-First
          </h3>
        </div>
        <div className="flex w-full flex-col gap-8 lg:flex-row lg:gap-10">
          <div className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-0">
            <span className="font-inter-tight text-lg text-end lg:text-left tracking-tighter text-black sm:text-2xl lg:pb-60">
              Our advantages include
            </span>
            <div
              data-approach-card-02
              className="group relative flex w-full min-h-72 lg:max-w-133 flex-col justify-start gap-8 rounded-lg bg-white p-5 sm:p-7 lg:min-h-82 lg:justify-between lg:gap-0 lg:p-8 z-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-full bg-zinc-200 sm:size-12">
                  <CommentIcon width="24" height="24" fill="#000" />
                </div>
                <div className="font-inter-tight text-lg font-medium tracking-tighter text-zinc-500 sm:text-xl">
                  .001
                </div>
              </div>
              <div className="pt-0 sm:pt-2 lg:pt-10 lg:sm:pt-12">
                <div className="mb-3">
                  <ul className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <li key={i}>
                        <StarIcon width="20" height="20" fill="#FF5900" />
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6">
                  <p className="font-medium tracking-tighter text-black">
                    “Conax transformed our outdated platform into a conversion machine.”
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-18 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src="/images/home/our-approach/image-our-approach-testimonial.webp"
                      width={150}
                      height={150}
                      className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-500 group-hover:scale-125"
                      alt="People testimonial"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium leading-none tracking-tighter text-black">
                        5.0/5
                      </span>
                      <ul className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <li key={i}>
                            <StarIcon width="15" height="15" fill="#CCC" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-1 text-sm leading-tight text-black">
                      Christopher - CTO at Amazon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="relative flex flex-col gap-4 lg:gap-0">
              <p className="hidden lg:block px-0 text-sm font-medium leading-relaxed tracking-tighter text-black sm:text-base lg:px-6">
                We don't just "make things pretty." We
                analyze user behavior and market trends
                to build digital products that drive
                measurable growth.
              </p>
              <div
                data-approach-card-01
                className="relative flex w-full min-h-72 lg:max-w-133 flex-col justify-between gap-12 rounded-lg bg-white p-5 sm:p-7 lg:absolute lg:-top-4 lg:min-h-82 lg:gap-0 lg:p-8 z-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-full bg-zinc-200 sm:size-12">
                    <RocketIcon width="24" height="24" fill="#000" />
                  </div>
                  <div className="font-inter-tight text-lg font-medium tracking-tighter text-zinc-500 sm:text-xl">
                    .002
                  </div>
                </div>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <span className="font-inter-tight text-5xl font-bold tracking-tighter text-black sm:text-6xl">
                    120%
                  </span>
                  <div className="font-inter-tight text-lg tracking-tighter text-black sm:text-xl">
                    User Growth
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex lg:justify-center">
          <div
            data-approach-card-03
            className="group relative flex w-full min-h-72 lg:max-w-133 flex-col justify-between overflow-hidden rounded-lg bg-linear-to-t from-white to-[#E24A01] p-5 pb-0 sm:min-h-72 sm:p-7 sm:pb-0 lg:min-h-82 lg:p-8 lg:pb-0 z-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-full bg-white sm:size-12">
                <BinaryIcon width="28" height="28" stroke="#000" />
              </div>
              <div className="font-inter-tight text-lg font-medium tracking-tighter text-black sm:text-xl">
                .003
              </div>
            </div>
            <div className="relative flex min-h-44 pt-7 sm:min-h-52 lg:min-h-56">
              <div className="relative z-1 flex flex-1 flex-col justify-between">
                <div className="flex flex-col">
                  <span className="text-xs tracking-tighter text-white">
                    Features
                  </span>
                  <span className="text-sm tracking-tighter text-black">
                    End-to-end process
                  </span>
                </div>
                <div className="flex flex-col pb-8">
                  <span className="font-inter-tight text-3xl tracking-tighter text-black sm:text-4xl">
                    Product
                  </span>
                  <span className="font-inter-tight text-3xl tracking-tighter text-black sm:text-4xl">
                    Ecosystems
                  </span>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-1 right-0 sm:right-4 md:right-20 xl:right-24 sm:w-1/2 lg:right-16 flex md:h-[130%] lg:h-[150%] w-[48%] lg:w-[70%] items-end justify-end">
                <Image
                  src="/images/home/our-approach/image-our-approach-card.webp"
                  width={300}
                  height={300}
                  className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:-translate-x-5"
                  alt="Product ecosystems"
                />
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
};

export default OurApproachSection;
