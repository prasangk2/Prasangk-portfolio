import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Singleton instances attached to window to prevent duplication across View Transitions
if (!window._lenisInstance) {
  let lenis;
  
  const init = () => {
    if (lenis) lenis.destroy();
    
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      infinite: false,
    });

    // Synchronize Lenis with GSAP Ticker (Unified Loop)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Reset ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update);

    // Turn off lag smoothing for better sync
    gsap.ticker.lagSmoothing(0);

    window._lenisInstance = lenis;
    console.log('Performance: Lenis singleton initialized');
  };

  init();

  // ScrollTrigger refresh on load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
} else {
  // If instance exists, just refresh ScrollTrigger
  ScrollTrigger.refresh();
}

// Handle View Transitions (Astro 6)
document.addEventListener('astro:after-swap', () => {
  window.scrollTo(0, 0);
  if (window._lenisInstance) {
    window._lenisInstance.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  }
});
