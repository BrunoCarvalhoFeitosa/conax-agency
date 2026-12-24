
"use client";

import { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { faqItems } from "@/lib/data";

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      contentRefs.current.forEach((content, i) => {
        if (!content) return;

        const isOpen = activeIndex === i;
        const icon = iconRefs.current[i];
        const text = textRefs.current[i];

        gsap.to(content, {
          height: isOpen ? "auto" : 0,
          duration: 0.7,
          ease: "power3.inOut",
          overwrite: true,
        });

        if (text) {
          gsap.to(text, {
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : -15,
            duration: 0.5,
            ease: "power2.out",
            overwrite: true,
          });
        }

        if (icon) {
          gsap.to(icon, {
            rotation: isOpen ? 0 : 90,
            scaleX: isOpen ? 0 : 1,
            duration: 0.5,
            ease: "power3.inOut",
            overwrite: true,
          });
        }
      });
    });

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section
      data-faq-section
      id="section-faq"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 py-10 sm:gap-10 sm:px-10 lg:justify-between lg:gap-8 lg:px-12 xl:px-20">
        <div className="flex flex-col">
          <h2 className="font-inter-tight text-sm tracking-tighter text-white sm:text-base">
            Our FAQs
          </h2>
          <h3 className="mt-2 max-w-full font-inter-tight text-[clamp(2rem,6.4vw,8rem)] leading-[0.9] tracking-tighter text-white lg:mt-0 lg:text-8xl">
            Frequently Questions
          </h3>
        </div>
        <div>
          <p className="max-w-sm text-sm tracking-tighter text-white">
            Important questions and answers that frequently come up among our clients. We hope this section helps address any questions you may have.
          </p>
        </div>
        <div className="relative md:mt-6 grid md:grid-cols-5 md:-translate-x-2 lg:-translate-x-2.5 xl:-translate-x-4 2xl:-translate-x-13.5 z-3">
          <div className="hidden md:block md:col-span-2" />
          <div className="relative md:col-span-3 z-3">
            {faqItems.map((item, i) => {
              const isOpen = activeIndex === i;

              return (
                <div
                  key={i}
                  className={`relative md:border-l-0 border-x border-b border-white/20 bg-black z-3 ${
                    i === 0 ? "border-t" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() =>
                      setActiveIndex(isOpen ? null : i)
                    }
                    className="flex w-full items-center justify-between gap-6 px-4 py-8 text-left text-white cursor-pointer"
                  >
                    <span className="font-inter-tight text-lg tracking-tighter text-white">
                      {item.question}
                    </span>
                    <span className="relative flex w-6 h-6 shrink-0 items-center justify-center">
                      <span className="absolute w-6 h-0.5 bg-white" />
                      <span
                        ref={(el) => {
                          iconRefs.current[i] = el;
                        }}
                        className="absolute w-6 h-0.5 origin-center bg-white"
                      />
                    </span>
                  </button>
                  <div
                    ref={(el) => {
                      contentRefs.current[i] = el;
                    }}
                    id={`faq-answer-${i}`}
                    className="h-0 overflow-hidden"
                  >
                    <div
                      ref={(el) => {textRefs.current[i] = el;}}
                      className="px-4 pb-8 text-sm tracking-tighter text-zinc-400"
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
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
    </section>
  );
};

export default FaqSection;
