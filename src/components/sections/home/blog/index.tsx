"use client";

import { blogItems } from "@/lib/data";
import Image from "next/image";

const BlogSection = () => {
  return (
    <section
      data-blog-section
      id="section-blog"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 sm:gap-10 py-20 sm:px-10 lg:px-12 xl:px-20 lg:justify-between lg:gap-8">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
            Our blog
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2rem,6.4vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            The Best Blogs
          </h3>
        </div>
        <div className="pb-6">
          <p className="max-w-sm text-sm tracking-tighter text-white">
            Learn more about our process for ideation, creation, branding, and product development—which encompasses applications, websites, and logo design.
          </p>
        </div>
        <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8 lg:gap-6 z-3">
          {blogItems.map((item, i) => (
            <article
              key={i}
              className="flex flex-col gap-4 md:even:mt-32"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="size-16 rounded-full overflow-hidden">
                    <Image
                      src={item.picture}
                      width={120}
                      height={120}
                      alt={item.title}
                      className="transition-transform duration-300 hover:scale-125"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-base tracking-tighter text-white">
                      {item.name}
                    </p>
                    <p className="text-sm tracking-tighter text-zinc-500">
                      Editor
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col lg:items-end gap-2">
                <div className="w-full overflow-hidden">
                  <Image
                    src={item.image}
                    width={400}
                    height={400}
                    alt={item.title}
                    className="w-full transition-all duration-300 hover:brightness-75 hover:scale-110"
                  />
                </div>
                <span className="text-xs tracking-tighter text-end text-white">
                  {item.date}
                </span>
                <p className="pl-10 text-sm tracking-tighter text-end text-white">
                  {item.title}
                </p>
              </div>
            </article>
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

export default BlogSection;
