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
    subtitle: "Security Log Ingestion & Fast Threat Hunting Dashboard",
    overview: "I built this dashboard to make security log hunting much faster and less painful. It connects to Wazuh SIEM to pull incoming server logs, checks suspicious IPs against threat intelligence feeds (like OpenCTI and AbuseIPDB), and stores everything in ClickHouse so you can search through millions of security events in seconds.",
    highlights: [
      "Connected Wazuh SIEM log streams with custom detection rules.",
      "Enriched suspicious IP addresses with threat feeds like OpenCTI, AbuseIPDB, and Shodan.",
      "Switched heavy analytics from Elasticsearch to ClickHouse, making search queries over 50% faster.",
      "Containerized the whole setup with Docker Compose on Ubuntu Server behind OPNsense firewalls."
    ],
    stack: ["Python", "Flask", "ClickHouse", "Wazuh SIEM", "Redis", "Docker", "OpenCTI"],
    isInquiryOnly: true,
    inquiryEmail: "mailto:pratamasiregar.business@gmail.com?subject=Inquiry%20Regarding%20SOAR%20Dashboard%20Architecture"
  },
  sdsn: {
    category: "Interactive Web Portal",
    title: "SDSN Southeast Asia",
    subtitle: "Interactive Storytelling Website & Physics Playground",
    overview: "The official company profile and policy portal for SDSN Indonesia. Instead of using a heavy framework, we built the entire site using native HTML, CSS, and vanilla JavaScript. We added 2D physics interactions with Matter.js, smooth animations with GSAP ScrollTrigger, and buttery scrolling with Lenis to make reading climate and policy reports actually fun.",
    highlights: [
      "100% native frontend built with clean HTML5, CSS3, and modern vanilla JavaScript.",
      "Interactive SDG data physics simulations using Matter.js 2D rigid bodies.",
      "Silky smooth scrolling and timeline scroll triggers powered by Lenis and GSAP.",
      "Clean modular code and optimized asset loading for snappy page loads."
    ],
    stack: ["Vanilla HTML5", "CSS3", "JavaScript", "GSAP ScrollTrigger", "Matter.js", "Lenis"],
    githubUrl: "https://github.com/Tamatimtam/SDSN",
    demoUrl: "https://sdsnindonesia.org"
  },
  lokagrow: {
    category: "IoT & Cloud Automation",
    title: "LokaGrow Smart Greenhouse",
    subtitle: "Real-Time Greenhouse Sensor Monitoring & Actuator Control",
    overview: "An IoT monitoring system we built together with Lokatani urban farming. It gathers temperature, humidity, and light readings from greenhouse sensors in real time and automatically triggers misting pumps and ventilation fans so the plants stay happy and healthy without needing someone to watch them 24/7.",
    highlights: [
      "Coded ESP32 microcontrollers to read environmental sensors and publish telemetry over MQTT.",
      "Built a lightweight Python Flask backend running as Docker containers on Google Cloud Run.",
      "Hooked up automated relays to trigger water misting and ventilation fans when thresholds are reached.",
      "Deployed the setup in a real 2-week field pilot at Lokatani's greenhouse facility."
    ],
    stack: ["ESP32", "Python Flask", "MQTT", "Google Cloud Run", "Docker", "SQLite", "Vanilla JS"],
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
    subtitle: "Paper-Styled Offline-First Document & CV Builder",
    overview: "A document editor designed to feel like working on real, tactile paper. It saves all your data directly inside your browser's IndexedDB storage—so you don't even need an internet connection and your personal info never gets sent to any third-party server. Built with pure Vanilla CSS, no bloated UI kits.",
    highlights: [
      "True offline-first architecture powered by client-side IndexedDB storage.",
      "WYSIWYG layout editor with clean CSS print styles that convert directly to sharp PDFs.",
      "Zero external UI library bloat—crafted with lightweight Vanilla CSS and TypeScript."
    ],
    stack: ["Next.js", "TypeScript", "IndexedDB", "Vanilla CSS", "Print Engine"],
    githubUrl: "https://github.com/Tamatimtam/KertasFolio",
    demoUrl: "https://kertasfolio.vercel.app/"
  },
  algostudio: {
    category: "Client-Side WASM & Benchmarking",
    title: "AlgoStudio",
    subtitle: "In-Browser Python & SQL Algorithm Workbench (Pyodide WASM)",
    overview: "A playground for grinding technical interview questions without needing to set up a local environment or ping a remote server. It runs real Python 3 and SQLite right in your browser using Pyodide WebAssembly, isolated inside a Web Worker thread with an automatic watchdog timer so your browser never locks up.",
    highlights: [
      "Runs Python 3 and SQLite locally in-browser with sub-millisecond compute using Pyodide WebAssembly.",
      "Web Worker thread sandboxing with an automatic 5.0s timeout watchdog to stop infinite loops safely.",
      "Curated collection of deceptive interview variations (Min-Heap, Max-Heap, Two-Queue linear merge, SQL window queries).",
      "Full interactive editor with live syntax highlighting, keyboard shortcuts, and automated test suite checks."
    ],
    stack: ["WebAssembly", "Pyodide", "Web Workers", "Python", "SQLite", "CodeMirror", "JavaScript"],
    githubUrl: "https://github.com/Tamatimtam/interview-bench",
    demoUrl: "https://tamatimtam.github.io/interview-bench/"
  },
  "pnj-formatter": {
    category: "Campus Utility & PDF Automation",
    title: "PNJ Skripsi Page Formatter",
    subtitle: "Browser Tool for Formatting & Splitting PNJ Thesis PDFs",
    overview: "Formatting a thesis according to Politeknik Negeri Jakarta rules is usually a huge headache with Word margins and page numbers. I made this browser tool to automate the whole process: it handles Roman front matter, Arabic body numbering, chapter bottom-center positioning, campus watermark stamping, and splits the final PDF into upload-ready chapter files. Everything runs purely on your own device.",
    highlights: [
      "Automatic Roman (i, ii) and Arabic (1, 2) pagination with PNJ BAB chapter bottom-center placement.",
      "Department auto-text footer stamping for 'Jurusan Teknik Informatika dan Komputer – Politeknik Negeri Jakarta'.",
      "One-click thesis PDF splitter producing clean submission packages (Title, Abstract, Chapters 1-5, References).",
      "100% client-side with pdf-lib and pdf.js—no documents or student data are ever uploaded to any server."
    ],
    stack: ["JavaScript", "PDF-Lib", "PDF.js", "Fontkit", "Tailwind CSS", "Client-Side Only"],
    demoUrl: "https://tamatimtam.github.io/pnj-skripsi-page-formatter/"
  },
  multinetics: {
    category: "Campus Search Engine & Academic Tools",
    title: "Multinetics Helper",
    subtitle: "Instant Journal Article Search & Proposal Prep Tools",
    overview: "Finding references on PNJ's official Multinetics journal site used to be super slow and frustrating. My friends and I scraped and indexed the articles so students can search titles, authors, and keywords with instant results, plus we added tools to extract specific PDF pages for thesis proposal defense files.",
    highlights: [
      "Instant client-side search across hundreds of Multinetics journal publications with keyword and volume filters.",
      "Proposal Skripsi PDF extraction workbench to grab required proposal pages with ease.",
      "Built by students, for students, to make finding relevant local references quick and painless."
    ],
    stack: ["Vanilla JavaScript", "PDF.js", "PDF-Lib", "Fira Sans", "JSON Database", "CSS3"],
    demoUrl: "https://multinetics-helper.github.io/"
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
