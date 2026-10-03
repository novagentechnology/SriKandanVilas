/**
 * Sri Kandan Villas - Main Application Logic
 * Interactive dynamic menu, real-time search & filters, direct WhatsApp ordering,
 * live opening hours checker, and lightbox image viewer.
 */

(function () {
  'use strict';

  // State Management
  let menuItems = [];
  let currentCategory = 'all';
  let searchQuery = '';
  let dietaryFilter = 'all'; // 'all', 'veg', 'non-veg'
  let sortBy = 'default';

  // DOM Elements cache
  let menuGridEl = null;
  let categoryTabsEl = null;
  let searchInputEl = null;
  let clearSearchBtnEl = null;
  let resultsCountEl = null;
  let dietaryButtons = [];
  let statusBadgeEl = null;
  let lightboxModalEl = null;
  let lightboxImgEl = null;
  let lightboxCaptionEl = null;

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initElements();
    loadMenuData();
    checkOpenStatus();
    setupEventListeners();
    renderGallery();
    renderTestimonials();
    renderValuePillars();
  });

  function initElements() {
    menuGridEl = document.getElementById('menu-items-grid');
    categoryTabsEl = document.getElementById('category-tabs-container');
    searchInputEl = document.getElementById('menu-search-input');
    clearSearchBtnEl = document.getElementById('clear-search-btn');
    resultsCountEl = document.getElementById('results-count');
    dietaryButtons = document.querySelectorAll('[data-dietary-filter]');
    statusBadgeEl = document.getElementById('store-status-badge');
    lightboxModalEl = document.getElementById('lightbox-modal');
    lightboxImgEl = document.getElementById('lightbox-image');
    lightboxCaptionEl = document.getElementById('lightbox-caption');
  }

  // Load Menu Data with optional SheetDB fetch
  async function loadMenuData() {
    const config = window.MENU_DATA?.RESTAURANT_CONFIG || {};

    // Check if SheetDB is configured
    if (config.sheetDbApiUrl && config.sheetDbApiUrl.trim() !== '') {
      try {
        if (resultsCountEl) resultsCountEl.textContent = 'Loading fresh menu...';
        const res = await fetch(config.sheetDbApiUrl);
        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData) && remoteData.length > 0) {
            menuItems = remoteData.map((item, idx) => ({
              id: item.id || `item-${idx}`,
              name: item.name,
              tamilName: item.tamilName || '',
              category: item.category || 'breads-starters',
              price: Number(item.price) || 0,
              description: item.description || '',
              isVeg: String(item.isVeg).toLowerCase() === 'true' || item.isVeg === true,
              isPopular: String(item.isPopular).toLowerCase() === 'true',
              isSignature: String(item.isSignature).toLowerCase() === 'true',
              spiceLevel: Number(item.spiceLevel) || 0,
              image: item.image || 'images/hero.jpg',
              portion: item.portion || ''
            }));
            renderCategories();
            renderMenuItems();
            return;
          }
        }
      } catch (err) {
        console.warn('SheetDB fetch failed, falling back to local menu.js data:', err);
      }
    }

    // Default: use local menu.js items
    menuItems = window.MENU_DATA?.MENU_ITEMS || [];
    renderCategories();
    renderMenuItems();
  }

  // Check Open/Closed status in Colombo Time (UTC+5:30)
  function checkOpenStatus() {
    if (!statusBadgeEl) return;
    try {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const colomboTime = new Date(utc + 3600000 * 5.5);
      const hour = colomboTime.getHours();

      // Open from 6:00 AM to 10:00 PM (hour 6 to 21:59)
      const isOpen = hour >= 6 && hour < 22;

      if (isOpen) {
        statusBadgeEl.innerHTML = `
          <span class="relative flex h-2.5 w-2.5 mr-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span class="text-xs font-semibold uppercase tracking-wider text-emerald-800">Open Now · Closes 10:00 PM</span>
        `;
        statusBadgeEl.className = 'inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 shadow-sm';
      } else {
        statusBadgeEl.innerHTML = `
          <span class="h-2.5 w-2.5 rounded-full bg-amber-500 mr-2 inline-block"></span>
          <span class="text-xs font-semibold uppercase tracking-wider text-amber-900">Closed Now · Opens 6:00 AM</span>
        `;
        statusBadgeEl.className = 'inline-flex items-center px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 shadow-sm';
      }
    } catch (e) {
      console.error(e);
    }
  }

  // Render Category Filter Tabs
  function renderCategories() {
    if (!categoryTabsEl) return;
    const categories = window.MENU_DATA?.MENU_CATEGORIES || [];

    // Calculate count per category
    const counts = { all: menuItems.length };
    menuItems.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    categoryTabsEl.innerHTML = categories
      .map((cat) => {
        const isActive = cat.id === currentCategory;
        const count = counts[cat.id] || 0;
        return `
        <button 
          type="button"
          data-category="${cat.id}"
          class="category-tab-btn flex-shrink-0 group inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all duration-200 ${
            isActive
              ? 'bg-[#3B2A20] text-[#E5B82E] shadow-md shadow-[#3B2A20]/15 ring-2 ring-[#3B2A20]'
              : 'bg-white hover:bg-[#F8F5E8] text-[#3B2A20] border border-[#D8CCAA]/70'
          }"
          aria-pressed="${isActive}"
        >
          <i class="fa-solid ${cat.icon} text-xs ${isActive ? 'text-[#E5B82E]' : 'text-[#607A35]'}"></i>
          <span>${cat.label}</span>
          <span class="px-2 py-0.5 rounded-full text-xs font-semibold ${
            isActive ? 'bg-[#E5B82E]/20 text-[#E5B82E]' : 'bg-[#F8F5E8] text-[#3B2A20]/70'
          }">${count}</span>
        </button>
      `;
      })
      .join('');

    // Attach click events
    categoryTabsEl.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-category');
        renderCategories();
        renderMenuItems();
      });
    });
  }

  // Filter & Sort Items
  function getFilteredItems() {
    let filtered = menuItems.filter((item) => {
      // Category match
      if (currentCategory !== 'all' && item.category !== currentCategory) {
        return false;
      }

      // Dietary filter match
      if (dietaryFilter === 'veg' && !item.isVeg) return false;
      if (dietaryFilter === 'non-veg' && item.isVeg) return false;

      // Search match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesTamil = item.tamilName && item.tamilName.toLowerCase().includes(query);
        const matchesDesc = item.description && item.description.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesTamil && !matchesDesc && !matchesCategory) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      filtered.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
    }

    return filtered;
  }

  // Render Spice Indicator
  function renderSpiceIcons(level) {
    if (!level || level === 0) return '';
    let chillies = '';
    for (let i = 0; i < level; i++) {
      chillies += '<i class="fa-solid fa-pepper-hot text-red-500 text-xs mr-0.5"></i>';
    }
    const label = level === 1 ? 'Mild' : level === 2 ? 'Medium' : 'Spicy';
    return `<span class="inline-flex items-center text-[11px] font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-200" title="Spice Level: ${label}">${chillies} ${label}</span>`;
  }

  // Render Menu Grid
  function renderMenuItems() {
    if (!menuGridEl) return;
    const items = getFilteredItems();

    if (resultsCountEl) {
      resultsCountEl.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'dishes'}`;
    }

    if (items.length === 0) {
      menuGridEl.innerHTML = `
        <div class="col-span-full py-16 px-4 text-center bg-[#FFFDF4] rounded-2xl border-2 border-dashed border-[#D8CCAA]">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F8F5E8] flex items-center justify-center text-[#607A35] text-2xl">
            <i class="fa-solid fa-bowl-food"></i>
          </div>
          <h3 class="font-serif text-2xl text-[#3B2A20] font-bold mb-2">No dishes found</h3>
          <p class="text-[#3B2A20]/70 max-w-md mx-auto mb-6 text-sm">
            We couldn't find any dishes matching "${searchQuery}". Try adjusting your filters or search keywords.
          </p>
          <button 
            type="button" 
            id="reset-all-filters-btn"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3B2A20] text-[#E5B82E] font-medium text-sm hover:bg-[#4E392B] transition-colors"
          >
            <i class="fa-solid fa-rotate-left text-xs"></i>
            Reset All Filters
          </button>
        </div>
      `;

      const resetBtn = document.getElementById('reset-all-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchQuery = '';
          currentCategory = 'all';
          dietaryFilter = 'all';
          if (searchInputEl) searchInputEl.value = '';
          updateDietaryButtonsUI();
          renderCategories();
          renderMenuItems();
        });
      }
      return;
    }

    menuGridEl.innerHTML = items
      .map((item) => {
        const formattedPrice = `Rs. ${item.price.toLocaleString('en-LK')}`;
        const whatsappMsg = encodeURIComponent(
          `Hello Sri Kandan Villas, I would like to order:\n• ${item.name} (${item.portion || 'Standard'}) - ${formattedPrice}\n\nCould you please confirm availability and preparation time?`
        );
        const directWhatsappUrl = `https://wa.me/94775124170?text=${whatsappMsg}`;

        return `
        <article class="group relative flex flex-col bg-[#FFFDF4] rounded-2xl overflow-hidden border border-[#D8CCAA]/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          
          <!-- Image Container -->
          <div class="relative w-full h-48 overflow-hidden bg-[#F8F5E8] cursor-pointer" onclick="window.SriKandan.openLightbox('${item.image}', '${item.name} - ${formattedPrice}')">
            <img 
              src="${item.image}" 
              alt="${item.name}" 
              loading="lazy"
              class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              onerror="this.onerror=null; this.src='images/hero.jpg';"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
            
            <!-- Badges top left -->
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
              <!-- Veg / Non-Veg badge -->
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md shadow-sm ${
                item.isVeg
                  ? 'bg-emerald-800/90 text-emerald-100 border border-emerald-400/40'
                  : 'bg-rose-900/90 text-rose-100 border border-rose-400/40'
              }">
                <span class="w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'}"></span>
                ${item.isVeg ? 'PURE VEG' : 'NON-VEG'}
              </span>

              ${
                item.isSignature
                  ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E5B82E] text-[#3B2A20] shadow-sm">
                      <i class="fa-solid fa-crown text-[10px]"></i> SIGNATURE
                     </span>`
                  : item.isPopular
                  ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white shadow-sm">
                      <i class="fa-solid fa-fire text-[10px]"></i> POPULAR
                     </span>`
                  : ''
              }
            </div>

            <!-- Price Tag top right -->
            <div class="absolute bottom-3 right-3 z-10">
              <span class="px-3 py-1.5 rounded-lg bg-[#3B2A20]/95 backdrop-blur-md text-[#E5B82E] font-bold font-sans text-sm tracking-tight border border-[#D8CCAA]/40 shadow-lg">
                ${formattedPrice}
              </span>
            </div>

            <!-- Portion badge bottom left -->
            ${
              item.portion
                ? `<div class="absolute bottom-3 left-3 z-10">
                    <span class="px-2 py-0.5 rounded text-[11px] font-medium bg-black/60 backdrop-blur-sm text-amber-200">
                      <i class="fa-solid fa-utensils text-[9px] mr-1"></i>${item.portion}
                    </span>
                   </div>`
                : ''
            }
          </div>

          <!-- Content Details -->
          <div class="flex-1 p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2 mb-1.5">
                <h3 class="font-serif font-bold text-xl text-[#3B2A20] leading-snug group-hover:text-[#607A35] transition-colors">
                  ${item.name}
                </h3>
              </div>
              
              ${
                item.tamilName
                  ? `<p class="text-xs font-medium text-[#607A35] mb-2 font-sans tracking-wide">
                      ${item.tamilName}
                     </p>`
                  : ''
              }

              <p class="text-xs text-[#3B2A20]/75 line-clamp-2 leading-relaxed mb-3">
                ${item.description}
              </p>
            </div>

            <div class="pt-3 border-t border-[#D8CCAA]/40 flex items-center justify-between">
              <!-- Meta: spice level & freshness -->
              <div>
                ${renderSpiceIcons(item.spiceLevel)}
              </div>
              <div class="text-[11px] text-[#3B2A20]/60 font-medium">
                Fresh Daily
              </div>
            </div>

          </article>
        `;
      })
      .join('');
  }

  // Setup Event Listeners
  function setupEventListeners() {
    // Search input
    if (searchInputEl) {
      searchInputEl.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        if (clearSearchBtnEl) {
          clearSearchBtnEl.style.display = searchQuery.length > 0 ? 'block' : 'none';
        }
        renderMenuItems();
      });
    }

    if (clearSearchBtnEl) {
      clearSearchBtnEl.addEventListener('click', () => {
        searchQuery = '';
        if (searchInputEl) searchInputEl.value = '';
        clearSearchBtnEl.style.display = 'none';
        renderMenuItems();
      });
    }

    // Dietary filter buttons
    dietaryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        dietaryFilter = btn.getAttribute('data-dietary-filter');
        updateDietaryButtonsUI();
        renderMenuItems();
      });
    });

    // Sort select
    const sortSelect = document.getElementById('menu-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        renderMenuItems();
      });
    }

    // Mobile navigation toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenuDrawer = document.getElementById('mobile-nav-drawer');
    const closeMobileMenuBtn = document.getElementById('close-mobile-nav');

    if (mobileMenuBtn && mobileMenuDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenuDrawer.classList.remove('translate-x-full');
      });
    }

    if (closeMobileMenuBtn && mobileMenuDrawer) {
      closeMobileMenuBtn.addEventListener('click', () => {
        mobileMenuDrawer.classList.add('translate-x-full');
      });
    }

    // Close mobile drawer when link clicked
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileMenuDrawer) mobileMenuDrawer.classList.add('translate-x-full');
      });
    });

    // Lightbox modal close
    if (lightboxModalEl) {
      lightboxModalEl.addEventListener('click', (e) => {
        if (e.target === lightboxModalEl || e.target.closest('#close-lightbox-btn')) {
          lightboxModalEl.classList.add('hidden');
        }
      });
    }
  }

  function updateDietaryButtonsUI() {
    dietaryButtons.forEach((b) => {
      const active = b.getAttribute('data-dietary-filter') === dietaryFilter;
      if (active) {
        b.className =
          'px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 bg-[#3B2A20] text-[#E5B82E] shadow-sm';
      } else {
        b.className =
          'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 bg-white hover:bg-[#F8F5E8] text-[#3B2A20] border border-[#D8CCAA]/70';
      }
    });
  }

  // Lightbox Modal
  function openLightbox(imageUrl, caption) {
    if (!lightboxModalEl || !lightboxImgEl) return;
    lightboxImgEl.src = imageUrl;
    if (lightboxCaptionEl) lightboxCaptionEl.textContent = caption || '';
    lightboxModalEl.classList.remove('hidden');
  }

  // Render Testimonials
  function renderTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;
    const testimonials = window.MENU_DATA?.TESTIMONIALS || [];

    container.innerHTML = testimonials
      .map(
        (t) => `
      <div class="flex flex-col justify-between p-7 bg-[#FFFDF4] rounded-2xl border border-[#D8CCAA]/80 shadow-md hover:shadow-xl transition-all duration-300">
        <div>
          <!-- Star Rating -->
          <div class="flex items-center gap-1 text-[#E5B82E] mb-4">
            ${Array(t.rating)
              .fill(0)
              .map(() => '<i class="fa-solid fa-star text-sm"></i>')
              .join('')}
          </div>
          <!-- Comment -->
          <p class="font-serif italic text-lg text-[#3B2A20] leading-relaxed mb-6">
            "${t.comment}"
          </p>
        </div>
        <!-- Author Info -->
        <div class="flex items-center gap-3.5 pt-4 border-t border-[#D8CCAA]/50">
          <img 
            src="${t.avatar}" 
            alt="${t.name}" 
            class="w-12 h-12 rounded-full object-cover border-2 border-[#E5B82E]"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80';"
          />
          <div>
            <div class="flex items-center gap-1.5">
              <h4 class="font-sans font-bold text-sm text-[#3B2A20]">${t.name}</h4>
              <i class="fa-solid fa-circle-check text-xs text-blue-500" title="Verified Google Review"></i>
            </div>
            <p class="text-xs text-[#3B2A20]/60">${t.role} · ${t.date}</p>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  // Render Value Pillars
  function renderValuePillars() {
    const container = document.getElementById('value-pillars-grid');
    if (!container) return;
    const pillars = window.MENU_DATA?.VALUE_PILLARS || [];

    container.innerHTML = pillars
      .map(
        (p) => `
      <div class="p-6 bg-[#FFFDF4] rounded-2xl border border-[#D8CCAA]/70 shadow-sm hover:shadow-lg transition-all duration-300">
        <div class="w-14 h-14 rounded-2xl bg-[#607A35]/10 text-[#607A35] flex items-center justify-center text-2xl mb-5">
          <i class="fa-solid ${p.icon}"></i>
        </div>
        <h4 class="font-serif font-bold text-xl text-[#3B2A20] mb-1">${p.title}</h4>
        <p class="text-xs font-semibold text-[#607A35] mb-2 font-sans">${p.tamil}</p>
        <p class="text-xs leading-relaxed text-[#3B2A20]/75">${p.description}</p>
      </div>
    `
      )
      .join('');
  }

  // Render Gallery Photos
  function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;
    const photos = window.MENU_DATA?.GALLERY_PHOTOS || [];

    container.innerHTML = photos
      .map(
        (photo) => `
      <div 
        class="group relative overflow-hidden rounded-2xl aspect-square bg-[#3B2A20] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
        onclick="window.SriKandan.openLightbox('${photo.image}', '${photo.title} - ${photo.desc}')"
      >
        <img 
          src="${photo.image}" 
          alt="${photo.title}" 
          loading="lazy"
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          onerror="this.onerror=null; this.src='images/hero.jpg';"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
          <span class="text-[11px] font-bold tracking-widest text-[#E5B82E] uppercase mb-1">${photo.category}</span>
          <h4 class="font-serif font-bold text-white text-lg">${photo.title}</h4>
          <p class="text-xs text-white/80 line-clamp-2 mt-1">${photo.desc}</p>
          <div class="mt-3 inline-flex items-center gap-1.5 text-xs text-[#E5B82E] font-semibold">
            <span>Tap to enlarge</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  // ================= PWA SERVICE WORKER & INSTALL PROMPT =================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((registration) => {
          console.log('PWA ServiceWorker registered with scope:', registration.scope);
        })
        .catch((error) => {
          console.warn('PWA ServiceWorker registration failed:', error);
        });
    });
  }

  let deferredInstallPrompt = null;
  const pwaInstallContainer = document.getElementById('pwa-install-container');
  const pwaInstallBtn = document.getElementById('pwa-install-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent mini-infobar on mobile
    e.preventDefault();
    deferredInstallPrompt = e;
    if (pwaInstallContainer) {
      pwaInstallContainer.classList.remove('hidden');
    }
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const choiceResult = await deferredInstallPrompt.userChoice;
      console.log('User choice result:', choiceResult.outcome);
      deferredInstallPrompt = null;
      if (pwaInstallContainer) {
        pwaInstallContainer.classList.add('hidden');
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    console.log('Sri Kandan Villas PWA installed successfully');
    deferredInstallPrompt = null;
    if (pwaInstallContainer) {
      pwaInstallContainer.classList.add('hidden');
    }
  });

  // Expose global methods
  window.SriKandan = {
    openLightbox
  };
})();
