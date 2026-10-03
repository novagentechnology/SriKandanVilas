/**
 * KANDAN VILLAS - SIGNATURE BANANA LEAF STORYTELLING ENGINE
 * Ultra-smooth photorealistic cross-fade transitions, dynamic story cards, and responsive scroll observer
 */

import { FOOD_STORY_STEPS } from './data.js';
import { getLanguage } from './language.js';

let activeStepIndex = 0;
let isAnimating = false;

export function initFoodStory() {
  const container = document.getElementById('food-story') || document.getElementById('food-story-container');
  if (!container) return;

  const stageImgA = document.getElementById('story-stage-img-a');
  const stageImgB = document.getElementById('story-stage-img-b');
  let currentLayer = 'A';

  const counterElem = document.getElementById('story-counter');
  const progressBar = document.getElementById('story-progress-bar');
  const stepPillsContainer = document.getElementById('story-step-pills');
  const cardsContainer = document.getElementById('story-cards-container');
  const stageDishName = document.getElementById('stage-dish-name');

  // 1. Render Step Navigation Pills / Chips
  function renderStepPills() {
    const lang = getLanguage();

    if (stepPillsContainer) {
      stepPillsContainer.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
        const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);
        const shortName = idx === 0 ? '01. Banana Leaf' : 
                          idx === 1 ? '02. Idli' :
                          idx === 2 ? '03. Dosai' :
                          idx === 3 ? '04. Puttu' :
                          idx === 4 ? '05. Idiyappam' :
                          idx === 5 ? '06. Royal Feast' : '07. Payasam';

        const isActive = idx === activeStepIndex;
        return `
          <button 
            type="button"
            data-step-index="${idx}"
            title="${title}"
            class="story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${isActive ? 'bg-[#D4AF37] text-[#0A1612] shadow-lg scale-105 font-bold' : 'bg-[#10211B] text-neutral-300 hover:text-white border border-neutral-800'}">
            ${shortName}
          </button>
        `;
      }).join('');

      stepPillsContainer.querySelectorAll('.story-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          const targetIdx = parseInt(pill.getAttribute('data-step-index'), 10);
          updateStoryState(targetIdx);
          const card = document.getElementById(`story-card-${targetIdx}`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }
  }

  // 2. Render Rich Story Cards in the scroll flow
  function renderStoryCards() {
    if (!cardsContainer) return;
    const lang = getLanguage();

    cardsContainer.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);
      const subtitle = step.subtitle[lang] || step.subtitle.en;
      const desc = step.descriptions[lang] || step.descriptions.en;
      const ritual = step.ritual[lang] || step.ritual.en;
      const isActive = idx === activeStepIndex;

      return `
        <div 
          id="story-card-${idx}" 
          data-step-index="${idx}" 
          class="story-step-card story-scroll-trigger p-7 md:p-9 rounded-3xl border transition-all duration-500 space-y-6 ${isActive ? 'bg-[#10211B] border-[#D4AF37]/60 shadow-2xl scale-[1.01]' : 'bg-[#0E1D18]/80 border-neutral-800/80 hover:border-neutral-700 opacity-80 hover:opacity-100'}">
          
          <!-- Card Header & Badge -->
          <div class="flex items-center justify-between pb-4 border-b border-neutral-800/80">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full ${isActive ? 'bg-[#D4AF37] animate-ping' : 'bg-emerald-500'}"></span>
              <span class="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                STAGE ${step.number} OF 07
              </span>
            </div>
            <span class="text-[11px] font-medium tracking-wide text-neutral-400 bg-black/40 px-3 py-1 rounded-full border border-neutral-800">
              ${idx === 0 ? 'Foundation' : idx === 6 ? 'Sweet Finale' : 'Fresh Delicacy'}
            </span>
          </div>

          <!-- Dish Subtitle & Title -->
          <div class="space-y-2">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]/90 block">
              ${subtitle}
            </span>
            <h3 class="font-serif-luxury text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-snug">
              ${title}
            </h3>
          </div>

          <!-- Rich Culinary Description -->
          <p class="text-[#FAF7F0]/90 text-sm md:text-base leading-relaxed font-light">
            ${desc}
          </p>

          <!-- Craft / Health Tags -->
          <div class="flex flex-wrap gap-2 pt-1">
            ${(step.tags || []).map(t => `
              <span class="px-3 py-1 rounded-full bg-[#162E25] border border-[#3B7032]/40 text-[#E6C875] text-[11px] font-medium tracking-wide">
                ${t}
              </span>
            `).join('')}
          </div>

          <!-- Ancestral Ritual Callout -->
          <div class="p-5 rounded-2xl bg-[#0A1612] border border-[#3B7032]/40 space-y-2">
            <div class="flex items-center gap-2 text-xs font-semibold text-[#E6C875] uppercase tracking-wider">
              <svg class="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Ancestral Serving Ritual</span>
            </div>
            <p class="text-xs md:text-sm text-neutral-300 font-light leading-relaxed">
              ${ritual}
            </p>
          </div>

          <!-- Direct Reserve Button -->
          <div class="pt-2 flex items-center gap-4">
            <button 
              type="button" 
              data-booking-type="dining" 
              class="open-reservation-btn flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C875] text-[#0A1612] font-bold text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all text-center">
              Reserve Banana Leaf Table
            </button>
          </div>

        </div>
      `;
    }).join('');

    // Re-attach modal trigger to newly generated buttons
    cardsContainer.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('reservation-modal')?.classList.remove('hidden');
        document.getElementById('reservation-modal')?.classList.add('flex');
        document.body.style.overflow = 'hidden';
      });
    });

    setupIntersectionObserver();
  }

  // 3. Update Visual & Textual State
  function updateStoryState(index) {
    if (index < 0 || index >= FOOD_STORY_STEPS.length) return;
    activeStepIndex = index;
    const step = FOOD_STORY_STEPS[index];
    const lang = getLanguage();
    const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);

    // 3a. Smooth Cross-Fade Image Layers on the Sticky Banana Leaf Stage
    if (stageImgA && stageImgB) {
      if (currentLayer === 'A') {
        stageImgB.src = step.image;
        stageImgB.alt = step.name;
        stageImgB.style.opacity = '1';
        stageImgA.style.opacity = '0';
        currentLayer = 'B';
      } else {
        stageImgA.src = step.image;
        stageImgA.alt = step.name;
        stageImgA.style.opacity = '1';
        stageImgB.style.opacity = '0';
        currentLayer = 'A';
      }
    }

    if (stageDishName) {
      stageDishName.textContent = title;
    }

    if (counterElem) {
      counterElem.textContent = `${step.number} / 0${FOOD_STORY_STEPS.length}`;
    }

    if (progressBar) {
      progressBar.style.width = `${((index + 1) / FOOD_STORY_STEPS.length) * 100}%`;
    }

    // 3b. Highlight Active Card
    if (cardsContainer) {
      cardsContainer.querySelectorAll('.story-step-card').forEach((card, idx) => {
        if (idx === index) {
          card.classList.add('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.remove('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-80');
        } else {
          card.classList.remove('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.add('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-80');
        }
      });
    }

    // 3c. Highlight Step Pills
    if (stepPillsContainer) {
      stepPillsContainer.querySelectorAll('.story-pill').forEach((pill, idx) => {
        if (idx === index) {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#D4AF37] text-[#0A1612] shadow-lg scale-105 font-bold';
          pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#10211B] text-neutral-300 hover:text-white border border-neutral-800';
        }
      });
    }
  }

  // 4. Robust Intersection Observer for Natural Scrolling
  let observer = null;
  function setupIntersectionObserver() {
    if (observer) {
      observer.disconnect();
    }

    const cards = document.querySelectorAll('.story-step-card');
    if (cards.length > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const stepIdx = parseInt(entry.target.getAttribute('data-step-index'), 10);
              if (!isNaN(stepIdx) && stepIdx !== activeStepIndex) {
                updateStoryState(stepIdx);
              }
            }
          });
        },
        {
          root: null,
          rootMargin: '-30% 0px -30% 0px',
          threshold: [0.1, 0.4]
        }
      );

      cards.forEach((card) => observer.observe(card));
    }
  }

  // 5. Next and Prev Button Controls
  const prevBtn = document.getElementById('story-prev-btn');
  const nextBtn = document.getElementById('story-next-btn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const prevIdx = (activeStepIndex - 1 + FOOD_STORY_STEPS.length) % FOOD_STORY_STEPS.length;
      updateStoryState(prevIdx);
      const card = document.getElementById(`story-card-${prevIdx}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const nextIdx = (activeStepIndex + 1) % FOOD_STORY_STEPS.length;
      updateStoryState(nextIdx);
      const card = document.getElementById(`story-card-${nextIdx}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // 6. Language Change Listener
  window.addEventListener('kandan:languageChanged', () => {
    renderStepPills();
    renderStoryCards();
    updateStoryState(activeStepIndex);
  });

  // 7. Initial Setup
  if (stageImgA) {
    stageImgA.src = FOOD_STORY_STEPS[0].image;
    stageImgA.style.opacity = '1';
  }
  if (stageImgB) {
    stageImgB.style.opacity = '0';
  }
  renderStepPills();
  renderStoryCards();
  updateStoryState(0);
}

