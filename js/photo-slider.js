/**
 * PHOTO-SLIDER.JS
 * Dynamically loads and slides all 31 portfolio photos from top-right.
 * Pure, unobstructed photo vistas.
 */

const photoList = [
  "IMG_20260425_192135_891.webp",
  "IMG-20260622-WA0078.jpg",
  "1770696391243.JPG",
  "1770696391256.JPG",
  "1770696391294.JPG",
  "IMG-20241122-WA0024.jpg",
  "IMG_20251012_163331.jpg",
  "IMG_20251012_190705.jpg",
  "IMG-20260830-WA0061.jpg",
  "IMG-20260606-WA0017.jpg",
  "IMG-20260513-WA0055.jpg",
  "IMG-20260813-WA0025.jpg",
  "IMG-20260416-WA0012.jpg",
  "IMG-20260418-WA0035.jpg",
  "IMG_20250802_134708.jpg",
  "IMG-20250619-WA0006.jpg",
  "IMG-20250619-WA0026.jpg",
  "IMG_20250618_162219.jpg",
  "IMG_20250112_184548.jpg",
  "IMG-20250117-WA0017.jpg",
  "IMG-20251020-WA0018.jpg",
  "IMG-20251029-WA0072.jpg",
  "IMG-20251101-WA0020.jpg",
  "IMG-20251219-WA0032.jpg",
  "IMG_20240615_124031.jpg",
  "IMG-20240620-WA0034.jpg",
  "IMG-20240702-WA0028.jpg",
  "IMG-20240703-WA0045.jpg",
  "IMG-20240704-WA0012.jpg",
  "IMG-20240903-WA0010.jpg",
  "MYXJ_20250201111537861_save.jpg"
];

export function initPhotoSlider() {
  const sliderWrapper = document.getElementById("photoSliderWrapper");
  if (!sliderWrapper) return;

  // Generate slide elements dynamically
  sliderWrapper.innerHTML = photoList
    .map((filename, i) => `
      <div class="photo-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
        <img src="assets/images/portfolio_photos/${filename}" alt="Tama Vista ${i + 1}" class="photo-slide-img" loading="${i < 3 ? 'eager' : 'lazy'}">
      </div>
    `)
    .join("");

  const slides = sliderWrapper.querySelectorAll(".photo-slide");
  let activeIndex = 0;
  let autoplayTimer = null;

  function showSlide(newIndex) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev-slide");
      if (i === activeIndex && i !== newIndex) {
        slide.classList.add("prev-slide");
      }
    });

    activeIndex = (newIndex + photoList.length) % photoList.length;
    slides[activeIndex].classList.add("active");
  }

  function nextSlide() {
    showSlide(activeIndex + 1);
  }

  function startAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(nextSlide, 3200);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  sliderWrapper.addEventListener("mouseenter", stopAutoplay);
  sliderWrapper.addEventListener("mouseleave", () => {
    if (isObserverVisible && !document.hidden) startAutoplay();
  });

  // Pause autoplay when tab is hidden or when the slider is scrolled out of view
  let isObserverVisible = true;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isObserverVisible = entry.isIntersecting;
      if (isObserverVisible && !document.hidden) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(sliderWrapper);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoplay();
    } else if (isObserverVisible) {
      startAutoplay();
    }
  });

  startAutoplay();
}
