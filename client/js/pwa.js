/**
 * KANDAN HERITAGE VILLAS & SANCTUARY - PWA CONTROLLER
 * Cross-device Progressive Web App Manager (Mobile, Tablet, Desktop, iOS & Android)
 */

(function () {
  'use strict';

  let deferredPrompt = null;
  const DISMISSED_KEY = 'kandan_pwa_dismissed_until';

  // 1. REGISTER SERVICE WORKER
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((registration) => {
          console.log('[PWA] ServiceWorker active with scope:', registration.scope);
          
          // Check for service worker updates
          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            if (installingWorker) {
              installingWorker.onstatechange = () => {
                if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  showToast('New version available. Refreshing...', 'info');
                  setTimeout(() => window.location.reload(), 1500);
                }
              };
            }
          };
        })
        .catch((err) => {
          console.warn('[PWA] ServiceWorker registration notice:', err);
        });
    });
  }

  // 2. DETECT STANDALONE MODE (ALREADY INSTALLED)
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                       window.navigator.standalone === true || 
                       document.referrer.includes('android-app://');

  if (isStandalone) {
    document.documentElement.classList.add('pwa-standalone');
    console.log('[PWA] Running in standalone app mode');
  }

  // 3. DETECT PLATFORM (iOS vs Android / Other)
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const isIOSSafari = isIOS && isSafari && !isStandalone;

  // 4. LISTEN FOR BROWSER INSTALL PROMPT (Android / Chrome / Edge)
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    window.deferredPWAInstallPrompt = e;

    // Check if user recently dismissed
    const dismissedUntil = localStorage.getItem(DISMISSED_KEY);
    if (dismissedUntil && Date.now() < parseInt(dismissedUntil, 10)) {
      renderInstallHeaderButton();
      return;
    }

    // Show subtle header button immediately, but defer bottom banner so it never blocks the hero
    renderInstallHeaderButton();
    const showDeferredBanner = () => {
      renderInstallBanner();
      window.removeEventListener('scroll', onFirstScroll);
    };
    const onFirstScroll = () => {
      if (window.scrollY > 350) showDeferredBanner();
    };
    window.addEventListener('scroll', onFirstScroll, { passive: true });
    setTimeout(() => {
      if (window.scrollY > 200) showDeferredBanner();
    }, 8000);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    window.deferredPWAInstallPrompt = null;
    document.documentElement.classList.add('pwa-standalone');
    hideInstallBanner();
    showToast('Kandan Villas App successfully installed!', 'success');
  });

  // 5. RENDER SLEEK MOBILE/TABLET FLOATING INSTALL BANNER
  function renderInstallBanner() {
    if (isStandalone || document.getElementById('pwa-install-banner')) return;

    const banner = document.createElement('aside');
    banner.id = 'pwa-install-banner';
    banner.setAttribute('aria-label', 'Install Application Prompt');
    banner.className = 'fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50 transform translate-y-32 transition-transform duration-500 ease-out';

    banner.innerHTML = `
      <div class="relative overflow-hidden rounded-2xl bg-[#10211B]/95 border border-[#D4AF37]/50 shadow-2xl p-4 backdrop-blur-xl flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-xl border border-[#D4AF37]/60 p-1 flex-shrink-0 bg-[#0A1612] flex items-center justify-center shadow-md">
          <img src="images/icon-192.png" alt="Kandan Villas App Icon" class="w-full h-full object-cover rounded-lg" />
        </div>
        <div class="flex-1 min-w-0 pr-2">
          <h4 class="font-serif-luxury text-base font-bold text-white tracking-wide truncate">
            Sri Kandan Villas App
          </h4>
          <p class="text-[11px] text-neutral-300 leading-tight">
            Install on phone or tablet for fast offline menu & cultural rituals
          </p>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <button id="pwa-install-action-btn" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C875] text-[#0A1612] font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-transform">
            Install
          </button>
          <button id="pwa-banner-dismiss-btn" class="p-1.5 rounded-lg text-neutral-400 hover:text-white transition-colors" aria-label="Dismiss banner">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    // Slide up with slight delay
    setTimeout(() => {
      banner.classList.remove('translate-y-32');
      banner.classList.add('translate-y-0');
    }, 1200);

    // Attach click events
    const installBtn = document.getElementById('pwa-install-action-btn');
    const dismissBtn = document.getElementById('pwa-banner-dismiss-btn');

    installBtn.addEventListener('click', triggerInstallPrompt);
    dismissBtn.addEventListener('click', () => {
      hideInstallBanner();
      // Dismiss for 3 days
      localStorage.setItem(DISMISSED_KEY, (Date.now() + 3 * 24 * 60 * 60 * 1000).toString());
    });
  }

  function hideInstallBanner() {
    const banner = document.getElementById('pwa-install-banner');
    if (banner) {
      banner.classList.remove('translate-y-0');
      banner.classList.add('translate-y-32');
      setTimeout(() => banner.remove(), 500);
    }
  }

  // 6. TRIGGER THE NATIVE OR IOS PROMPT
  function triggerInstallPrompt() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('[PWA] User accepted installation prompt');
        } else {
          console.log('[PWA] User declined installation prompt');
        }
        deferredPrompt = null;
        hideInstallBanner();
      });
    } else if (isIOSSafari) {
      showIOSInstallModal();
    } else {
      showToast('To install: open browser menu (⋮) and tap "Add to Home Screen" or "Install App".', 'info', 5000);
    }
  }

  // 7. SHOW IOS SPECIFIC INSTRUCTIONS MODAL
  function showIOSInstallModal() {
    if (document.getElementById('ios-install-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'ios-install-modal';
    modal.className = 'fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-[#10211B] border border-[#D4AF37]/50 rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl relative">
        <button id="close-ios-modal" class="absolute top-4 right-4 text-neutral-400 hover:text-white" aria-label="Close">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <div class="w-14 h-14 mx-auto rounded-xl border border-[#D4AF37]/50 p-1 bg-[#0A1612] flex items-center justify-center shadow-lg">
          <img src="images/apple-touch-icon.png" alt="App Icon" class="w-full h-full object-cover rounded-lg" />
        </div>
        <h3 class="font-serif-luxury text-xl font-bold text-white">Install on iPhone / iPad</h3>
        <div class="text-left text-xs text-neutral-300 space-y-2.5 bg-[#0A1612] p-4 rounded-xl border border-neutral-800">
          <div class="flex items-start gap-2.5">
            <span class="w-5 h-5 rounded-full bg-[#D4AF37] text-[#0A1612] font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
            <span>Tap the <strong>Share</strong> button <svg class="inline w-4 h-4 text-[#D4AF37] -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg> at the bottom of Safari.</span>
          </div>
          <div class="flex items-start gap-2.5">
            <span class="w-5 h-5 rounded-full bg-[#D4AF37] text-[#0A1612] font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
            <span>Scroll down and tap <strong>Add to Home Screen</strong> <svg class="inline w-4 h-4 text-[#D4AF37] -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>.</span>
          </div>
        </div>
        <button id="ok-ios-modal" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C875] text-[#0A1612] font-bold text-xs uppercase tracking-wider">
          Got It
        </button>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    document.getElementById('close-ios-modal').addEventListener('click', closeModal);
    document.getElementById('ok-ios-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 8. HEADER / DRAWER INSTALL BUTTON HOOKS
  function renderInstallHeaderButton() {
    if (isStandalone) return;
    const targets = document.querySelectorAll('.pwa-install-trigger');
    targets.forEach((btn) => {
      btn.classList.remove('hidden');
      btn.addEventListener('click', triggerInstallPrompt);
    });
  }

  // 9. NETWORK CONNECTIVITY TOAST (ONLINE / OFFLINE)
  window.addEventListener('online', () => {
    showToast('Back online — Network connection restored', 'success');
  });

  window.addEventListener('offline', () => {
    showToast('Offline mode active — Viewing cached menu & data', 'warning', 5000);
  });

  function showToast(message, type = 'info', duration = 3500) {
    const existing = document.getElementById('pwa-global-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'pwa-global-toast';
    toast.className = 'fixed top-5 left-1/2 transform -translate-x-1/2 z-50 max-w-sm w-[90%] text-center px-4 py-2.5 rounded-full text-xs font-semibold shadow-2xl transition-all duration-300 pointer-events-none';

    if (type === 'success') {
      toast.className += ' bg-[#162E25] text-emerald-300 border border-emerald-500/50';
    } else if (type === 'warning') {
      toast.className += ' bg-[#2E2010] text-[#E6C875] border border-[#D4AF37]/50';
    } else {
      toast.className += ' bg-[#10211B] text-neutral-200 border border-neutral-700';
    }

    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // Expose global controller
  window.KandanPWA = {
    triggerInstall: triggerInstallPrompt,
    isStandalone: isStandalone,
    showToast: showToast
  };

  // If on iOS Safari, also enable any install triggers
  if (isIOSSafari) {
    renderInstallHeaderButton();
  }
})();
