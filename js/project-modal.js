/**
 * PROJECT-MODAL.JS
 * Manages detailed modal views for featured projects.
 */

export const projectData = {
  soar: {
    title: "SOAR DASHBOARD",
    subtitle: "Security Orchestration & Threat Intelligence Platform",
    category: "DevSecOps & Fullstack",
    period: "2025 - Present",
    overview: "Architected a custom Flask SOAR dashboard containerized with Docker Compose. Decoupled analytical ClickHouse and PostgreSQL pipelines integrated with Wazuh SIEM and threat intelligence feeds (Shodan, AbuseIPDB, OpenCTI).",
    highlights: [
      "Accelerated data querying by 50% over legacy Elasticsearch by implementing ClickHouse column-oriented database.",
      "Implemented background job workers and cron schedulers with Python & Redis Pub/Sub for high-throughput security alert ingestion.",
      "Engineered secure, modular REST APIs with role-based access control for SOC analysts."
    ],
    stack: ["Python", "Flask", "PostgreSQL", "ClickHouse", "Redis", "Docker", "Wazuh API", "Shodan"],
    links: {
      github: "https://github.com/Tamatimtam",
      demo: "#"
    }
  },
  sdsn: {
    title: "SDSN Southeast Asia Portal",
    subtitle: "Interactive Sustainable Development Footprint Portal",
    category: "Full Stack & Interactive UX",
    period: "2026 - Present",
    overview: "Partnered directly with SDSN regional directors to migrate their legacy footprint to a high-fidelity standalone Next.js portal (sdsnindonesia.org) with dynamic REST API integrations and rich storytelling.",
    highlights: [
      "Engineered interactive policy data storytelling using Lenis (smooth scroll), Matter.js (2D physics), and GSAP ScrollTrigger.",
      "Optimized REST API data fetching, asset pipelines, and SSR rendering, achieving 30%+ faster page load speeds.",
      "Delivered fully responsive, accessible design aligned with UN SDG visual standards."
    ],
    stack: ["Next.js", "TypeScript", "GSAP ScrollTrigger", "Matter.js", "Lenis", "REST APIs"],
    links: {
      github: "https://github.com/Tamatimtam",
      demo: "https://sdsnindonesia.org"
    }
  },
  lokagrow: {
    title: "LokaGrow (IoT Greenhouse)",
    subtitle: "Automated Greenhouse Telemetry & Actuator Portal",
    category: "IoT & Cloud Architecture",
    period: "2025",
    overview: "Led a team of 4 to design and build an automated greenhouse telemetry portal. Developed Python Flask backend and Docker microservices deployed on Google Cloud Run.",
    highlights: [
      "Built real-time MQTT sensor data ingestion pipelines and background telemetry cron schedulers.",
      "Managed sensor state databases and actuator control interfaces with ESP32 hardware integrations.",
      "Coordinated Agile/Scrum sprints and established Git CI/CD automated deployment pipelines."
    ],
    stack: ["Python", "Flask", "Docker", "GCP Cloud Run", "MQTT", "ESP32", "CI/CD"],
    links: {
      github: "https://github.com/Tamatimtam",
      demo: "#"
    }
  },
  kertasfolio: {
    title: "KertasFolio",
    subtitle: "High-Performance Document Generator & Dynamic Renderer",
    category: "Frontend & Web Apps",
    period: "2025",
    overview: "Fullstack web application built with Next.js & TypeScript for rapid document generation and interactive state handling. Designed modular REST APIs and optimized dynamic print rendering pipelines.",
    highlights: [
      "Zero-latency offline document persistence using client-side IndexedDB.",
      "Engineered pixel-perfect dynamic print-to-PDF rendering with Vanilla CSS styling.",
      "Clean architecture with reusable component patterns and strict TypeScript types."
    ],
    stack: ["Next.js", "TypeScript", "REST APIs", "IndexedDB", "Vanilla CSS"],
    links: {
      github: "https://github.com/Tamatimtam",
      demo: "#"
    }
  }
};

export function initProjectModal() {
  const modalBackdrop = document.getElementById("projectModal");
  if (!modalBackdrop) return;

  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalOverview = document.getElementById("modalOverview");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const modalGithub = document.getElementById("modalGithub");
  const modalDemo = document.getElementById("modalDemo");
  const closeBtn = document.getElementById("modalCloseBtn");

  function openModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
    if (modalCategory) modalCategory.textContent = `${data.category} • ${data.period}`;
    if (modalOverview) modalOverview.textContent = data.overview;

    if (modalHighlights) {
      modalHighlights.innerHTML = data.highlights
        .map(hl => `<li>${hl}</li>`)
        .join("");
    }

    if (modalStack) {
      modalStack.innerHTML = data.stack
        .map(tech => `<span class="tech-badge">${tech}</span>`)
        .join("");
    }

    if (modalGithub) modalGithub.href = data.links.github || "https://github.com/Tamatimtam";
    if (modalDemo) {
      if (data.links.demo && data.links.demo !== "#") {
        modalDemo.href = data.links.demo;
        modalDemo.style.display = "inline-flex";
      } else {
        modalDemo.style.display = "none";
      }
    }

    modalBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Attach triggers
  document.querySelectorAll("[data-modal-project]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute("data-modal-project");
      openModal(projectId);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("active")) {
      closeModal();
    }
  });
}
