
"use client";

import { RefObject, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHomeAnimations(
  containerRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let refreshFrame = 0;

    const ctx = gsap.context(() => {
      const hero = container.querySelector<HTMLElement>(
        "#section-hero"
      );

      if (hero) {
        const heroTitle = hero.querySelector<HTMLElement>(
          "[data-hero-title]"
        );

        const heroYear = hero.querySelector<HTMLElement>(
          "[data-hero-year]"
        );

        const heroShowreel = hero.querySelector<HTMLElement>(
          "[data-hero-showreel]"
        );

        const heroList = hero.querySelector<HTMLElement>(
          "[data-hero-list]"
        );

        const animations = [
          {
            element: heroTitle,
            y: 515,
          },
          {
            element: heroYear,
            y: 560,
          },
          {
            element: heroShowreel,
            y: 330,
          },
          {
            element: heroList,
            y: 360,
          },
        ];

        const validAnimations = animations.filter(
          (
            animation
          ): animation is {
            element: HTMLElement;
            y: number;
          } => animation.element !== null
        );

        if (validAnimations.length > 0) {
          const heroTimeline = gsap.timeline({
            scrollTrigger: {
              id: "hero-animation",
              trigger: hero,
              start: "top top",
              end: () => `+=${window.innerHeight * 1.5}`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          validAnimations.forEach(({ element, y }) => {
            heroTimeline.to(
              element,
              {
                y,
                ease: "none",
              },
              0
            );
          });
        }
      }

      const aboutText = container.querySelector<HTMLElement>(
        "[data-about-text]"
      );

      if (aboutText) {
        const chars = aboutText.querySelectorAll<HTMLElement>(
          "[data-about-char]"
        );

        gsap.set(chars, {
          color: "rgba(255,255,255,0.2)",
        });

        gsap.to(chars, {
          color: "#FFFFFF",
          stagger: {
            each: 0.015,
          },
          ease: "none",
          scrollTrigger: {
            id: "about-text-reveal",
            trigger: aboutText,
            start: "top 80%",
            end: "bottom 50%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      const approach = container.querySelector<HTMLElement>(
        "[data-approach-section]"
      );

      if (approach) {
        gsap.matchMedia().add("(min-width: 1024px)", () => {
          const card01 = approach.querySelector<HTMLElement>(
            "[data-approach-card-01]"
          );

          const card02 = approach.querySelector<HTMLElement>(
            "[data-approach-card-02]"
          );

          const card03 = approach.querySelector<HTMLElement>(
            "[data-approach-card-03]"
          );

          if (card01) {
            gsap.to(card01, {
              y: 120,
              ease: "none",
              scrollTrigger: {
                id: "approach-card-01",
                trigger: approach,
                start: "top 70%",
                end: "+=900",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
          }

          if (card02) {
            gsap.to(card02, {
              y: -200,
              ease: "none",
              scrollTrigger: {
                id: "approach-card-02",
                trigger: approach,
                start: "top 70%",
                end: "+=900",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
          }

          if (card03) {
            gsap.to(card03, {
              y: -160,
              ease: "none",
              scrollTrigger: {
                id: "approach-card-03",
                trigger: approach,
                start: "top 70%",
                end: "+=900",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
          }
        });
      }

      const whatWeDo = container.querySelector<HTMLElement>(
        "[data-what-we-do-section]"
      );

      if (whatWeDo) {
        const cards = Array.from(
          whatWeDo.querySelectorAll<HTMLElement>(
            "[data-service-card]"
          )
        );

        const controls = Array.from(
          whatWeDo.querySelectorAll<HTMLButtonElement>(
            "[data-service-toggle]"
          )
        );

        const numbers = Array.from(
          whatWeDo.querySelectorAll<HTMLElement>(
            "[data-service-number]"
          )
        );

        const contents = cards.map((card) =>
          card.querySelector<HTMLElement>(
            "[data-service-content]"
          )
        );

        if (cards.length > 0 && cards.length === controls.length) {
          let activeIndex: number | null = 0;

          contents.forEach((content, index) => {
            if (!content) return;

            gsap.set(content, {
              height: index === 0 ? "auto" : 0,
              opacity: index === 0 ? 1 : 0,
              overflow: "hidden",
            });
          });

          const updateVisualState = () => {
            numbers.forEach((number, index) => {
              gsap.to(number, {
                opacity: index === activeIndex ? 1 : 0.25,
                duration: 0.35,
                ease: "power2.out",
                overwrite: true,
              });
            });

            controls.forEach((button, index) => {
              const active = index === activeIndex;

              button.setAttribute(
                "aria-expanded",
                String(active)
              );

              button.setAttribute(
                "aria-label",
                `${active ? "Close" : "Open"} ${
                  cards[index].querySelector("h5")?.textContent?.trim() ?? "service"
                }`
              );

              const lines = button.querySelectorAll<HTMLElement>(
                "[data-service-icon-line]"
              );

              if (lines.length === 2) {
                gsap.to(lines[0], {
                  rotation: 0,
                  opacity: 1,
                  duration: 0.3,
                  ease: "power2.out",
                  overwrite: true,
                });

                gsap.to(lines[1], {
                  rotation: 90,
                  opacity: active ? 0 : 1,
                  duration: 0.3,
                  ease: "power2.out",
                  overwrite: true,
                });
              }
            });
          };

          const toggleService = (index: number) => {
            const nextIndex =
              activeIndex === index ? null : index;

            if (activeIndex !== null) {
              const previous = contents[activeIndex];

              if (previous) {
                gsap.to(previous, {
                  height: 0,
                  opacity: 0,
                  duration: 0.45,
                  ease: "power3.inOut",
                  overwrite: true,
                });
              }
            }

            activeIndex = nextIndex;

            if (nextIndex !== null) {
              const next = contents[nextIndex];

              if (next) {
                gsap.set(next, {
                  height: "auto",
                });

                const targetHeight = next.scrollHeight;

                gsap.fromTo(
                  next,
                  {
                    height: 0,
                    opacity: 0,
                  },
                  {
                    height: targetHeight,
                    opacity: 1,
                    duration: 0.55,
                    ease: "power3.inOut",
                    overwrite: true,
                    onComplete: () => {
                      if (activeIndex === nextIndex) {
                        gsap.set(next, {
                          height: "auto",
                        });

                        ScrollTrigger.refresh();
                      }
                    },
                  }
                );
              }
            }

            updateVisualState();
          };

          const handlers = controls.map((button, index) => {
            const handler = () => toggleService(index);

            button.addEventListener("click", handler);

            return { button, handler };
          });

          updateVisualState();

          return () => {
            handlers.forEach(({ button, handler }) => {
              button.removeEventListener("click", handler);
            });

            contents.forEach((content) => {
              if (content) gsap.killTweensOf(content);
            });

            numbers.forEach((number) => {
              gsap.killTweensOf(number);
            });

            controls.forEach((button) => {
              gsap.killTweensOf(
                button.querySelectorAll("[data-service-icon-line]")
              );
            });
          };
        }
      }

      const showreel = container.querySelector<HTMLElement>(
        "[data-showreel-section]"
      );

      if (showreel) {
        const wordLeft = showreel.querySelector<HTMLElement>(
          '[data-showreel-word="left"]'
        );

        const wordRight = showreel.querySelector<HTMLElement>(
          '[data-showreel-word="right"]'
        );

        if (wordLeft && wordRight) {
          const showreelTimeline = gsap.timeline({
            scrollTrigger: {
              id: "showreel-pin",
              trigger: showreel,
              start: "top top",
              end: "+=200%",
              pin: true,
              pinSpacing: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          showreelTimeline
            .to(wordLeft, {
              x: () =>
                -(window.innerWidth + wordLeft.offsetWidth),
              ease: "none",
            }, 0)
            .to(wordRight, {
              x: () =>
                window.innerWidth + wordRight.offsetWidth,
              ease: "none",
            }, 0);
        }
      }

      refreshFrame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

    }, container);

    return () => {
      cancelAnimationFrame(refreshFrame);
      ctx.revert();
    };
  }, [containerRef]);
}
