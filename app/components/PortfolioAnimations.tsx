"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const revealSelectors = [
  ".section-heading",
  ".about-story",
  ".about-card",
  ".about-details",
  ".featured-project",
  ".experience-item",
  ".skill-category",
  ".contact-content",
  ".contact-details",
];

export default function PortfolioAnimations() {
  useGSAP(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    /* Homepage entrance animation */

    const heroTimeline = gsap.timeline({
      defaults: {
        duration: 0.85,
        ease: "power3.out",
      },
    });

    heroTimeline
      .from(".navbar", {
        y: -70,
        autoAlpha: 0,
      })
      .from(
        ".availability",
        {
          y: 25,
          autoAlpha: 0,
        },
        "-=0.35",
      )
      .from(
        ".hero-content h1",
        {
          y: 70,
          autoAlpha: 0,
          duration: 1,
        },
        "-=0.55",
      )
      .from(
        ".hero-content h2",
        {
          y: 35,
          autoAlpha: 0,
        },
        "-=0.6",
      )
      .from(
        ".hero-description",
        {
          y: 30,
          autoAlpha: 0,
        },
        "-=0.55",
      )
      .from(
        ".hero-buttons a",
        {
          y: 25,
          autoAlpha: 0,
          stagger: 0.12,
        },
        "-=0.5",
      )
      .from(
        ".tech-badge",
        {
          y: 20,
          autoAlpha: 0,
          stagger: 0.08,
        },
        "-=0.45",
      )
      .from(
        ".portrait-area",
        {
          x: 90,
          scale: 0.88,
          autoAlpha: 0,
          duration: 1.2,
        },
        "-=1.2",
      );

    /* Scroll-reveal animations */

    revealSelectors.forEach((selector) => {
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
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    });

    /* Ultra Class screenshot movement */

    gsap.from(".project-browser", {
      x: 80,
      rotateY: -12,
      autoAlpha: 0,
      duration: 1.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".featured-project",
        start: "top 75%",
        once: true,
      },
    });

    /* Refresh after images and layout are ready */

    ScrollTrigger.refresh();
  }, []);

  return null;
}