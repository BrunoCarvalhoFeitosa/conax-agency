
"use client";

import { useRef } from "react";
import { topbarItems } from "@/lib/data";
import { useTopBarAnimation } from "@/hooks/useTopBarAnimation";

const HeaderTopBar = () => {
  const topbarRef = useRef<HTMLDivElement>(null);

  useTopBarAnimation(topbarRef);

  return (
    <div className="w-full h-7 flex justify-center items-center bg-black">
      <div className="container mx-auto px-10 py-1">
        <div
          ref={topbarRef}
          className="relative flex h-4 items-center justify-center overflow-hidden"
        >
          {topbarItems.map((item, index) => (
            <div
              key={index}
              data-topbar-item
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-[8px] md:text-[10px] tracking-tighter text-white">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeaderTopBar;
