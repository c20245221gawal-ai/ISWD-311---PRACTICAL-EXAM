import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const refreshProgress = () => {
  const bar = document.querySelector(".reading-progress span");
  if (!bar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
};
window.addEventListener("scroll", refreshProgress, { passive: true });
refreshProgress();

if (!reduceMotion) {
  gsap.matchMedia().add({
    "(min-width: 601px)": () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (document.querySelector(".hero-section")) {
        timeline
          .from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.7 })
          .from(".hero-title", { y: 32, opacity: 0, duration: 0.9 }, "-=0.45")
          .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.7 }, "-=0.55")
          .from(".hero-cta", { y: 16, opacity: 0, duration: 0.6 }, "-=0.45")
          .from(".hero-location", { opacity: 0, duration: 0.5 }, "-=0.3");
      }

      if (document.querySelector(".page-header")) {
        timeline
          .from(".page-eyebrow", { y: 12, opacity: 0, duration: 0.55 })
          .from(".page-title", { y: 28, opacity: 0, duration: 0.75 }, "-=0.35")
          .from(".page-subtitle", { y: 18, opacity: 0, duration: 0.55 }, "-=0.45");
      }
    },
    "(max-width: 600px)": () => {
      const target = document.querySelector(".hero-title");
      if (target) gsap.from(target, { y: 18, opacity: 0, duration: 0.65, ease: "power2.out" });
    },
  });

  const revealElements = gsap.utils.toArray(".reveal");
  revealElements.forEach((element) => {
    gsap.from(element, {
      y: 34,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
      },
    });
  });

  ["destination-card", "festival-card", "highlight-card", "explore-card", "info-card", "suggested-card"].forEach((className) => {
    const cards = gsap.utils.toArray(`.${className}`);
    if (cards.length) {
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: cards[0], start: "top 90%", once: true },
      });
    }
  });
}