/**
 * CONTACT-FORM.JS
 * Manages 1-click email copying, visual toast alerts, and contact form submission.
 */

export function initContactForm() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailTextEl = document.getElementById("emailAddressText");
  const toast = document.getElementById("toastNotice");
  const toastMsg = document.getElementById("toastMessage");
  const contactForm = document.getElementById("contactForm");

  const emailToCopy = "pratamasiregar.business@gmail.com";

  function showToast(message) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  // 1-Click Copy Email
  if (copyBtn) {
    copyBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(emailToCopy);
        showToast("Email copied to clipboard! ✨");
        
        // Quick visual button change
        const origText = copyBtn.innerHTML;
        copyBtn.innerHTML = "<span>Copied! ✓</span>";
        setTimeout(() => {
          copyBtn.innerHTML = origText;
        }, 2000);
      } catch (err) {
        // Fallback for older browsers
        const tempInput = document.createElement("input");
        tempInput.value = emailToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast("Email copied to clipboard! ✨");
      }
    });
  }

  // Contact Form Handling
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("formName")?.value.trim() || "";
      const senderEmail = document.getElementById("formEmail")?.value.trim() || "";
      const message = document.getElementById("formMessage")?.value.trim() || "";

      if (!name || !senderEmail || !message) {
        showToast("Please fill in all fields! ⚠️");
        return;
      }

      // Format mailto link
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Pratama,\n\n${message}\n\nFrom: ${name} (${senderEmail})`);
      window.location.href = `mailto:${emailToCopy}?subject=${subject}&body=${body}`;

      showToast("Opening your email client... ✉️");
      contactForm.reset();
    });
  }
}
