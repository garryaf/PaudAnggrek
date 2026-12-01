import { ACTIVITIES, GALLERY_ITEMS, SCHOOL_INFO } from './data/schoolContent.js';

function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function setOpen(open) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function getActivityIconSvg(iconType) {
  if (iconType === 'hoop') {
    return `
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="9.5" stroke="#B93827" stroke-width="3" />
        <circle cx="14" cy="14" r="4" fill="#F2B705" />
      </svg>
    `;
  }
  if (iconType === 'crayon') {
    return `
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M6 21L10 22L21 11L17 7L6 18V21Z" fill="#F2B705" stroke="#1D2939" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M14.5 9.5L18.5 13.5" stroke="#B93827" stroke-width="2.2" />
      </svg>
    `;
  }
  return `
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M5 7.5C5 6.4 5.9 5.5 7 5.5H13V22H7C5.9 22 5 21.1 5 20V7.5Z" fill="#E7F5EE" stroke="#1B6B49" stroke-width="2.2" />
      <path d="M23 7.5C23 6.4 22.1 5.5 21 5.5H15V22H21C22.1 22 23 21.1 23 20V7.5Z" fill="#FEF3C7" stroke="#1B6B49" stroke-width="2.2" />
    </svg>
  `;
}

function initActivities() {
  const container = document.getElementById('activities-container');
  const liveRegion = document.getElementById('activities-live');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  if (!container) return;

  function render(filterKey) {
    const filtered =
      filterKey === 'semua'
        ? ACTIVITIES
        : ACTIVITIES.filter((item) => item.category === filterKey);

    container.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <h3>Belum ada contoh kegiatan pada kategori ini</h3>
        <p>Pilih tombol di bawah ini untuk melihat kembali seluruh contoh kegiatan.</p>
        <button type="button" class="btn-compact" id="reset-filter-btn">Tampilkan Semua Contoh</button>
      `;
      container.appendChild(empty);
      const resetBtn = empty.querySelector('#reset-filter-btn');
      resetBtn?.addEventListener('click', () => applyFilter('semua'));
      return;
    }

    const featuredItem = filtered.find((item) => item.featured && item.image);
    const otherItems = filtered.filter((item) => item !== featuredItem);

    if (featuredItem) {
      const featuredEl = document.createElement('article');
      featuredEl.className = 'activity-featured';
      featuredEl.innerHTML = `
        <div class="activity-featured-media">
          <img
            src="${featuredItem.image.src}"
            alt="${featuredItem.image.alt}"
            width="${featuredItem.image.width}"
            height="${featuredItem.image.height}"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="activity-featured-body">
          <div class="activity-tags">
            <span class="tag-example">Contoh kegiatan</span>
            <span class="tag-category">${featuredItem.categoryLabel}</span>
          </div>
          <h3>${featuredItem.title}</h3>
          <p>${featuredItem.summary}</p>
        </div>
      `;
      container.appendChild(featuredEl);
    }

    if (otherItems.length > 0) {
      const listEl = document.createElement('div');
      listEl.className = 'activity-list';
      otherItems.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'activity-item';
        card.innerHTML = `
          <div class="activity-tags">
            <span class="tag-example">Contoh kegiatan</span>
            <span class="tag-category">${item.categoryLabel}</span>
          </div>
          <div class="activity-item-head">
            <span class="activity-icon">${getActivityIconSvg(item.iconType)}</span>
            <h3>${item.title}</h3>
          </div>
          <p>${item.summary}</p>
        `;
        listEl.appendChild(card);
      });
      container.appendChild(listEl);
    }

    if (liveRegion) {
      liveRegion.textContent = `Menampilkan ${filtered.length} contoh kegiatan.`;
    }
  }

  function applyFilter(filterKey) {
    filterButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute('data-filter') === filterKey;
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    render(filterKey);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-filter') || 'semua';
      applyFilter(key);
    });
  });

  applyFilter('semua');
}

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const dialog = document.getElementById('gallery-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');
  const dialogCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid) return;

  let activeIndex = 0;
  let lastTrigger = null;

  function updateLightbox(index) {
    const safeIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    activeIndex = safeIndex;
    const item = GALLERY_ITEMS[safeIndex];
    if (!item || !dialogImg || !dialogTitle || !dialogCaption) return;

    dialogImg.src = item.src;
    dialogImg.alt = item.alt;
    dialogImg.width = item.width;
    dialogImg.height = item.height;
    dialogImg.hidden = false;
    dialogTitle.textContent = `Foto ${safeIndex + 1} dari ${GALLERY_ITEMS.length}`;
    dialogCaption.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    if (!dialog) return;
    lastTrigger = triggerEl;
    updateLightbox(index);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  GALLERY_ITEMS.forEach((item, index) => {
    const figure = document.createElement('figure');
    figure.className = item.layout === 'wide' ? 'gallery-card gallery-card--wide' : 'gallery-card';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-trigger';
    button.setAttribute('aria-label', `Perbesar foto: ${item.caption}`);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('error', () => {
      const errorBox = document.createElement('div');
      errorBox.className = 'img-error-box';
      errorBox.textContent = 'Foto tidak dapat dimuat saat ini. Muat ulang halaman untuk mencoba lagi.';
      img.replaceWith(errorBox);
    });

    button.appendChild(img);
    button.addEventListener('click', () => openLightbox(index, button));

    const figcaption = document.createElement('figcaption');
    figcaption.className = 'gallery-caption';
    figcaption.innerHTML = `
      <span>${item.caption}</span>
      <span class="gallery-open-hint" aria-hidden="true">Perbesar</span>
    `;

    figure.appendChild(button);
    figure.appendChild(figcaption);
    grid.appendChild(figure);
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => updateLightbox(activeIndex - 1));
  nextBtn?.addEventListener('click', () => updateLightbox(activeIndex + 1));

  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeLightbox();
    }
  });

  dialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });

  dialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      updateLightbox(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      updateLightbox(activeIndex + 1);
    }
  });
}

function initContactSection() {
  const listEl = document.getElementById('contact-info-list');
  const copyBtn = document.getElementById('copy-address-btn');
  const feedbackEl = document.getElementById('copy-feedback');

  if (listEl) {
    listEl.innerHTML = '';
    SCHOOL_INFO.contactPlaceholders.forEach((entry) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'info-row';
      const valueClass = entry.isPlaceholder ? 'info-value info-value--placeholder' : 'info-value';
      wrapper.innerHTML = `
        <dt>${entry.label}</dt>
        <dd>
          <span class="${valueClass}">${entry.value}</span>
          <span class="info-note">${entry.note}</span>
        </dd>
      `;
      listEl.appendChild(wrapper);
    });
  }

  if (copyBtn && feedbackEl) {
    copyBtn.addEventListener('click', async () => {
      const addressText = `${SCHOOL_INFO.name}, ${SCHOOL_INFO.shortLocation}`;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(addressText);
        } else {
          const temp = document.createElement('textarea');
          temp.value = addressText;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedbackEl.textContent = 'Alamat wilayah berhasil disalin.';
      } catch {
        feedbackEl.textContent = 'Tidak dapat menyalin otomatis. Anda bisa menyalin teks alamat secara manual.';
      }
    });
  }
}

async function initHeroToyStage() {
  const canvas = document.getElementById('toy-canvas');
  const wrap = document.getElementById('toy-canvas-wrap');
  const fallback = document.getElementById('toy-fallback');
  const statusEl = document.getElementById('toy-status');
  const pauseBtn = document.getElementById('toy-pause-btn');
  const nudgeBtn = document.getElementById('toy-nudge-btn');

  let toyController = null;
  try {
    const { initToyWorld } = await import('./three/toyWorld.js');
    toyController = initToyWorld({
      canvas,
      container: wrap,
      fallbackEl: fallback,
      onInteract(message) {
        if (statusEl) {
          statusEl.textContent = message;
        }
      },
    });
  } catch {
    toyController = null;
  }

  if (!toyController) {
    if (pauseBtn) pauseBtn.hidden = true;
    if (nudgeBtn) nudgeBtn.hidden = true;
    if (statusEl) {
      statusEl.textContent = 'Menampilkan ilustrasi mainan versi statis agar tetap ringan di perangkat ini.';
    }
    return;
  }

  function syncPauseButton() {
    if (!pauseBtn) return;
    const paused = toyController.isPaused();
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? 'Jalankan Animasi' : 'Jeda Animasi';
  }

  syncPauseButton();

  pauseBtn?.addEventListener('click', () => {
    const nextPaused = !toyController.isPaused();
    toyController.setPaused(nextPaused);
    syncPauseButton();
    if (statusEl) {
      statusEl.textContent = nextPaused
        ? 'Animasi 3D dijeda. Anda masih bisa mengetuk tombol Goyangkan Mainan.'
        : 'Animasi 3D berjalan kembali dengan lembut.';
    }
  });

  nudgeBtn?.addEventListener('click', () => {
    toyController.triggerAllToys();
  });
}

initMobileMenu();
initActivities();
initGallery();
initContactSection();
initHeroToyStage();
