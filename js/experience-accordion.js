/**
 * EXPERIENCE-ACCORDION.JS
 * Manages click-to-expand accordion with snappy, reliable physics.
 */

export function initExperienceAccordion() {
  const accordionItems = document.querySelectorAll(".exp-accordion-item");
  if (!accordionItems.length) return;

  accordionItems.forEach((item, index) => {
    const trigger = item.querySelector(".exp-accordion-trigger");
    const content = item.querySelector(".exp-accordion-body");

    if (!trigger || !content) return;

    function openItem() {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      content.style.maxHeight = (content.scrollHeight + 60) + "px";
      content.style.opacity = "1";

      // Animate bullets if GSAP is available
      if (typeof gsap !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const bullets = content.querySelectorAll(".exp-bullets li");
        if (bullets.length > 0) {
          gsap.fromTo(
            bullets,
            { x: -16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.35,
              stagger: 0.05,
              ease: "power2.out",
              delay: 0.05,
              overwrite: "auto"
            }
          );
        }
      }
    }

    function closeItem() {
      item.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      content.style.maxHeight = "0px";
      content.style.opacity = "0";
    }

    // Open first item by default
    if (index === 0) {
      openItem();
    } else {
      closeItem();
    }

    // Toggle on trigger click
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = item.classList.contains("is-open");
      if (isOpen) {
        closeItem();
      } else {
        openItem();
      }
    });
  });

  // Dynamically recalculate max-height on window resize if open
  window.addEventListener("resize", () => {
    accordionItems.forEach((item) => {
      if (item.classList.contains("is-open")) {
        const content = item.querySelector(".exp-accordion-body");
        if (content) {
          content.style.maxHeight = (content.scrollHeight + 60) + "px";
        }
      }
    });
  }, { passive: true });
}
