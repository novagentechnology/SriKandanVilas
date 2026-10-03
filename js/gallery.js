/**
 * KANDAN VILLAS - EDITORIAL GALLERY & FULLSCREEN LIGHTBOX
 * Masonry layout with smooth expansion and accessible keyboard lightbox
 */

import { GALLERY_ITEMS } from './data.js';
import { getLanguage } from './language.js';

let currentLightboxIndex = 0;
let isExpanded = false;

export function initGallery() {
  const galleryGrid = document.getElementById('editorial-gallery-grid');
  const toggleBtn = document.getElementById('gallery-toggle-btn');
  const lightboxModal = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (!galleryGrid) return;

  function renderGallery() {
    const lang = getLanguage();
    const itemsToDisplay = isExpanded ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, 6);

    galleryGrid.innerHTML = itemsToDisplay.map((item, index) => {
      // Dynamic editorial aspect ratio classes
      let spanClass = 'col-span-1 row-span-1 h-72 md:h-80';
      if (item.aspect === 'tall') {
        spanClass = 'col-span-1 md:col-span-1 md:row-span-2 h-72 md:h-[38rem]';
      } else if (item.aspect === 'wide') {
        spanClass = 'col-span-1 md:col-span-2 h-72 md:h-80';
      }

      return `
        <div 
          data-gallery-index="${index}"
          class="gallery-item group relative overflow-hidden rounded-2xl cursor-pointer bg-neutral-900 border border-neutral-800 shadow-xl ${spanClass} reveal-on-scroll">
          <img 
            src="${item.image}" 
            alt="${item.title.en}" 
            loading="lazy" 
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
            <span class="text-xs uppercase tracking-widest text-[#C5A059] font-medium mb-1">
              ${item.category}
            </span>
            <h4 class="font-serif-luxury text-xl md:text-2xl text-white">
              ${item.title[lang] || item.title.en}
            </h4>
            <div class="mt-3 flex items-center text-xs text-[#DFC07D] font-medium tracking-wide">
              <span>View Fullscreen</span>
              <svg class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach click triggers to open lightbox
    galleryGrid.querySelectorAll('.gallery-item').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-gallery-index'), 10);
        openLightbox(idx);
      });
    });

    // Update toggle button text based on state and language
    if (toggleBtn) {
      const toggleText = toggleBtn.querySelector('span');
      if (toggleText) {
        if (isExpanded) {
          toggleText.setAttribute('data-i18n', 'btnCollapseGallery');
        } else {
          toggleText.setAttribute('data-i18n', 'btnExploreGallery');
        }
      }
    }
  }

  // Toggle expand / collapse gallery
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderGallery();
      // Animate newly added items
      const newItems = galleryGrid.querySelectorAll('.gallery-item');
      newItems.forEach((item) => {
        item.classList.add('is-revealed');
      });
    });
  }

  // Lightbox functions
  function openLightbox(index) {
    if (index < 0 || index >= GALLERY_ITEMS.length) return;
    currentLightboxIndex = index;
    const item = GALLERY_ITEMS[index];
    const lang = getLanguage();

    if (lightboxImg) lightboxImg.src = item.image;
    if (lightboxCaption) lightboxCaption.textContent = item.title[lang] || item.title.en;
    if (lightboxCounter) lightboxCounter.textContent = `0${index + 1} / 0${GALLERY_ITEMS.length}`;

    if (lightboxModal) {
      lightboxModal.classList.remove('hidden');
      lightboxModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.add('hidden');
      lightboxModal.classList.remove('flex');
      document.body.style.overflow = '';
    }
  }

  function showNextImage() {
    const nextIdx = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
    openLightbox(nextIdx);
  }

  function showPrevImage() {
    const prevIdx = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    openLightbox(prevIdx);
  }

  // Bind controls
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);

  // Close on clicking backdrop
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Keyboard accessibility
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // Re-render gallery when language changes
  window.addEventListener('kandan:languageChanged', () => {
    renderGallery();
  });

  // Initial render
  renderGallery();
}
