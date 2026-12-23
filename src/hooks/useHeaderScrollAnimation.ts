
"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useHeaderScrollAnimation = (
  headerRef: RefObject<HTMLElement | null>,
  topbarRef: RefObject<HTMLDivElement | null>,
  navigationRef: RefObject<HTMLDivElement | null>,
  menuRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    const header = headerRef.current;
    const topbar = topbarRef.current;
    const navigation = navigationRef.current;
    const menu = menuRef.current;

    if (!header || !topbar || !navigation || !menu) return;

    const background = navigation.querySelector<HTMLElement>(
      "[data-header-background]"
    );

    const hero = document.querySelector<HTMLElement>(
      "#section-hero"
    );

    if (!background || !hero) return;

    const ctx = gsap.context(() => {
      const threshold = 80;
      let isHidden = false;

      const isInsideHero = () => {
        return (
          hero.getBoundingClientRect().bottom >
          header.offsetHeight
        );
      };

      const updateBackground = () => {
        gsap.to(background, {
          backgroundColor: isInsideHero() ? "transparent" : "#E24A01",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const showHeader = () => {
        if (!isHidden) return;

        isHidden = false;

        gsap.to(header, {
          yPercent: 0,
          duration: 0.6,
          ease: "power3.inOut",
          overwrite: true,
          onComplete: updateBackground,
        });
      };

      const hideHeader = () => {
        if (isHidden) return;

        isHidden = true;

        gsap.to(background, {
          backgroundColor: "transparent",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });

        window.dispatchEvent(
          new Event("header:close-menu")
        );

        gsap.to(header, {
          yPercent: -100,
          duration: 0.6,
          ease: "power3.inOut",
          overwrite: true,
        });
      };

      gsap.set(header, {
        yPercent: 0,
      });

      gsap.set(background, {
        backgroundColor: isInsideHero()
          ? "transparent"
          : "#E24A01",
      });

      
      ScrollTrigger.create({
        start: threshold,

        onUpdate: (self) => {
          const scroll = self.scroll();

          if (scroll <= 0) {
            showHeader();
            updateBackground();
            return;
          }

          if (self.direction === 1 && scroll > threshold) {
            hideHeader();
            return;
          }

          if (self.direction === -1 && scroll <= threshold) {
            showHeader();
          }
        },
      });

      if (window.scrollY > threshold) {
        isHidden = true;

        gsap.set(header, {
          yPercent: -100,
        });
      }

      const handleResize = () => {
        if (!isHidden) {
          updateBackground();
        }
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, header);

    return () => ctx.revert();
  }, [headerRef, topbarRef, navigationRef, menuRef]);
};
