/**
 * MAIN.JS
 * Application bootstrapper for Pratama's Portfolio.
 */

import { initRoleRotator } from './role-rotator.js';
import { initPhotoSlider } from './photo-slider.js';
import { initExperienceAccordion } from './experience-accordion.js';
import { initProjectModal } from './project-modal.js';
import { initContactForm } from './contact-form.js';
import { initScrollEffects } from './scroll-effects.js';
import { initCertificatesMarquee } from './certificates.js';
import { initMotionSystem } from './motion-system.js';
import { initExternalLinkModal } from './external-links.js';

document.addEventListener('DOMContentLoaded', () => {
  initMotionSystem();
  initExternalLinkModal();
  initRoleRotator();
  initPhotoSlider();
  initExperienceAccordion();
  initProjectModal();
  initCertificatesMarquee();
  initContactForm();
  initScrollEffects();
  
  console.log("%c✦ Pratama Varian Portfolio Initialized ✦", "color: #FFCB8B; background: #231816; font-size: 14px; padding: 6px 14px; border-radius: 999px; font-weight: bold;");
});
