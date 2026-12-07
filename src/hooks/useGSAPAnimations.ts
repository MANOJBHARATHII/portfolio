import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGSAPAnimations(rootRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Navbar entrance
      gsap.from('.nav-animate', {
        y: -14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero left column staggered reveal
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero right visual panel & profile image reveal
      gsap.from('.hero-visual-panel', {
        x: 32,
        opacity: 0,
        duration: 0.85,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait-card', {
        scale: 0.92,
        y: 22,
        opacity: 0,
        duration: 0.75,
        delay: 0.28,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Floating code editor card entrance + gentle float
      gsap.from('.hero-code-card', {
        y: 26,
        scale: 0.96,
        opacity: 0,
        duration: 0.75,
        delay: 0.42,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        onComplete: () => {
          gsap.to('.hero-code-card', {
            y: -8,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        },
      });

      // Subtle continuous geometric orbit
      gsap.to('.hero-orbit', {
        rotate: 360,
        duration: 32,
        repeat: -1,
        ease: 'none',
      });

      // Skills header & cards staggered reveal
      gsap.from('.skills-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 84%',
          once: true,
        },
      });

      // Featured projects scroll-triggered reveal
      gsap.utils.toArray<HTMLElement>('.project-card-anim').forEach((card, index) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Experience animated vertical timeline line
      gsap.from('.timeline-progress-line', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 78%',
          once: true,
        },
      });

      // Experience markers and items
      gsap.utils.toArray<HTMLElement>('.timeline-card-anim').forEach((item) => {
        const marker = item.querySelector('.timeline-marker-anim');
        if (marker) {
          gsap.from(marker, {
            scale: 0,
            duration: 0.45,
            ease: 'back.out(2)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          });
        }

        gsap.from(item, {
          x: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Certifications panel reveal
      gsap.from('.cert-card-anim', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#certifications',
          start: 'top 84%',
          once: true,
        },
      });

      // About section reveal
      gsap.from('.about-anim', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 84%',
          once: true,
        },
      });

      // Contact section reveal
      gsap.from('.contact-anim', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 85%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}
