
"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const useHeaderMenuAnimation = (
  headerRef: RefObject<HTMLElement | null>,
  menuRef: RefObject<HTMLDivElement | null>,
  navigationRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    const navigation = navigationRef.current;

    if (!header || !menu || !navigation) return;

    const button = navigation.querySelector<HTMLButtonElement>(
      "[data-menu-toggle]"
    );

    const lines = navigation.querySelectorAll<HTMLElement>(
      "[data-menu-line]"
    );

    const headerNavigation =
      navigation.matches("[data-header-navigation]")
        ? navigation
        : navigation.querySelector<HTMLElement>(
            "[data-header-navigation]"
          );

    if (!button || lines.length !== 2 || !headerNavigation) {
      console.warn(
        "HeaderMenu: elementos de navegação não encontrados."
      );
      return;
    }

    const [lineOne, lineTwo] = Array.from(lines);

    const hero = document.querySelector<HTMLElement>(
      "#section-hero"
    );

    let isOpen = false;
    let pendingTarget: string | null = null;
    let lastDirection = 0;
    let scrollTween: gsap.core.Tween | null = null;
    let scrollFrame = 0;
    const SCROLL_DURATION = 4;


    const sectionOffsets: Record<string, number> = {
      "section-hero": 0,
      about: 100,
      projects: 150,
      contact: 80,
    };

    const ctx = gsap.context(() => {
      gsap.set(menu, {
        yPercent: -100,
        autoAlpha: 0,
        pointerEvents: "none",
      });

      gsap.set(lines, {
        transformOrigin: "center center",
      });

      gsap.set(headerNavigation, {
        yPercent: 0,
        autoAlpha: 1,
      });

      if (hero) {
        gsap.set(header, {
          backgroundColor: "transparent",
        });

        ScrollTrigger.create({
          id: "header-background",
          trigger: hero,
          start: "top top",
          end: "bottom top",

          onLeaveBack: () => {
            gsap.to(header, {
              backgroundColor: "transparent",
              duration: 0.4,
              ease: "power2.out",
              overwrite: "auto",
            });
          },

          onLeave: () => {
            gsap.to(header, {
              backgroundColor: "#E24A01",
              duration: 0.4,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
        });
      }

      const showNavigation = () => {
        gsap.to(headerNavigation, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const hideNavigation = () => {
        gsap.to(headerNavigation, {
          yPercent: -120,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      };

      const navigationTrigger = ScrollTrigger.create({
        id: "header-navigation-visibility",

        start: 0,
        end: () => ScrollTrigger.maxScroll(window),

        onUpdate: (self) => {
          if (isOpen) return;

          const direction = self.direction;

          if (direction === lastDirection) return;

          lastDirection = direction;

          if (self.scroll() <= 80) {
            showNavigation();
            return;
          }

          if (direction === 1) {
            hideNavigation();
          } else {
            showNavigation();
          }
        },
      });

      const scrollToSection = (targetId: string) => {
        const target = document.getElementById(targetId);

        if (!target) {
          console.warn(
            `Section #${targetId} não encontrada.`
          );
          return;
        }

        scrollTween?.kill();
        scrollTween = null;

        cancelAnimationFrame(scrollFrame);

        const html = document.documentElement;
        const previousScrollBehavior = html.style.scrollBehavior;

        html.style.scrollBehavior = "auto";

        ScrollTrigger.refresh();

        const offset = sectionOffsets[targetId] ?? 0;

        const targetPosition = Math.max(
          0,
          Math.min(
            ScrollTrigger.maxScroll(window),
            window.scrollY +
              target.getBoundingClientRect().top +
              offset
          )
        );

        const restoreScrollBehavior = () => {
          html.style.scrollBehavior = previousScrollBehavior;
        };

        scrollTween = gsap.to(window, {
          duration: SCROLL_DURATION,
          ease: "power2.inOut",

          scrollTo: {
            y: targetPosition,
            autoKill: false,
          },

          onUpdate: () => {
            ScrollTrigger.update();
          },

          onComplete: () => {
            ScrollTrigger.update();

            restoreScrollBehavior();

            scrollTween = null;
          },

          onInterrupt: () => {
            restoreScrollBehavior();
            scrollTween = null;
          },
        });
      };

      const timeline = gsap.timeline({
        paused: true,

        defaults: {
          ease: "power3.inOut",
        },

        onStart: () => {
          gsap.set(menu, {
            pointerEvents: "auto",
          });

          showNavigation();
        },

        onReverseComplete: () => {
          gsap.set(menu, {
            pointerEvents: "none",
          });

          if (pendingTarget) {
            const targetId = pendingTarget;

            pendingTarget = null;

            scrollFrame = requestAnimationFrame(() => {
              scrollToSection(targetId);
            });
          }
        },
      });

      timeline.to(menu, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.7,
      });

      timeline
        .to(
          lineOne,
          {
            top: "50%",
            width: "20px",
            rotation: 45,
            yPercent: -50,
            duration: 0.35,
          },
          "-=0.1"
        )
        .to(
          lineTwo,
          {
            top: "50%",
            width: "20px",
            rotation: -45,
            yPercent: -50,
            duration: 0.35,
          },
          "<"
        );

      const closeMenu = (targetId?: string) => {
        if (targetId) {
          pendingTarget = targetId;
        }

        if (!isOpen) {
          if (pendingTarget) {
            const target = pendingTarget;

            pendingTarget = null;

            cancelAnimationFrame(scrollFrame);

            scrollFrame = requestAnimationFrame(() => {
              scrollToSection(target);
            });
          }

          return;
        }

        isOpen = false;

        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Abrir menu");

        timeline.reverse();
      };

      const handleCloseEvent = (event: Event) => {
        const customEvent = event as CustomEvent<{
          targetId?: string;
        }>;

        closeMenu(customEvent.detail?.targetId);
      };

      const handleToggle = () => {
        if (isOpen) {
          closeMenu();
          return;
        }

        isOpen = true;

        showNavigation();

        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "Fechar menu");

        timeline.play();
      };

      button.addEventListener("click", handleToggle);

      window.addEventListener(
        "header:close-menu",
        handleCloseEvent
      );

      return () => {
        button.removeEventListener("click", handleToggle);

        window.removeEventListener(
          "header:close-menu",
          handleCloseEvent
        );

        cancelAnimationFrame(scrollFrame);

        scrollTween?.kill();

        timeline.kill();
        navigationTrigger.kill();
      };
    }, navigation);

    return () => {
      ctx.revert();
    };
  }, [headerRef, menuRef, navigationRef]);
};
