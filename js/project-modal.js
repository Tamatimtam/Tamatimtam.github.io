/**
 * PROJECT-MODAL.JS
 * Interactive deep-dive modal dialog with architecture highlights,
 * project inquiry triggers, Lokatani slideshow gallery, and inline PDF reader.
 */

import { openKineticModal, closeKineticModal } from './motion-system.js';

const projectData = {
  soar: {
    category: "Security SOAR & SIEM",
    title: "SOAR Security Dashboard",
    subtitle: "Enterprise Threat Orchestration & ClickHouse Analytics",
    overview: "Architected and containerized a high-throughput security orchestration and automated response (SOAR) dashboard integrated with Wazuh SIEM, ClickHouse, and threat intelligence feeds. Accelerated analytical queries by 50% over legacy Elasticsearch while supporting asynchronous incident triage.",
    highlights: [
      "Integrated Wazuh SIEM log pipelines, normalizers, and custom detection rule sets.",
      "Threat intelligence enrichment via OpenCTI, AlienVault OTX, Shodan, and AbuseIPDB.",
      "Engineered decoupled background task workers using Python, Redis Pub/Sub, and ClickHouse.",
      "Full infrastructure containerization using Docker Compose on Ubuntu Server with OPNsense firewalls."
    ],
    stack: ["Python", "Flask", "ClickHouse", "Wazuh SIEM", "Redis Pub/Sub", "PostgreSQL", "Docker", "OpenCTI"],
    isInquiryOnly: true,
    inquiryEmail: "mailto:pratamasiregar.business@gmail.com?subject=Inquiry%20Regarding%20SOAR%20Dashboard%20Architecture"
  },
  sdsn: {
    category: "Interactive Web Portal",
    title: "SDSN Southeast Asia",
    subtitle: "Sustainable Development Solutions Network Portal",
    overview: "Standalone Next.js portal built for SDSN Indonesia to empower regional sustainable development policy initiatives with interactive storytelling, 2D physics simulations, and responsive telemetry visualization.",
    highlights: [
      "Interactive SDG data storytelling powered by Matter.js 2D physics and GSAP ScrollTrigger.",
      "Modular REST API data ingestion with optimized server-side rendering and asset pipelines.",
      "Achieved 30%+ faster page load speeds and smooth navigation with Lenis smooth scroll."
    ],
    stack: ["Next.js 14", "TypeScript", "GSAP ScrollTrigger", "Matter.js", "Lenis", "Vanilla CSS", "REST APIs"],
    githubUrl: "https://github.com/Tamatimtam/SDSN",
    demoUrl: "https://sdsnindonesia.org"
  },
  lokagrow: {
    category: "IoT & Cloud Automation",
    title: "LokaGrow Smart Greenhouse",
    subtitle: "Automated Telemetry & Microclimate Actuator Network (Capstone PBL)",
    overview: "End-to-end IoT monitoring and automated greenhouse control system engineered in collaboration with Lokatani urban farming. Captures real-time temperature, humidity, and light metrics to automate misting and airflow actuators.",
    highlights: [
      "Engineered ESP32 microcontroller telemetry pipelines communicating via MQTT protocols.",
      "Deployed Python Flask backend and telemetry microservices as Docker containers on Google Cloud Run.",
      "Successfully completed a 2-week intensive pilot at Lokatani's facility, delivering a validated PoC."
    ],
    stack: ["Google Cloud Run", "Python Flask", "MQTT", "ESP32", "Docker", "SQLite", "Vanilla JS"],
    githubUrl: "https://github.com/Tamatimtam/Lokatech-Greenhouse-Monitoring",
    demoUrl: "https://lokagrow.vercel.app",
    pdfUrl: "assets/docs/Loka.pdf",
    pdfTitle: "LokaGrow Smart Greenhouse — Technical Report",
    gallery: [
      { file: "Hardware Architecture.jpeg", caption: "Hardware Architecture & Microcontroller Schematics" },
      { file: "1764809608807System Architecture.jpeg", caption: "End-to-End System & Cloud Architecture" },
      { file: "Main Monitoring Dashboard.jpeg", caption: "Main Real-time Telemetry Dashboard" },
      { file: "Mobile Dashboard page.jpeg", caption: "Mobile Responsive Monitoring View" },
      { file: "Detailed Plants Stats Page.jpeg", caption: "Detailed Plant Microclimate Statistics" },
      { file: "Functional Testing di Lokasi Greenhouse.jpeg", caption: "Functional Testing at Greenhouse Facility" },
      { file: "Foto Tim Setelah Selesai Pemasangan.jpeg", caption: "Capstone Engineering Team on Deployment" }
    ]
  },
  kertasfolio: {
    category: "Fullstack Web Application",
    title: "KertasFolio",
    subtitle: "Tactile WYSIWYG Document & CV Builder",
    overview: "Print-paper styled fullstack document and CV builder built with Next.js, featuring client-side IndexedDB persistence, tactile typography, and local REST API capabilities.",
    highlights: [
      "WYSIWYG live layout engine with dynamic print-to-PDF rendering pipelines.",
      "Client-side persistence using IndexedDB for seamless offline-first document editing.",
      "Zero UI library bloat—crafted with pure Vanilla CSS and semantic components."
    ],
    stack: ["Next.js", "TypeScript", "IndexedDB", "Vanilla CSS", "PDF Engine"],
    githubUrl: "https://github.com/Tamatimtam/KertasFolio",
    demoUrl: "https://kertasfolio.vercel.app/"
  },
  algostudio: {
    category: "Client-Side WASM & Benchmarking",
    title: "AlgoStudio",
    subtitle: "In-Browser WebAssembly Python & SQL Algorithm Workbench",
    overview: "Zero-backend algorithmic study and interview practice workbench powered by Pyodide WebAssembly. Executes Python and SQLite test suites entirely client-side with dedicated Web Worker isolation, chaos watchdog timers, and curated problem variations.",
    highlights: [
      "Integrated Pyodide WebAssembly engine executing Python 3 & SQLite in-browser with sub-millisecond local compute latency.",
      "Chaos engineering watchdog: isolated Web Worker thread with a 5.0s auto-kill timer preventing UI freezes on accidental infinite loops.",
      "Curated problem ledger featuring deceptive interview variations (Min-Heap, Max-Heap, Two-Queue O(N) linear merge, Interval DP, and SQL window queries).",
      "Interactive CodeMirror workspace with live syntax highlighting, autocomplete dictionaries, tab management, and automated test runners."
    ],
    stack: ["WebAssembly", "Pyodide", "Web Workers", "Python", "SQLite", "JavaScript", "CodeMirror"],
    githubUrl: "https://github.com/Tamatimtam/interview-bench",
    demoUrl: "https://tamatimtam.github.io/interview-bench/"
  }
};
export function initProjectModal() {
  // Project Details Modal Elements
  const projectModal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalOverview = document.getElementById("modalOverview");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const modalActions = document.getElementById("modalActionsArea");
  const modalExtraSection = document.getElementById("modalExtraSection");

  // Inline PDF Modal Elements
  const pdfModal = document.getElementById("pdfModal");
  const pdfModalCloseBtn = document.getElementById("pdfModalCloseBtn");
  const pdfViewerFrame = document.getElementById("pdfViewerFrame");
  const pdfModalTitle = document.getElementById("pdfModalTitle");
  const pdfDownloadLink = document.getElementById("pdfDownloadLink");
  const pdfNewTabLink = document.getElementById("pdfNewTabLink");

  function isAnyModalOpen() {
    const isProjOpen = projectModal && (projectModal.classList.contains("open") || projectModal.classList.contains("active"));
    const isPdfOpen = pdfModal && (pdfModal.classList.contains("open") || pdfModal.classList.contains("active"));
    return isProjOpen || isPdfOpen;
  }

  function syncBodyScrollLock() {
    if (isAnyModalOpen()) {
      document.body.classList.add("modal-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  }

  // Open Project Details Modal
  function openProjectModal(projectKey) {
    const data = projectData[projectKey];
    if (!data || !projectModal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalOverview.textContent = data.overview;

    modalHighlights.innerHTML = data.highlights
      .map(item => `<li>${item}</li>`)
      .join("");

    modalStack.innerHTML = data.stack
      .map(tech => `<span class="tech-badge" style="font-size: 13px; padding: 4px 10px;">${tech}</span>`)
      .join("");

    // Render Gallery if project has photos (e.g. LokaGrow)
    if (data.gallery && data.gallery.length > 0) {
      let gIdx = 0;
      modalExtraSection.innerHTML = `
        <div style="margin-bottom: 24px;">
          <h4 style="font-size: 13px; font-weight: 700; color: var(--text-light-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">Hardware & Deployment Gallery (${data.gallery.length} Photos)</h4>
          <div class="modal-gallery-wrapper">
            <div class="modal-gallery-img-box">
              <img id="modalGalleryImg" src="assets/images/lokatani/${data.gallery[0].file}" alt="Lokatani Photo" class="modal-gallery-img">
            </div>
            <div class="modal-gallery-bar">
              <span class="modal-gallery-caption" id="modalGalleryCaption">${data.gallery[0].caption}</span>
              <div style="display: flex; gap: 8px;">
                <button class="modal-gallery-btn" id="mGalPrev" aria-label="Previous image">←</button>
                <button class="modal-gallery-btn" id="mGalNext" aria-label="Next image">→</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const imgEl = document.getElementById("modalGalleryImg");
      const capEl = document.getElementById("modalGalleryCaption");
      
      document.getElementById("mGalPrev")?.addEventListener("click", (e) => {
        e.stopPropagation();
        gIdx = (gIdx - 1 + data.gallery.length) % data.gallery.length;
        imgEl.src = `assets/images/lokatani/${data.gallery[gIdx].file}`;
        capEl.textContent = data.gallery[gIdx].caption;
      });
      
      document.getElementById("mGalNext")?.addEventListener("click", (e) => {
        e.stopPropagation();
        gIdx = (gIdx + 1) % data.gallery.length;
        imgEl.src = `assets/images/lokatani/${data.gallery[gIdx].file}`;
        capEl.textContent = data.gallery[gIdx].caption;
      });
    } else {
      modalExtraSection.innerHTML = "";
    }

    // Dynamic Action Buttons
    let actionsHtml = "";
    if (data.isInquiryOnly) {
      actionsHtml += `
        <a href="${data.inquiryEmail}" class="btn-pill btn-pill-primary">
          <span>Contact Me to Learn More</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </a>
      `;
    }
    if (data.githubUrl) {
      actionsHtml += `
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-gold">
          <span>View GitHub Repo</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      `;
    }
    if (data.pdfUrl) {
      actionsHtml += `
        <button type="button" class="btn-pill btn-pill-primary" id="modalOpenPdfBtn" data-pdf-src="${data.pdfUrl}" data-pdf-name="${data.pdfTitle || 'Technical Report'}">
          <span>Read PDF Report (Modal)</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </button>
      `;
    }
    if (data.demoUrl) {
      actionsHtml += `
        <a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-primary">
          <span>Live Demonstration</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
        </a>
      `;
    }

    modalActions.innerHTML = actionsHtml;

    // Connect modal internal PDF button
    document.getElementById("modalOpenPdfBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openPdfModal(data.pdfUrl, data.pdfTitle || "Technical Report");
    });

    openKineticModal(projectModal);
    syncBodyScrollLock();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    closeKineticModal(projectModal, syncBodyScrollLock);
  }

  // Open Inline PDF Reader Modal
  function openPdfModal(pdfUrl, title = "Technical Report (PDF)") {
    if (!pdfModal) return;
    if (pdfViewerFrame) pdfViewerFrame.src = pdfUrl;
    if (pdfModalTitle) pdfModalTitle.textContent = title;
    if (pdfDownloadLink) pdfDownloadLink.href = pdfUrl;
    if (pdfNewTabLink) pdfNewTabLink.href = pdfUrl;

    openKineticModal(pdfModal);
    syncBodyScrollLock();
  }

  function closePdfModal() {
    if (!pdfModal) return;
    closeKineticModal(pdfModal, () => {
      if (pdfViewerFrame) pdfViewerFrame.src = "";
      syncBodyScrollLock();
    });
  }

  // 1. Hook up all elements with data-modal-project attribute
  document.querySelectorAll("[data-modal-project]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const projectKey = btn.getAttribute("data-modal-project");
      openProjectModal(projectKey);
    });
  });

  // 2. Hook up entire project cards to open modal when clicked
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", (e) => {
      // Don't trigger if clicked on a direct interactive link/button that already handled it
      if (e.target.closest("a") || e.target.closest("button")) return;
      
      const modalBtn = card.querySelector("[data-modal-project]");
      if (modalBtn) {
        const projectKey = modalBtn.getAttribute("data-modal-project");
        openProjectModal(projectKey);
      }
    });
  });

  // 3. Hook up all inline PDF reader trigger buttons
  document.querySelectorAll("[data-open-pdf]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const pdfPath = btn.getAttribute("data-open-pdf");
      const pdfTitle = btn.getAttribute("data-pdf-title") || "Technical Report";
      openPdfModal(pdfPath, pdfTitle);
    });
  });

  // 4. Modal Close Event Listeners
  closeBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeProjectModal();
  });

  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  pdfModalCloseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closePdfModal();
  });

  pdfModal?.addEventListener("click", (e) => {
    if (e.target === pdfModal) closePdfModal();
  });

  // 5. Global Escape Key & Visibility Handling
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (pdfModal && (pdfModal.classList.contains("open") || pdfModal.classList.contains("active"))) {
        closePdfModal();
      } else if (projectModal && (projectModal.classList.contains("open") || projectModal.classList.contains("active"))) {
        closeProjectModal();
      }
    }
  });

  // Safety: reset scroll lock if page is unfocused or tab hidden without an open modal
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !isAnyModalOpen()) {
      syncBodyScrollLock();
    }
  });
}
