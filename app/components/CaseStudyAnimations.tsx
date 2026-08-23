"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const caseStudySelectors = [
  ".case-study-section-heading",
  ".case-study-copy",
  ".problem-grid article",
  ".solution-list article",
  ".ai-feature-grid article",
  ".ai-gallery-item",
  ".architecture-grid article",
  ".case-study-learning",
];

export default function CaseStudyAnimations() {
  useGSAP(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    /* Case-study entrance */

    const entranceTimeline = gsap.timeline({
      defaults: {
        duration: 0.9,
        ease: "power3.out",
      },
    });

    entranceTimeline
      .from(".case-study-nav", {
        y: -60,
        autoAlpha: 0,
      })
      .from(
        ".case-study-breadcrumb",
        {
          y: 20,
          autoAlpha: 0,
        },
        "-=0.35",
      )
      .from(
        ".case-study-label",
        {
          y: 20,
          autoAlpha: 0,
        },
        "-=0.55",
      )
      .from(
        ".case-study-hero h1",
        {
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
        },
        "-=0.55",
      )
      .from(
        ".case-study-tagline",
        {
          y: 35,
          autoAlpha: 0,
        },
        "-=0.65",
      )
      .from(
        ".case-study-tags span",
        {
          y: 20,
          autoAlpha: 0,
          stagger: 0.08,
        },
        "-=0.55",
      )
      .from(
        ".case-study-summary > div",
        {
          x: 45,
          autoAlpha: 0,
          stagger: 0.12,
        },
        "-=0.8",
      );

    /* Dashboard reveal */

    gsap.from(".case-study-browser", {
      y: 70,
      scale: 0.96,
      autoAlpha: 0,
      duration: 1.1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".case-study-showcase",
        start: "top 82%",
        once: true,
      },
    });

    /* Remaining section reveals */

    caseStudySelectors.forEach((selector) => {
      const elements = gsap.utils.toArray<HTMLElement>(selector);

      elements.forEach((element) => {
        gsap.from(element, {
          y: 55,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",

          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    ScrollTrigger.refresh();
  }, []);

  return null;
}