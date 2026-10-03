/**
 * KANDAN VILLAS - MAIN CONTROLLER
 * Initializes luxury navigation, menu explorer, scroll reveal, experiences & modules
 */

import { MENU_ITEMS, EXPERIENCES } from './data.js';
import { initLanguageSwitcher, getLanguage } from './language.js';
import { initFoodStory } from './foodStory.js';
import { initGallery } from './gallery.js';
import { initBookingModal } from './booking.js';

let activeCategory = 'all';
let isMenuExpanded = false;

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFoodExplorer();
  initExperiences();
  initFoodStory();
  initGallery();
  initBookingModal();
  initLanguageSwitcher();
  initScrollAnimations();
});

// 1. STICKY LUXURY NAVIGATION & MOBILE DRAWER
function initNavigation() {
  const navbar = document.getElementById('main-navbar');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');

  // Handle Navbar Scroll Transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-[#07120E]/90', 'backdrop-blur-md', 'border-b', 'border-[#C5A059]/20', 'shadow-2xl');
      navbar.classList.remove('bg-transparent', 'border-transparent');
    } else {
      navbar.classList.remove('bg-[#07120E]/90', 'backdrop-blur-md', 'border-b', 'border-[#C5A059]/20', 'shadow-2xl');
      navbar.classList.add('bg-transparent', 'border-transparent');
    }
  });

  // Mobile Drawer Toggle
  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileDrawer.classList.remove('translate-x-full');
      document.body.style.overflow = 'hidden';
    });
  }

  if (mobileMenuClose && mobileDrawer) {
    mobileMenuClose.addEventListener('click', () => {
      mobileDrawer.classList.add('translate-x-full');
      document.body.style.overflow = '';
    });
  }

  // Close mobile drawer when clicking any nav link
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileDrawer) {
        mobileDrawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
      }
    });
  });

  // Smooth Active Nav Link Spy
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active', 'text-[#DFC07D]');
          } else {
            link.classList.remove('active', 'text-[#DFC07D]');
          }
        });
      }
    });
  });
}

// 2. FOOD EXPLORER SECTION (6 INITIAL DISHES + EXPANDABLE)
function initFoodExplorer() {
  const menuContainer = document.getElementById('food-menu-grid');
  const toggleMenuBtn = document.getElementById('menu-expand-btn');
  const filterButtons = document.querySelectorAll('.menu-filter-btn');

  if (!menuContainer) return;

  function renderMenu() {
    const lang = getLanguage();
    
    // Filter items
    let filtered = MENU_ITEMS;
    if (activeCategory !== 'all') {
      filtered = MENU_ITEMS.filter((item) => item.category === activeCategory);
    }

    // Determine slice based on expanded state
    const itemsToShow = isMenuExpanded ? filtered : filtered.slice(0, 6);

    menuContainer.innerHTML = itemsToShow.map((item) => {
      const title = lang === 'ta' ? item.tamilName : (lang === 'si' ? item.sinhalaName : item.name);
      const desc = item.description[lang] || item.description.en;
      const catLabel = item.categoryLabel[lang] || item.categoryLabel.en;

      return `
        <div class="menu-card group relative bg-[#0D1F18] border border-neutral-800/80 rounded-2xl overflow-hidden hover:border-[#C5A059]/50 transition-all duration-500 hover:-translate-y-1 shadow-lg hover:shadow-2xl flex flex-col justify-between">
          <div class="relative h-60 overflow-hidden">
            <img 
              src="${item.image}" 
              alt="${item.name}" 
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0D1F18] via-transparent to-transparent opacity-80"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="px-3 py-1 bg-[#07120E]/80 backdrop-blur-md border border-[#C5A059]/40 text-[#DFC07D] text-[11px] font-semibold tracking-wider uppercase rounded-full">
                ${catLabel}
              </span>
              ${item.isVeg ? `
                <span class="px-2.5 py-1 bg-[#2C5E3B]/80 backdrop-blur-md text-emerald-200 text-[11px] font-medium rounded-full flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Pure Veg
                </span>
              ` : `
                <span class="px-2.5 py-1 bg-amber-900/80 backdrop-blur-md text-amber-200 text-[11px] font-medium rounded-full flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Non-Veg
                </span>
              `}
            </div>
            <div class="absolute bottom-3 right-4">
              <span class="text-[#DFC07D] font-serif-luxury text-xl font-bold bg-[#07120E]/85 backdrop-blur-sm px-3 py-1 rounded-lg border border-[#C5A059]/30">
                ${item.priceFormatted}
              </span>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-serif-luxury text-2xl text-white group-hover:text-[#DFC07D] transition-colors mb-2">
                ${title}
              </h3>
              <p class="text-neutral-400 text-sm leading-relaxed mb-4">
                ${desc}
              </p>
            </div>

            <div class="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
              <a 
                href="menu.html?item=${item.id}" 
                class="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C5A059] font-semibold hover:text-white transition-colors">
                <span data-i18n="btnViewRecipe">Explore Heritage & Ritual</span>
                <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
              <button 
                type="button" 
                data-booking-type="dining" 
                class="open-reservation-btn p-2 rounded-full bg-neutral-800 hover:bg-[#C5A059] text-neutral-300 hover:text-[#07120E] transition-all"
                title="Reserve Table for this dish">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Re-bind booking buttons
    document.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('reservation-modal')?.classList.remove('hidden');
        document.getElementById('reservation-modal')?.classList.add('flex');
      });
    });

    // Update expand button text
    if (toggleMenuBtn) {
      const toggleSpan = toggleMenuBtn.querySelector('span');
      if (toggleSpan) {
        if (isMenuExpanded) {
          toggleSpan.setAttribute('data-i18n', 'btnCollapseMenu');
        } else {
          toggleSpan.setAttribute('data-i18n', 'btnExploreMenu');
        }
      }
    }
  }

  // Filter pills click
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('bg-[#C5A059]', 'text-[#07120E]', 'font-bold');
        b.classList.add('bg-neutral-900', 'text-neutral-400', 'hover:text-white');
      });
      btn.classList.add('bg-[#C5A059]', 'text-[#07120E]', 'font-bold');
      btn.classList.remove('bg-neutral-900', 'text-neutral-400');
      activeCategory = btn.getAttribute('data-category') || 'all';
      renderMenu();
    });
  });

  // Expand / Collapse Menu Click
  if (toggleMenuBtn) {
    toggleMenuBtn.addEventListener('click', () => {
      isMenuExpanded = !isMenuExpanded;
      renderMenu();
    });
  }

  // Language update hook
  window.addEventListener('kandan:languageChanged', () => {
    renderMenu();
  });

  // Initial render
  renderMenu();
}

// 3. HOTEL EXPERIENCES & RESIDENCES
function initExperiences() {
  const container = document.getElementById('experiences-container');
  if (!container) return;

  function renderExperiences() {
    const lang = getLanguage();

    container.innerHTML = EXPERIENCES.map((exp, idx) => {
      const isReversed = idx % 2 !== 0;
      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center reveal-on-scroll">
          <div class="lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}">
            <div class="relative group overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
              <img 
                src="${exp.image}" 
                alt="${exp.title.en}" 
                loading="lazy" 
                class="w-full h-80 md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute top-6 left-6">
                <span class="font-serif-luxury text-4xl font-bold text-[#DFC07D]/90 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-[#C5A059]/30">
                  ${exp.number}
                </span>
              </div>
              <div class="absolute bottom-6 left-6 right-6">
                <span class="text-xs uppercase tracking-widest text-[#DFC07D] font-medium">Highlight</span>
                <p class="text-white text-sm font-medium mt-1">${exp.highlight}</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'} space-y-5">
            <span class="text-xs font-semibold tracking-widest text-[#C5A059] uppercase">
              ${exp.subtitle[lang] || exp.subtitle.en}
            </span>
            <h3 class="font-serif-luxury text-3xl md:text-4xl text-white leading-tight">
              ${exp.title[lang] || exp.title.en}
            </h3>
            <p class="text-neutral-300 leading-relaxed font-light text-base">
              ${exp.description[lang] || exp.description.en}
            </p>
            <div class="pt-2">
              <button 
                type="button" 
                data-booking-type="stay" 
                class="open-reservation-btn inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#C5A059] text-[#DFC07D] hover:bg-[#C5A059] hover:text-[#07120E] font-medium text-xs uppercase tracking-widest transition-all">
                <span>Inquire & Reserve</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Re-attach booking triggers
    document.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('reservation-modal')?.classList.remove('hidden');
        document.getElementById('reservation-modal')?.classList.add('flex');
      });
    });
  }

  window.addEventListener('kandan:languageChanged', () => {
    renderExperiences();
  });

  renderExperiences();
}

// 4. SCROLL REVEAL ANIMATIONS
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    revealObserver.observe(el);
  });
}
