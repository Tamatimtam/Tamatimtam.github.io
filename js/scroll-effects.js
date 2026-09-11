/**
 * SCROLL-EFFECTS.JS
 * Manages scroll-triggered animations and sticky navigation active state.
 */

export function initScrollEffects() {
  // 1. Active Section Spy for Floating Navigation (Throttled + Cached to prevent layout thrashing)
  const navLinks = document.querySelectorAll(".floating-nav .nav-link");
  const sections = document.querySelectorAll("section[id]");

  if (sections.length > 0 && navLinks.length > 0) {
    let ticking = false;
    let sectionMetrics = [];

    function updateMetrics() {
      sectionMetrics = Array.from(sections).map(section => ({
        id: section.getAttribute("id"),
        top: section.offsetTop,
        bottom: section.offsetTop + section.offsetHeight
      }));
    }

    updateMetrics();
    window.addEventListener("resize", updateMetrics, { passive: true });

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 200;
          let currentSectionId = "";

          for (let i = 0; i < sectionMetrics.length; i++) {
            const m = sectionMetrics[i];
            if (scrollPosition >= m.top && scrollPosition < m.bottom) {
              currentSectionId = m.id;
              break;
            }
          }

          if (currentSectionId) {
            navLinks.forEach(link => {
              if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
              } else {
                link.classList.remove("active");
              }
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // 3. Smooth Anchor Click
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}
