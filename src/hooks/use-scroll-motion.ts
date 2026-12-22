"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Defer nonessential motion until after the initial rendering work. Scope and revert every animation on route changes. */
export function useScrollMotion() {
  const pathname = usePathname();
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    const timer = window.setTimeout(async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const scope = document.querySelector("[data-route-content]");
          if (!scope) return;
          const context = gsap.context(() => {
            const folio = scope.querySelector(".folio");
            if (folio) {
              const cover = folio.querySelector(".folio-cover");
              gsap.to(".folio-cover h1 span", {
                xPercent: (i) => i ? 24 : -24,
                ease: "none",
                scrollTrigger: { trigger: cover, start: "top 85px", end: "bottom 20%", scrub: true },
              });
              folio.querySelectorAll(".story-figure").forEach((figure) => {
                const select = gsap.utils.selector(figure);
                const timeline = gsap.timeline({
                  defaults: { ease: "none" },
                  scrollTrigger: {
                    trigger: figure, start: "center 98%", end: "center 60%", scrub: 0.8,
                  },
                });
                if (figure.querySelector(".payment-dial")) {
                  // Timeline units correspond to elapsed seconds, not the scroll duration.
                  timeline
                    .from(select("[data-sweep]"), { attr: { "stroke-dashoffset": 1 }, duration: 30 }, 0)
                    .from(select("[data-elapsed]"), { textContent: 0, snap: { textContent: 1 }, duration: 30 }, 0)
                    .fromTo(select("[data-wait]"), { opacity: 1 }, { opacity: 0, duration: 1 }, 29)
                    .from(select("[data-history]"), { opacity: 0, duration: 1 }, 30);
                  figure.querySelectorAll<SVGCircleElement>("[data-check]").forEach((dot, index) => {
                    const time = Number(dot.dataset.check);
                    timeline.from([dot, select(".retry-labels span")[index]], {
                      opacity: 0.35, duration: 1,
                    }, time - 1);
                  });
                } else if (figure.querySelector(".trace-lab")) {
                  timeline
                    .from(select("[data-ink]"), { attr: { "stroke-dashoffset": 1 }, duration: 1 }, 0)
                    .from(select("[data-pen]"), { attr: { "stroke-dashoffset": 0 }, duration: 1 }, 0)
                    .from(select(".trace-row i"), { scaleX: 0, duration: 0.32, stagger: 0.34 }, 0);
                } else if (figure.querySelector(".mask-lab")) {
                  timeline
                    .from(select("[data-mask]"), { clipPath: "inset(0 0 0 0%)", duration: 0.3 }, 0.18)
                    .from(select(".mask-result i:not(:first-child)"), {
                      backgroundColor: "#a6b3ff", duration: 0.12, stagger: { each: 0.025, from: "end" },
                    }, 0);
                }
              });
            }
            scope
              .querySelectorAll<HTMLElement>("[data-reveal]")
              .forEach((element, index) => {
                // Never conceal the initial viewport or previously read content.
                if (element.getBoundingClientRect().top < window.innerHeight)
                  return;
                gsap.from(element, {
                  y: 32,
                  opacity: 0,
                  duration: 0.65,
                  ease: "power3.out",
                  delay: (index % 3) * 0.045,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 94%",
                    once: true,
                  },
                  onComplete: () =>
                    gsap.set(element, { clearProps: "transform,opacity" }),
                });
              });
            scope
              .querySelectorAll<HTMLElement>("[data-image-motion]")
              .forEach((frame) => {
                const picture = frame.querySelector("[data-parallax-layer]");
                if (!picture) return;
                gsap.fromTo(
                  picture,
                  { yPercent: -3 },
                  {
                    yPercent: 3,
                    ease: "none",
                    scrollTrigger: {
                      trigger: frame,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.6,
                    },
                  },
                );
              });
          }, scope);
          return () => context.revert();
        });
        revert = () => media.revert();
      } catch {
        // Motion is progressive enhancement; every server-rendered section stays readable.
      }
    }, 0);
    return () => {
      disposed = true;
      clearTimeout(timer);
      revert?.();
    };
  }, [pathname]);
}
