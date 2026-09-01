/**
 * EXPERIENCE-ACCORDION.JS
 * Manages click-to-expand accordion for work experience timeline.
 */

export function initExperienceAccordion() {
  const accordionItems = document.querySelectorAll(".exp-accordion-item");
  if (!accordionItems.length) return;

  accordionItems.forEach((item, index) => {
    const trigger = item.querySelector(".exp-accordion-trigger");
    const content = item.querySelector(".exp-accordion-body");

    if (!trigger || !content) return;

    // Open first item by default
    if (index === 0) {
      item.classList.add("is-open");
      content.style.maxHeight = content.scrollHeight + "px";
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      // Toggle current item
      if (isOpen) {
        item.classList.remove("is-open");
        content.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}
