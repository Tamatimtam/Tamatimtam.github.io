/**
 * MOTION-SYSTEM.JS
 * Persona-Inspired Kinetic UI Engine & Nervous System for Pratama's Portfolio.
 * Powered by GSAP & ScrollTrigger with tactile physics, inertia, and snappy personality.
 */

// Custom Motion Easing Constants
const PERSONA_PUNCH = "back.out(2.4)";
const PERSONA_SNAP = "power4.out";
const PERSONA_SETTLE = "power3.out";
const TACTILE_SPRING = "back.out(3.0)";
const TACTILE_COMPRESS = "power2.out";

export function initMotionSystem() {
  if (typeof gsap === "undefined") {
    console.warn("GSAP not detected. Falling back to native CSS motion.");
    return;
  }

  // Register ScrollTrigger & Flip if available
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (typeof Flip !== "undefined") {
    gsap.registerPlugin(Flip);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Initialize Hero Entrance Sequence
  initHeroEntrance(prefersReducedMotion);

  // 2. Transforming Navigation Controller (Horizontal Pill -> Vertical Rail)
  initTransformingNav(prefersReducedMotion);

  // 3. Tactile Button & Micro-Interaction Physics
  initTactileInteractions(prefersReducedMotion);

  // 4. Distinct Per-Section Scroll Choreographies
  if (!prefersReducedMotion && typeof ScrollTrigger !== "undefined") {
    initScrollChoreography();
  }

  // 5. 3D Card Interactive Tilt Physics
  if (!prefersReducedMotion) {
    initCard3DTilt();
  }

  // 6. Selected Works Chapter Navigator & Playground Toy
  initChapterNavigator(prefersReducedMotion);
  initFunPokeToy();
}

/**
 * HERO ENTRANCE
 * Dramatic, snappy arrival on page load.
 */
function initHeroEntrance(reducedMotion) {
  if (reducedMotion) return;

  const tl = gsap.timeline({ delay: 0.15 });

  // Avatar pops in with 3D inertia and slight overshoot
  tl.fromTo(
    ".hero-avatar-standalone",
    { scale: 0.86, y: 50, opacity: 0, rotationY: 8 },
    { scale: 1, y: 0, opacity: 1, rotationY: 0, duration: 0.85, ease: PERSONA_PUNCH, force3D: true }
  );

  // Greeting stamp ("Hey there, I'm") stamps in with angular snap
  tl.fromTo(
    ".hero-greeting",
    { scale: 1.5, opacity: 0, rotation: -8, y: -10 },
    { scale: 1, opacity: 1, rotation: -2, y: 0, duration: 0.35, ease: "back.out(2.8)" },
    "-=0.6"
  );

  // Headline slides with slight kinetic shear
  tl.fromTo(
    ".hero-headline",
    { x: -35, skewX: -6, opacity: 0 },
    { x: 0, skewX: 0, opacity: 1, duration: 0.5, ease: PERSONA_SETTLE },
    "-=0.4"
  );

  // Metadata tags pop in like chips
  tl.fromTo(
    ".hero-meta-row .section-tag",
    { scale: 0.8, y: 15, opacity: 0 },
    { scale: 1, y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: PERSONA_PUNCH },
    "-=0.35"
  );

  // Bio text slides smoothly
  tl.fromTo(
    ".hero-bio",
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, ease: PERSONA_SETTLE },
    "-=0.3"
  );

  // CTA buttons cascade in with snappy stagger
  tl.fromTo(
    ".hero-cta-group .btn-pill",
    { scale: 0.88, y: 20, opacity: 0 },
    { scale: 1, y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: PERSONA_PUNCH },
    "-=0.3"
  );
}

/**
 * TRANSFORMING NAVIGATION BAR (2-Part Weighty Kinetic Sequence)
 * Part 1 (Exit): Anticipates with subtle compression, then cleanly disappears out of view.
 * Part 2 (Enter): Swaps layout mode off-screen, then glides into place with mechanical weight, slowness, and settle.
 */
function initTransformingNav(reducedMotion) {
  const nav = document.getElementById("floatingNav");
  if (!nav) return;

  let isVertical = false;
  let currentTl = null;

  function setRailState(vertical) {
    if (vertical === isVertical) return;

    if (window.innerWidth <= 860) {
      if (isVertical) {
        isVertical = false;
        nav.classList.remove("is-vertical-rail");
        gsap.set(nav, { clearProps: "all" });
      }
      return;
    }

    isVertical = vertical;

    if (reducedMotion) {
      nav.classList.toggle("is-vertical-rail", vertical);
      gsap.set(nav, { clearProps: "all" });
      return;
    }

    // Terminate any active transition cleanly before starting a new one
    if (currentTl) {
      currentTl.kill();
      currentTl = null;
    }

    const navLinks = nav.querySelectorAll(".nav-link");
    const tl = gsap.timeline({
      onComplete: () => {
        currentTl = null;
        // Verify against scroll position in case of rapid direction changes
        const currentY = window.scrollY;
        if (isVertical && currentY < 80) {
          setRailState(false);
        } else if (!isVertical && currentY > 150) {
          setRailState(true);
        }
      }
    });
    currentTl = tl;

    if (vertical) {
      // ==========================================
      // SCROLLING DOWN:
      // Part 1: Top horizontal pill anticipates & exits cleanly to the top
      // ==========================================
      tl.to(nav, {
        y: 4,
        scale: 0.98,
        duration: 0.12,
        ease: "power1.in"
      })
      .to(nav, {
        y: -55,
        opacity: 0,
        scale: 0.93,
        duration: 0.32,
        ease: "power2.in"
      });

      // Brief physical pause while invisible (gives it weight and suspense)
      tl.add(() => {
        nav.classList.add("is-vertical-rail");
        // Prime off-screen state on the right
        gsap.set(nav, {
          x: 75,
          y: 0,
          yPercent: -50,
          opacity: 0,
          scale: 0.93
        });
        gsap.set(navLinks, {
          x: 18,
          opacity: 0.3
        });
      }, "+=0.06");

      // ==========================================
      // Part 2: Glides in from the right edge with grounded weight & settle
      // ==========================================
      tl.to(nav, {
        x: 0,
        yPercent: -50,
        opacity: 1,
        scale: 1,
        duration: 0.54,
        ease: "power3.out"
      })
      .to(navLinks, {
        x: 0,
        opacity: 1,
        duration: 0.36,
        stagger: 0.035,
        ease: "power2.out"
      }, "-=0.42");

    } else {
      // ==========================================
      // SCROLLING UP:
      // Part 1: Vertical rail anticipates & exits cleanly to the right edge
      // ==========================================
      tl.to(nav, {
        x: -4,
        scale: 0.98,
        duration: 0.12,
        ease: "power1.in"
      })
      .to(nav, {
        x: 75,
        opacity: 0,
        scale: 0.93,
        duration: 0.32,
        ease: "power2.in"
      });

      // Brief physical pause while invisible
      tl.add(() => {
        nav.classList.remove("is-vertical-rail");
        // Prime off-screen state above the top
        gsap.set(nav, {
          y: -55,
          x: 0,
          yPercent: 0,
          opacity: 0,
          scale: 0.93
        });
        gsap.set(navLinks, {
          y: -10,
          x: 0,
          opacity: 0.3
        });
      }, "+=0.06");

      // ==========================================
      // Part 2: Drops in from the top with satisfying physical settle
      // ==========================================
      tl.to(nav, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.54,
        ease: "power3.out"
      })
      .to(navLinks, {
        y: 0,
        opacity: 1,
        duration: 0.36,
        stagger: 0.03,
        ease: "power2.out"
      }, "-=0.42");
    }
  }

  // Scroll listener with threshold hysteresis (150px down / 80px up)
  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        const sy = window.scrollY;
        if (sy > 150 && !isVertical) {
          setRailState(true);
        } else if (sy < 80 && isVertical) {
          setRailState(false);
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth <= 860 && isVertical) {
      setRailState(false);
    }
  }, { passive: true });
}

/**
 * TACTILE BUTTON & INTERACTION PHYSICS
 * Physical button compression on press, elastic rebound on release, and micro-hover lifts.
 */
function initTactileInteractions(reducedMotion) {
  if (reducedMotion) return;

  const interactiveElements = document.querySelectorAll(
    ".btn-pill, .tech-badge, .modal-close-btn"
  );

  interactiveElements.forEach((el) => {
    // Mechanical compression on mousedown / touchstart
    el.addEventListener("mousedown", () => {
      gsap.to(el, {
        scale: 0.94,
        y: 2,
        duration: 0.08,
        ease: TACTILE_COMPRESS,
        overwrite: "auto"
      });
    });

    // Spring overshoot on mouseup / touch end
    const releaseHandler = () => {
      gsap.to(el, {
        scale: 1,
        y: 0,
        duration: 0.28,
        ease: TACTILE_SPRING,
        overwrite: "auto"
      });
    };

    el.addEventListener("mouseup", releaseHandler);
    el.addEventListener("mouseleave", releaseHandler);
  });
}

/**
 * CINEMATIC MODAL CHOREOGRAPHY (Persona Style)
 * Sequence: Backdrop flash -> Chassis punch & angular snap -> Staggered internal arrivals.
 */
export function openKineticModal(modalBackdrop) {
  if (!modalBackdrop) return;

  const modalContainer = modalBackdrop.querySelector(".modal-container");
  const modalInner = modalBackdrop.querySelector(".modal-inner") || modalContainer;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  modalBackdrop.classList.add("open", "active");
  document.body.classList.add("modal-open");
  document.body.style.overflow = "hidden";

  if (prefersReduced || typeof gsap === "undefined") {
    modalBackdrop.style.opacity = "1";
    if (modalContainer) modalContainer.style.transform = "none";
    return;
  }

  // Backdrop swift fade
  gsap.fromTo(
    modalBackdrop,
    { opacity: 0 },
    { opacity: 1, duration: 0.25, ease: "power2.out" }
  );

  // Modal chassis punch with angular anticipation
  if (modalContainer) {
    gsap.fromTo(
      modalContainer,
      { scale: 0.85, y: 55, rotation: -2.5, opacity: 0 },
      {
        scale: 1,
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 0.42,
        ease: PERSONA_PUNCH,
        force3D: true
      }
    );
  }

  // Staggered internal content cascade
  if (modalInner) {
    const cascadeItems = modalInner.querySelectorAll(
      ".section-tag, h3, .project-modal-meta, p, .project-modal-box, .skills-tag-wrap, .tech-badge, .btn-pill"
    );

    if (cascadeItems.length > 0) {
      gsap.fromTo(
        cascadeItems,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.025,
          ease: PERSONA_SETTLE,
          delay: 0.12
        }
      );
    }
  }
}

export function closeKineticModal(modalBackdrop, onComplete) {
  if (!modalBackdrop) return;

  const modalContainer = modalBackdrop.querySelector(".modal-container");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishClose = () => {
    modalBackdrop.classList.remove("open", "active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
    if (onComplete) onComplete();
  };

  if (prefersReduced || typeof gsap === "undefined") {
    finishClose();
    return;
  }

  // Snappy exit sequence
  gsap.to(modalContainer, {
    scale: 0.92,
    y: 25,
    opacity: 0,
    duration: 0.18,
    ease: "power3.in",
    force3D: true
  });

  gsap.to(modalBackdrop, {
    opacity: 0,
    duration: 0.22,
    ease: "power2.in",
    onComplete: finishClose
  });
}

/**
 * DISTINCT PER-SECTION SCROLL CHOREOGRAPHIES
 * Gives each section an authored, intentional entrance personality.
 */
function initScrollChoreography() {
  // 1. ABOUT SECTION: Lateral Slide with Angular Settle
  const aboutBio = document.querySelector(".about-bio-card");
  const aboutPhoto = document.querySelector(".photo-slider-card");

  if (aboutBio && aboutPhoto) {
    gsap.fromTo(
      aboutBio,
      { x: -50, rotation: -1.2, opacity: 0 },
      {
        x: 0,
        rotation: 0,
        opacity: 1,
        duration: 0.7,
        ease: PERSONA_PUNCH,
        scrollTrigger: {
          trigger: "#about",
          start: "top 82%",
          toggleActions: "play none none none"
        }
      }
    );

    gsap.fromTo(
      aboutPhoto,
      { x: 50, rotation: 1.2, opacity: 0 },
      {
        x: 0,
        rotation: 0,
        opacity: 1,
        duration: 0.7,
        ease: PERSONA_PUNCH,
        scrollTrigger: {
          trigger: "#about",
          start: "top 82%",
          toggleActions: "play none none none"
        }
      }
    );
  }

  // 2. SELECTED WORKS: Active Category Entrance
  const activeChapterBlock = document.querySelector(".works-chapter-block.active");
  if (activeChapterBlock) {
    const cards = activeChapterBlock.querySelectorAll(".project-card, .fun-playground-card");
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 35, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: PERSONA_PUNCH,
          force3D: true,
          scrollTrigger: {
            trigger: "#projects",
            start: "top 82%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }

  // 3. EXPERIENCE SECTION: Staggered Timeline Items
  const expItems = document.querySelectorAll(".exp-accordion-item");
  if (expItems.length > 0) {
    gsap.fromTo(
      expItems,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: PERSONA_SETTLE,
        scrollTrigger: {
          trigger: "#experience",
          start: "top 82%",
          toggleActions: "play none none none"
        }
      }
    );
  }

  // 4. EDUCATION & AWARDS: Seal Stamp Punch
  const gpaCard = document.querySelector(".gpa-card");
  const eduCard = document.querySelector(".education-card");

  if (gpaCard && eduCard) {
    gsap.fromTo(
      eduCard,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: PERSONA_SETTLE,
        scrollTrigger: {
          trigger: "#education",
          start: "top 84%",
          toggleActions: "play none none none"
        }
      }
    );

    // The Magna Cum Laude badge punches down with high inertia
    gsap.fromTo(
      gpaCard,
      { scale: 0.75, y: -20, opacity: 0 },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(2.8)",
        scrollTrigger: {
          trigger: "#education",
          start: "top 84%",
          toggleActions: "play none none none"
        }
      }
    );
  }

  // 5. CONTACT FOOTER: Decisive Upward Lock
  const contactCard = document.querySelector(".contact-card");
  if (contactCard) {
    gsap.fromTo(
      contactCard,
      { y: 50, scale: 0.96, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.7,
        ease: PERSONA_PUNCH,
        scrollTrigger: {
          trigger: "#contact",
          start: "top 88%",
          toggleActions: "play none none none"
        }
      }
    );
  }
}

/**
 * 3D CARD INTERACTIVE TILT PHYSICS
 * Subtle mouse-following perspective tilt on project cards and hero avatar.
 */
function initCard3DTilt() {
  if (!window.matchMedia("(hover: hover)").matches) return;

  const tiltTargets = document.querySelectorAll(".flagship-spotlight, .work-object-tile, .hero-avatar-standalone");

  tiltTargets.forEach((card) => {
    let bounds = null;

    card.addEventListener("mouseenter", () => {
      bounds = card.getBoundingClientRect();
    });

    card.addEventListener("mousemove", (e) => {
      if (!bounds) bounds = card.getBoundingClientRect();
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;

      const normX = (mouseX / bounds.width - 0.5) * 2; // -1 to +1
      const normY = (mouseY / bounds.height - 0.5) * 2; // -1 to +1

      const tiltX = -normY * 4.5; // max 4.5 deg
      const tiltY = normX * 4.5;

      gsap.to(card, {
        rotationX: tiltX,
        rotationY: tiltY,
        transformPerspective: 1000,
        ease: "power2.out",
        duration: 0.25,
        overwrite: "auto"
      });
    });

    card.addEventListener("mouseleave", () => {
      bounds = null;
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        ease: "back.out(2.2)",
        duration: 0.5,
        overwrite: "auto"
      });
    });
  });
}

/**
 * SELECTED WORKS CHAPTER NAVIGATOR
 * Interactive segmented controller with smooth jump & scroll-spy highlighting.
 */
function initChapterNavigator(reducedMotion) {
  const chapterBtns = document.querySelectorAll(".chapter-btn");
  const chapterBlocks = document.querySelectorAll(".works-chapter-block");

  if (!chapterBtns.length || !chapterBlocks.length) return;

  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;

      const targetId = btn.getAttribute("data-chapter-target");
      const targetBlock = document.getElementById(targetId);

      if (targetBlock) {
        // Update nav button active states
        chapterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // Hide all blocks, show the chosen one
        chapterBlocks.forEach((block) => {
          block.classList.remove("active");
          block.style.display = "none";
        });

        targetBlock.style.display = "flex";
        // Force reflow
        void targetBlock.offsetWidth;
        targetBlock.classList.add("active");

        // Animate incoming cards with punchy spring
        const targetCards = targetBlock.querySelectorAll(".project-card, .fun-playground-card");
        if (!reducedMotion && typeof gsap !== "undefined" && targetCards.length > 0) {
          gsap.fromTo(
            targetCards,
            { y: 22, opacity: 0, scale: 0.97 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.45,
              stagger: 0.08,
              ease: PERSONA_PUNCH,
              force3D: true
            }
          );
        }
      }
    });
  });
}

/**
 * PLAYFUL POKE TOY (Chapter 04 Easter Egg)
 * Click reaction toy with snappy GSAP punch & cheeky messages.
 */
function initFunPokeToy() {
  const pokeBtn = document.getElementById("funPokeBtn");
  const responseArea = document.getElementById("funPokeResponse");

  if (!pokeBtn || !responseArea) return;

  const quips = [
    "☕ Midnight caffeine levels: 98%. Ready to commit!",
    "👾 Shaders got confused, but they look pretty sick now.",
    "🚀 Compiling dreams into WebAssembly bytecode...",
    "🎮 100% bug-free (until you press F12).",
    "✨ Teaching CSS divs to obey the laws of physics.",
    "🎧 Listening to lo-fi beats while refactoring at 3 AM."
  ];

  let clickIndex = 0;

  pokeBtn.addEventListener("click", () => {
    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        pokeBtn,
        { scale: 0.88, rotate: -4 },
        { scale: 1, rotate: 0, duration: 0.45, ease: "back.out(3.0)" }
      );
    }

    responseArea.style.opacity = "0";
    setTimeout(() => {
      responseArea.textContent = quips[clickIndex % quips.length];
      responseArea.style.opacity = "1";
      clickIndex++;
    }, 120);
  });
}

