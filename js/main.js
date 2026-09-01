/**
 * MAIN.JS
 * Application bootstrapper for Pratama's Portfolio.
 */

import { initProjectModal } from './project-modal.js';
import { initContactForm } from './contact-form.js';
import { initScrollEffects } from './scroll-effects.js';

document.addEventListener('DOMContentLoaded', () => {
  initProjectModal();
  initContactForm();
  initScrollEffects();
  
  console.log("%c✦ Pratama Varian Portfolio Loaded ✦", "color: #FFCB8B; background: #231816; font-size: 14px; padding: 6px 12px; border-radius: 999px; font-weight: bold;");
});
