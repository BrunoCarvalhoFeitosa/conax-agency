
"use client";

import { useRef } from "react";
import { useLoaderAnimation } from "@/hooks/useLoaderAnimation";

const Loader = () => {
  const loaderRef = useRef<HTMLDivElement>(null);

  useLoaderAnimation(loaderRef);

  return (
    <div
      ref={loaderRef}
      data-loader
      className="fixed inset-0 overflow-hidden bg-transparent text-white z-9999"
    >
      <div
        data-curtain
        className="absolute inset-0 z-10 grid grid-cols-3"
      >
        <div
          data-curtain-panel
          className="relative -mr-0.5 h-full w-[calc(100%+2px)] bg-black will-change-transform"
        />
        <div
          data-curtain-panel
          className="relative -mr-0.5 h-full w-[calc(100%+2px)] bg-black will-change-transform"
        />
        <div
          data-curtain-panel
          className="relative h-full w-[calc(100%+2px)] bg-black will-change-transform"
        />
      </div>
      <div
        data-loader-content
        className="pointer-events-none relative z-20 container mx-auto grid h-full grid-cols-3 py-10"
      >
        <div className="relative h-full p-3" />
        <div className="flex h-full items-center justify-center p-3">
          <div className="flex items-center">
            {"Conax".split("").map((letter, index) => (
              <span
                key={index}
                data-loader-letter
                className="font-inter-tight text-5xl tracking-tighter"
              >
                {letter}
              </span>
            ))}
            <span
              data-loader-registered
              className="relative -top-3 font-inter-tight text-2xl tracking-tighter"
            >
              ®
            </span>
          </div>
        </div>
        <div className="relative h-full p-3" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-30">
        <div className="container mx-auto grid h-full grid-cols-3">
          <div className="relative">
            <div
              data-loader-border
              className="absolute right-0 top-0 h-full w-px origin-top scale-y-0 bg-[#333]"
            />
          </div>
          <div className="relative">
            <div
              data-loader-border
              className="absolute right-0 top-0 h-full w-px origin-top scale-y-0 bg-[#333]"
            />
          </div>
          <div />
        </div>
      </div>
    </div>
  );
};

export default Loader;
