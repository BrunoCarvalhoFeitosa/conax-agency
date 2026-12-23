
"use client";

import Link from "next/link";
import ArrowIcon from "@/components/ui/icons/arrow";

const HeaderNavigation = () => {
  return (
    <div
      data-header-navigation
      className="relative z-10 w-full"
    >
      <div className="relative">
        <div className="container mx-auto flex justify-between px-5 lg:px-12 xl:px-20 py-5">
          <div>
            <Link href="/">
              <div className="flex items-center">
                {"Conax".split("").map((letter, index) => (
                  <span
                    key={index}
                    data-loader-letter
                    className="font-inter-tight text-2xl tracking-tighter"
                  >
                    {letter}
                  </span>
                ))}
                <span
                  data-loader-registered
                  className="relative -top-2 font-inter-tight text-lg tracking-tighter"
                >
                  ®
                </span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex flex-1 justify-between md:px-22 xl:px-56">
            <div className="flex flex-col">
              <span className="text-xs tracking-tighter text-white">
                Base in
              </span>
              <span className="text-xs tracking-tighter text-white">
                Los Angeles, CA
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs tracking-tighter text-white">
                <Link href="tel:+1(213)555-0198">
                  +1 (213) 555-0198
                </Link>
              </span>
              <span className="text-xs tracking-tighter text-white">
                <Link href="mailto:hello@conax.studio?subject=Contact%40Conax%20Now!">
                  hello@conax.studio
                </Link>
              </span>
            </div>
            <div className="flex gap-1">
              <span className="text-xs tracking-tighter text-white">
                <Link href="/">
                  Portfólio
                </Link>
              </span>
              <span className="text-xs tracking-tighter text-white">
                <ArrowIcon
                  width="12"
                  height="12"
                  fill="#FFF"
                />
              </span>
            </div>
          </div>
          <div>
            <button
              type="button"
              data-menu-toggle
              aria-label="Abrir menu"
              aria-expanded="false"
              className="relative h-6 w-5 cursor-pointer"
            >
              <span
                data-menu-line
                className="absolute left-0 top-1.75 h-px w-5 bg-white"
              />
              <span
                data-menu-line
                className="absolute left-0 top-3.75 h-px w-3 bg-white"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
