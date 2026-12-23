
"use client";

import { useLayoutEffect, RefObject } from "react";
import gsap from "gsap";

export function useTopBarAnimation(
  containerRef: RefObject<HTMLDivElement | null>
) {
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(
        "[data-topbar-item]"
      );

      if (!items.length) return;

      gsap.set(items, {
        yPercent: 100,
        autoAlpha: 0,
      });

      gsap.set(items[0], {
        yPercent: 0,
        autoAlpha: 1,
      });

      if (items.length === 1) return;

      const timeline = gsap.timeline({
        repeat: -1,
      });

      items.forEach((item, index) => {
        const nextItem = items[(index + 1) % items.length];

        timeline.to({}, {
          duration: 10,
        });

        timeline.to(
          item,
          {
            yPercent: -100,
            autoAlpha: 0,
            duration: 0.5,
            ease: "power3.inOut",
          }
        );

        timeline.fromTo(
          nextItem,
          {
            yPercent: 100,
            autoAlpha: 0,
          },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: "power3.inOut",
            immediateRender: false,
          },
          "<"
        );
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef]);
}
