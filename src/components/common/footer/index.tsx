
"use client";

import Link from "next/link";

const Footer = () => {

  return (
    <footer
      id="footer-section"
      className="relative pt-10 pb-24 md:pb-36 lg:pb-48 xl:pb-68 w-full border-t border-white/20 overflow-hidden bg-[#111]"
    >
      <div className="container mx-auto flex flex-col gap-8 px-5 py-10 sm:gap-10 sm:px-10 lg:justify-between lg:gap-8 lg:px-12 xl:px-20">
        <div className="relative flex flex-col md:flex-row gap-14 md:gap-20 lg:gap-40 xl:gap-40 z-1">
          <div className="flex flex-col gap-5">
            <h6 className="font-inter-tight text-xl xl:text-2xl tracking-tighter text-white">
              Let's talk
            </h6>
            <div className="flex flex-col gap-3">
              <Link
                href="tel:+1(213)555-0198"
                className="group relative md:text-2xl xl:text-4xl tracking-tighter text-white"
              >
                +1 (213) 555-0198
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-700 group-hover:w-full" />
              </Link>
              <Link
                href="mailto:hello@conax.studio?subject=Contact%20Conax%20Now"
                className="group relative md:text-2xl xl:text-4xl tracking-tighter text-white"
              >
                hello@conax.studio
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-700 group-hover:w-full" />
              </Link>
            </div>
            <div className="flex flex-col">
              <p className="font-inter-tight text-sm tracking-tighter text-white">
                Based in
              </p>
              <p className="font-inter-tight text-sm tracking-tighter text-white">
                Los Angeles, CA
              </p>
            </div>
          </div>
          <div className="flex-1 grid md:grid-cols-3 gap-10 md:gap-0">
            <div className="flex flex-col">
              <p className="mb-3 font-inter-tight text-xs font-bold uppercase text-zinc-500">
                Navigation
              </p>
              <ul className="flex flex-col gap-2">
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  About
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Blog
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Works
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Services
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Licenses
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <p className="mb-3 font-inter-tight text-xs font-bold uppercase text-zinc-500">
                Institutional
              </p>
              <ul className="flex flex-col gap-2">
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Terms
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Privacy
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Cookies
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Location
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Guarantee
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <p className="mb-3 font-inter-tight text-xs font-bold uppercase text-zinc-500">
                Social
              </p>
              <ul className="flex flex-col gap-2">
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  X
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Dribble
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  LinkedIn
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  YouTube
                </li>
                <li className="font-inter-tight text-sm tracking-tighter text-white transition-colors duration-500 hover:text-zinc-500 cursor-pointer">
                  Instagram
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 -translate-y-8 md:-translate-y-13 lg:-translate-y-18 xl:-translate-y-24 flex justify-center items-start select-none">
          <h6 className="font-inter-tight text-[32vw] lg:text-[32vw] xl:text-[33vw] 2xl:text-[22vw] tracking-tighter leading-0 text-zinc-800">
            Conax
          </h6>
          <sup className="-translate-y-7 md:-translate-y-12 lg:-translate-y-16 xl:-translate-y-20 font-inter-tight md:text-[7vw] xl:text-[5vw] tracking-tighter text-zinc-800">
            ®
          </sup>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
