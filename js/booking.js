/**
 * KANDAN VILLAS - LUXURY RESERVATION & CONCIERGE MODAL
 * Handles interactive booking for Dining & Sanctuary Stay experiences
 */

import { RESTAURANT_INFO } from './data.js';

export function initBookingModal() {
  const modal = document.getElementById('reservation-modal');
  const openButtons = document.querySelectorAll('.open-reservation-btn');
  const closeBtn = document.getElementById('close-reservation-btn');
  const bookingForm = document.getElementById('reservation-form');
  const tabDining = document.getElementById('tab-dining');
  const tabStay = document.getElementById('tab-stay');
  const formStatus = document.getElementById('form-status-message');

  let currentBookingType = 'dining';

  function openModal(type = 'dining') {
    currentBookingType = type;
    updateTabState();
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
      if (formStatus) formStatus.classList.add('hidden');
    }
  }

  function updateTabState() {
    if (currentBookingType === 'dining') {
      if (tabDining) {
        tabDining.className = 'flex-1 py-3 text-sm font-semibold text-center border-b-2 border-[#C5A059] text-[#C5A059] transition-colors';
      }
      if (tabStay) {
        tabStay.className = 'flex-1 py-3 text-sm font-medium text-center border-b-2 border-transparent text-neutral-400 hover:text-white transition-colors';
      }
    } else {
      if (tabStay) {
        tabStay.className = 'flex-1 py-3 text-sm font-semibold text-center border-b-2 border-[#C5A059] text-[#C5A059] transition-colors';
      }
      if (tabDining) {
        tabDining.className = 'flex-1 py-3 text-sm font-medium text-center border-b-2 border-transparent text-neutral-400 hover:text-white transition-colors';
      }
    }
  }

  // Bind open buttons
  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const type = btn.getAttribute('data-booking-type') || 'dining';
      openModal(type);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (tabDining) {
    tabDining.addEventListener('click', () => {
      currentBookingType = 'dining';
      updateTabState();
    });
  }

  if (tabStay) {
    tabStay.addEventListener('click', () => {
      currentBookingType = 'stay';
      updateTabState();
    });
  }

  // Close on outside backdrop click
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Close on ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('book-name')?.value || '';
      const phone = document.getElementById('book-phone')?.value || '';
      const date = document.getElementById('book-date')?.value || '';
      const guests = document.getElementById('book-guests')?.value || '';
      const notes = document.getElementById('book-notes')?.value || '';

      const whatsappText = `*KANDAN VILLAS RESERVATION REQUEST*%0A` +
        `*Type:* ${currentBookingType === 'dining' ? 'Banana Leaf Dining' : 'Sanctuary Stay'}%0A` +
        `*Name:* ${encodeURIComponent(name)}%0A` +
        `*Phone:* ${encodeURIComponent(phone)}%0A` +
        `*Date:* ${encodeURIComponent(date)}%0A` +
        `*Guests:* ${encodeURIComponent(guests)}%0A` +
        `*Special Requests:* ${encodeURIComponent(notes)}`;

      const waUrl = `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${whatsappText}`;

      if (formStatus) {
        formStatus.classList.remove('hidden');
        formStatus.innerHTML = `
          <div class="p-4 rounded-xl bg-[#2A5A3C]/30 border border-[#3D7A53] text-white text-sm">
            <p class="font-semibold text-[#DFC07D] mb-1">Reservation Request Received</p>
            <p>Connecting you to our private WhatsApp concierge for immediate confirmation...</p>
            <a href="${waUrl}" target="_blank" class="mt-3 inline-block px-4 py-2 bg-[#C5A059] text-[#0D1F18] font-semibold text-xs tracking-wider uppercase rounded-lg hover:bg-[#DFC07D] transition-colors">
              Open WhatsApp Concierge
            </a>
          </div>
        `;
      }

      // Auto redirect after short delay
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 1200);
    });
  }
}
