
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Image from "next/image";
import YearIcon from "@/components/ui/icons/year";
import { heroShowreelItems } from "@/lib/data";

const HomeHeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const backgroundImageRef = useRef<HTMLImageElement>(null);
  const showreelImageRef = useRef<HTMLImageElement>(null);
  const activeItem = heroShowreelItems[activeIndex];


  useEffect(() => {
    const section = sectionRef.current;
    const image = backgroundImageRef.current;

    if (!section || !image) return;

    const ctx = gsap.context(() => {
      gsap.set(image, {
        scale: 1.05,
        transformOrigin: "center center",
      });

      const moveX = gsap.quickTo(image, "x", {
        duration: 1.4,
        ease: "power3.out",
      });

      const moveY = gsap.quickTo(image, "y", {
        duration: 1.4,
        ease: "power3.out",
      });

      const handleMouseMove = (event: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (event.clientY - rect.top) / rect.height - 0.5;

        moveX(mouseX * -65);
        moveY(mouseY * -50);
      };

      const handleMouseLeave = () => {
        moveX(0);
        moveY(0);
      };

      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  const handleShowreelChange = (index: number) => {
    if (index === activeIndex) return;

    const image = showreelImageRef.current;

    if (!image) {
      setActiveIndex(index);
      return;
    }

    gsap.to(image, {
      autoAlpha: 0,
      scale: 1.05,
      duration: 0.25,
      ease: "power2.in",

      onComplete: () => {
        setActiveIndex(index);

        gsap.fromTo(
          image,
          {
            autoAlpha: 0,
            scale: 1.05,
          },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          }
        );
      },
    });
  };

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      data-hero-section
      className="relative h-screen lg:h-260 2xl:h-405 w-full overflow-hidden bg-amber-700"
    >
      <div className="absolute top-38 z-3 w-full">
        <div className="container mx-auto flex justify-between px-5 py-5 lg:px-12 xl:px-20">
          <div className="flex flex-col">
            <div
              data-hero-title
              className="flex flex-col will-change-transform"
            >
              <h2 className="font-inter-tight text-5xl tracking-tighter text-white md:text-7xl 2xl:text-8xl">
                Bold
              </h2>
              <h2 className="font-inter-tight text-5xl tracking-tighter text-white md:text-7xl 2xl:text-8xl">
                Premier
              </h2>
            </div>
            <div
              data-hero-year
              className="mt-10 overflow-hidden will-change-transform"
            >
              <YearIcon
                width="30vw"
                height="auto"
                fill="#FFFFFF55"
              />
            </div>
          </div>
          <div className="mt-25 flex flex-col gap-8 xl:mt-0 2xl:mt-64">
            <div
              data-hero-showreel
              className="relative h-30 w-40 md:h-50 md:w-60 overflow-hidden rounded-xl shadow-2xl will-change-transform"
            >
              <Image
                ref={showreelImageRef}
                src={activeItem.image}
                width={220}
                height={220}
                alt={activeItem.title}
                className="h-full w-full object-cover saturate-200"
              />
            </div>
            <ul
              data-hero-list
              className="flex flex-col gap-y-2 will-change-transform"
            >
              {heroShowreelItems.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <li
                    key={item.title}
                    onClick={() => handleShowreelChange(index)}
                    className={cn(
                      "even:translate-x-3 cursor-pointer font-inter-tight text-3xl tracking-tighter text-white transition-opacity duration-500",
                      isActive ? "opacity-100" : "opacity-50"
                    )}
                  >
                    [{item.title}]
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-1 animate-pulse [animation-duration:5s]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            ref={backgroundImageRef}
            src="/images/home/hero/image-hero.webp"
            width={2000}
            height={1730}
            alt="Imagem"
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-0 z-2 grid h-full w-full grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-full w-full border-r border-white/20 first:border-l"
          />
        ))}
      </div>
    </section>
  );
};

export default HomeHeroSection;
