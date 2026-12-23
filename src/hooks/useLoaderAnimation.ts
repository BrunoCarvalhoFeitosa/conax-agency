
"use client";

import { useLayoutEffect, RefObject } from "react";
import gsap from "gsap";

export function useLoaderAnimation(loaderRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const loader = loaderRef.current;

    if (!loader) return;

    const ctx = gsap.context(() => {
      const letters = loader.querySelectorAll(
        "[data-loader-letter]"
      );

      const registered = loader.querySelector(
        "[data-loader-registered]"
      );

      const borders = loader.querySelectorAll(
        "[data-loader-border]"
      );

      const curtainPanels = loader.querySelectorAll(
        "[data-curtain-panel]"
      );

      gsap.set(letters, {
        yPercent: 110,
        opacity: 0,
      });

      gsap.set(registered, {
        yPercent: 110,
        opacity: 0,
      });

      gsap.set(borders, {
        scaleY: 0,
        opacity: 1,
        transformOrigin: "top",
      });

      gsap.set(curtainPanels, {
        scaleX: 1,
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline.to(letters, {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.12,
        ease: "power4.out",
      });

      timeline.to(
        registered,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power4.out",
        },
        "-=0.1"
      );

      timeline.to(
        borders,
        {
          scaleY: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: "power2.inOut",
        },
        "+=0.2"
      );

      timeline.to(
        letters,
        {
          yPercent: -110,
          opacity: 0,
          duration: 0.45,
          stagger: 0.09,
          ease: "power3.in",
        },
        "+=0.3"
      );

      timeline.to(
        registered,
        {
          yPercent: -110,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
        },
        "-=0.15"
      );

      timeline.to(
        borders,
        {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        },
        "-=0.1"
      );

      timeline.to(
        curtainPanels,
        {
          scaleX: 0,
          duration: 1.8,
          stagger: 0.15,
          ease: "power3.inOut",
          transformOrigin: (index) => index === 0 ? "right center" : "left center",
        },
        "+=0.15"
      );

      timeline.set(loader, {
        autoAlpha: 0,
        pointerEvents: "none",
      });

    }, loader);

    return () => {
      ctx.revert();
    };
  }, [loaderRef]);
}
