/**
 * EXTERNAL-LINKS.JS
 * Stylish, tactile external link confirmation modal.
 * Features heavy video-game UI physics, dynamic destination transparency,
 * and keyboard/screen-reader accessibility.
 */

// Memory cache of URLs confirmed in the active browser session.
// Prevents annoying the user with repetitive prompts if they revisit links.
const sessionApprovedUrls = new Set();

// 10 Playful, conversational copy variations for the modal
const COPY_VARIATIONS = [
  {
    lead: "You're about to leave this little corner of the internet.",
    reassure: "Nothing suspicious, that's just where this project lives."
  },
  {
    lead: "Hold on, we're taking a quick trip outside the portfolio.",
    reassure: "Don't worry, no popups or weird trackers over there."
  },
  {
    lead: "Whoa there! Stepping into the wild web for a second.",
    reassure: "Promise it's safe, it's just where the code actually runs."
  },
  {
    lead: "Transporting you to another server in 3, 2, 1...",
    reassure: "Just making sure you actually wanted to click that."
  },
  {
    lead: "Exiting my personal digital sandbox.",
    reassure: "I'll keep your seat warm right here until you get back."
  },
  {
    lead: "Heads up! We're jumping into a different tab.",
    reassure: "Nothing sketchy, just showing you the real thing in action."
  },
  {
    lead: "Taking an exit off the portfolio highway.",
    reassure: "Full transparency: that's the exact URL you're heading to."
  },
  {
    lead: "About to launch you beyond this domain.",
    reassure: "Safe travels through the internet cosmos, my friend."
  },
  {
    lead: "Departing Pratama's domain. Fasten your seatbelt.",
    reassure: "It's all good, that's just the live deployment link."
  },
  {
    lead: "Quick detour coming up!",
    reassure: "Just keeping it 100% transparent before we bounce."
  }
];

let lastCopyIndex = -1;

function getRandomCopy() {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * COPY_VARIATIONS.length);
  } while (nextIndex === lastCopyIndex && COPY_VARIATIONS.length > 1);
  lastCopyIndex = nextIndex;
  return COPY_VARIATIONS[nextIndex];
}

let pendingDestination = null;
let pendingTarget = '_blank';
let lastFocusedElement = null;
let isModalOpen = false;

/**
 * Determine whether a link points outside of the portfolio website.
 */
export function isExternalLink(element) {
  if (!element || !element.getAttribute) return false;
  const anchor = element.closest('a');
  if (!anchor) return false;
  
  const href = anchor.getAttribute('href');
  if (!href) return false;

  const trimmed = href.trim();
  
  // Ignore in-page hash jumps, mailto, tel, javascript
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('javascript:')
  ) {
    return false;
  }

  // Ignore relative file links (e.g. assets/docs/Loka.pdf)
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('//')) {
    return false;
  }

  try {
    const targetUrl = new URL(trimmed, window.location.href);
    
    // Different domain/hostname is always external
    if (targetUrl.hostname !== window.location.hostname) {
      return true;
    }

    // Same hostname check (e.g. for GitHub Pages project sites like /pnj-skripsi-page-formatter/)
    const currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
    const targetPath = targetUrl.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
    if (currentPath !== targetPath && !targetPath.startsWith(currentPath + '/')) {
      return true;
    }
  } catch (e) {
    return false;
  }

  return false;
}

/**
 * Bootstraps the External Link Modal system.
 */
export function initExternalLinkModal() {
  const modalBackdrop = document.getElementById('extModal');
  if (!modalBackdrop) return;

  const modalContainer = modalBackdrop.querySelector('.ext-modal-container');
  const modalTitle = document.getElementById('extModalTitle');
  const leadDisplay = document.getElementById('extModalLeadText');
  const reassureDisplay = document.getElementById('extModalReassureText');
  const urlDisplay = document.getElementById('extModalUrl');
  const urlBox = modalBackdrop.querySelector('.ext-modal-url-box');
  const cancelBtn = document.getElementById('extModalCancel');
  const confirmBtn = document.getElementById('extModalConfirm');
  const closeBtn = document.getElementById('extModalCloseBtn');
  const actionButtons = modalBackdrop.querySelectorAll('.ext-modal-actions .btn-pill');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Tactile Button Physics for Modal Actions
  setupButtonTactilePhysics(cancelBtn, confirmBtn);

  // 2. Open Modal with GSAP Physical Weight
  function openModal(destinationUrl, targetAttr, triggerElement) {
    pendingDestination = destinationUrl;
    pendingTarget = targetAttr || '_blank';
    lastFocusedElement = triggerElement || document.activeElement;
    isModalOpen = true;

    // Pick a fresh randomized copy pairing (non-repeating)
    const copy = getRandomCopy();
    if (leadDisplay) leadDisplay.textContent = copy.lead;
    if (reassureDisplay) reassureDisplay.textContent = copy.reassure;

    // Display transparent full URL
    if (urlDisplay) {
      urlDisplay.textContent = destinationUrl;
      urlDisplay.title = destinationUrl;
    }

    // Lock page scroll & display backdrop
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    modalBackdrop.classList.add('open', 'active');

    // Accessibility focus management
    if (prefersReduced || typeof gsap === 'undefined') {
      modalBackdrop.style.opacity = '1';
      if (modalContainer) {
        modalContainer.style.transform = 'none';
        modalContainer.style.opacity = '1';
      }
      if (confirmBtn) confirmBtn.focus();
      return;
    }

    // Heavy, physical GSAP arrival sequence
    // 1) Background dims
    // 2) Chassis enters displaced, snaps with slight overshoot, settles
    // 3) Heading arrives a fraction later
    // 4) URL follows
    // 5) Buttons settle in last
    const tl = gsap.timeline({
      onComplete: () => {
        if (confirmBtn) confirmBtn.focus();
      }
    });

    // Reset initial states
    gsap.set(modalBackdrop, { opacity: 0 });
    gsap.set(modalContainer, {
      scale: 0.88,
      y: 42,
      rotation: -1.8,
      opacity: 0,
      transformOrigin: "center center"
    });
    if (modalTitle) gsap.set(modalTitle, { y: 14, opacity: 0 });
    if (urlBox) gsap.set(urlBox, { y: 16, scale: 0.95, opacity: 0 });
    if (actionButtons.length) gsap.set(actionButtons, { y: 14, opacity: 0 });

    // Step 1: Backdrop reactive dim
    tl.to(modalBackdrop, {
      opacity: 1,
      duration: 0.2,
      ease: "power2.out"
    });

    // Step 2 & 3: Chassis snaps with punch & overshoot
    tl.to(modalContainer, {
      scale: 1,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 0.38,
      ease: "back.out(2.4)",
      force3D: true
    }, "-=0.12");

    // Step 4: Heading arrives a fraction later
    if (modalTitle) {
      tl.to(modalTitle, {
        y: 0,
        opacity: 1,
        duration: 0.25,
        ease: "power3.out"
      }, "-=0.22");
    }

    // Step 5: URL box follows
    if (urlBox) {
      tl.to(urlBox, {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.28,
        ease: "back.out(1.8)"
      }, "-=0.18");
    }

    // Step 6: Buttons settle in last
    if (actionButtons.length) {
      tl.to(actionButtons, {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.22,
        ease: "power2.out"
      }, "-=0.18");
    }
  }

  // 3. Close Modal with "Pulling Itself Back Together" Retraction
  function closeModal(onComplete) {
    if (!isModalOpen) return;
    isModalOpen = false;

    const finalize = () => {
      modalBackdrop.classList.remove('open', 'active');
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
      if (onComplete) onComplete();
    };

    if (prefersReduced || typeof gsap === 'undefined') {
      finalize();
      return;
    }

    // Retraction motion: compresses slightly and disappears swiftly
    const tl = gsap.timeline({ onComplete: finalize });

    tl.to(modalContainer, {
      scale: 0.92,
      y: 12,
      opacity: 0,
      duration: 0.18,
      ease: "power2.in"
    })
    .to(modalBackdrop, {
      opacity: 0,
      duration: 0.15,
      ease: "power1.in"
    }, "-=0.1");
  }

  // 4. Confirm Navigation ("let's go!")
  function confirmNavigation() {
    if (!pendingDestination) return;

    const url = pendingDestination;
    const target = pendingTarget || '_blank';

    // Mark as session-approved to remove repetitive friction
    sessionApprovedUrls.add(url);

    if (prefersReduced || typeof gsap === 'undefined') {
      window.open(url, target, 'noopener,noreferrer');
      closeModal();
      return;
    }

    // Launch punch on confirm button before navigating
    gsap.to(confirmBtn, {
      scale: 0.92,
      y: 2,
      duration: 0.08,
      ease: "power2.out",
      onComplete: () => {
        window.open(url, target, 'noopener,noreferrer');
        closeModal();
      }
    });
  }

  // Event Listeners for Modal Buttons
  if (confirmBtn) {
    confirmBtn.addEventListener('click', (e) => {
      e.preventDefault();
      confirmNavigation();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  // Backdrop click outside closes modal
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  // Keyboard Accessibility: Escape -> neva' mind, Enter -> let's go!, Tab trapping
  window.addEventListener('keydown', (e) => {
    if (!isModalOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'Enter') {
      // If user presses Enter while modal is open, trigger primary action
      e.preventDefault();
      confirmNavigation();
    } else if (e.key === 'Tab') {
      // Focus trap within modal
      const focusable = modalBackdrop.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
  });

  // 5. Global Capturing Click Listener for External Links
  // Capturing phase ensures we catch links before stopPropagation on inner elements
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;

    // Verify if it's genuinely external
    if (!isExternalLink(anchor)) return;

    const destinationUrl = anchor.getAttribute('href').trim();
    const targetAttr = anchor.getAttribute('target') || '_blank';

    // If user already approved this exact link during this session, let them proceed smoothly
    if (sessionApprovedUrls.has(destinationUrl)) {
      return;
    }

    // Intercept navigation and display personality modal
    e.preventDefault();
    e.stopImmediatePropagation();

    openModal(destinationUrl, targetAttr, anchor);
  }, true);
}

/**
 * Adds high-energy video-game tactile physics to modal buttons.
 */
function setupButtonTactilePhysics(cancelBtn, confirmBtn) {
  const buttons = [cancelBtn, confirmBtn].filter(Boolean);

  buttons.forEach((btn) => {
    // Hover micro-lift & slight scale response
    btn.addEventListener('mouseenter', () => {
      if (typeof gsap === 'undefined') return;
      gsap.to(btn, {
        y: -2,
        scale: 1.03,
        duration: 0.16,
        ease: "back.out(2.5)",
        overwrite: "auto"
      });
    });

    btn.addEventListener('mouseleave', () => {
      if (typeof gsap === 'undefined') return;
      gsap.to(btn, {
        y: 0,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto"
      });
    });

    // Mousedown tactile compression
    btn.addEventListener('mousedown', () => {
      if (typeof gsap === 'undefined') return;
      gsap.to(btn, {
        scale: 0.92,
        y: 2,
        duration: 0.08,
        ease: "power2.out",
        overwrite: "auto"
      });
    });

    // Mouseup snappy release
    btn.addEventListener('mouseup', () => {
      if (typeof gsap === 'undefined') return;
      gsap.to(btn, {
        scale: 1.02,
        y: -1,
        duration: 0.15,
        ease: "back.out(3.0)",
        overwrite: "auto"
      });
    });
  });
}
