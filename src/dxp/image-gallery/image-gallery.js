(function () {
  const ZOOM_LEVELS = [1, 1.5, 2];

  let lastTrigger = null;

  function setZoomLevel(lightbox, levelIndex) {
    const clamped = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, levelIndex));
    lightbox.dataset.zoomIndex = String(clamped);
    lightbox.style.setProperty('--gallery-zoom', String(ZOOM_LEVELS[clamped]));

    const zoomOut = lightbox.querySelector('[data-zoom-out]');
    const zoomIn = lightbox.querySelector('[data-zoom-in]');
    if (zoomOut) zoomOut.disabled = clamped === 0;
    if (zoomIn) zoomIn.disabled = clamped === ZOOM_LEVELS.length - 1;
  }

  function showSlide(lightbox, index) {
    const slides = lightbox.querySelectorAll('.image-gallery-lightbox__slide');
    const thumbnails = lightbox.querySelectorAll('.image-gallery-lightbox__thumbnail-button');
    const counter = lightbox.querySelector('[data-lightbox-current]');

    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
    });
    thumbnails.forEach((thumb, i) => {
      thumb.classList.toggle('image-gallery-lightbox__thumbnail-button--selected', i === index);
    });
    if (counter) counter.textContent = String(index + 1);

    lightbox.dataset.currentIndex = String(index);
    setZoomLevel(lightbox, 0);
  }

  function stepSlide(lightbox, direction) {
    const total = lightbox.querySelectorAll('.image-gallery-lightbox__slide').length;
    if (total === 0) return;
    const current = Number(lightbox.dataset.currentIndex || 0);
    showSlide(lightbox, (current + direction + total) % total);
  }

  function openLightbox(lightbox, index, trigger) {
    lastTrigger = trigger || null;
    lightbox.hidden = false;
    showSlide(lightbox, index);
    document.body.style.overflow = 'hidden';
    const closeButton = lightbox.querySelector('.image-gallery-lightbox__close');
    if (closeButton) closeButton.focus();
  }

  function closeLightbox(lightbox) {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
    lastTrigger = null;
  }

  function markThumbLoaded(img) {
    img.setAttribute('data-gallery-loaded', '');
  }

  /**
   * Delegated on document rather than bound to elements found at
   * DOMContentLoaded: the gallery's HTML can be injected into the page well
   * after the initial page load (e.g. Storybook's async story rendering),
   * so listeners attached only to elements present at DOMContentLoaded
   * would silently never fire for it.
   */
  document.addEventListener('click', function (event) {
    const galleryItem = event.target.closest('.image-gallery__item');
    if (galleryItem) {
      const root = galleryItem.closest('.image-gallery-root');
      const lightbox = root ? root.querySelector('[data-image-gallery-lightbox]') : null;
      if (!lightbox) return;
      const index = Number(galleryItem.getAttribute('data-gallery-index') || 0);
      openLightbox(lightbox, index, galleryItem);
      return;
    }

    const lightbox = event.target.closest('.image-gallery-lightbox');
    if (!lightbox) return;

    if (event.target === lightbox || event.target.closest('.image-gallery-lightbox__close')) {
      closeLightbox(lightbox);
      return;
    }

    if (event.target.closest('.image-gallery-lightbox__nav-prev')) {
      stepSlide(lightbox, -1);
      return;
    }

    if (event.target.closest('.image-gallery-lightbox__nav-next')) {
      stepSlide(lightbox, 1);
      return;
    }

    if (event.target.closest('.image-gallery-lightbox__zoom-in')) {
      setZoomLevel(lightbox, Number(lightbox.dataset.zoomIndex || 0) + 1);
      return;
    }

    if (event.target.closest('.image-gallery-lightbox__zoom-out')) {
      setZoomLevel(lightbox, Number(lightbox.dataset.zoomIndex || 0) - 1);
      return;
    }

    const thumbButton = event.target.closest('.image-gallery-lightbox__thumbnail-button');
    if (thumbButton) {
      showSlide(lightbox, Number(thumbButton.getAttribute('data-thumbnail-index') || 0));
    }
  });

  document.addEventListener('keydown', function (event) {
    const openLightboxEl = document.querySelector('[data-image-gallery-lightbox]:not([hidden])');
    if (!openLightboxEl) return;

    if (event.key === 'Escape') {
      closeLightbox(openLightboxEl);
    } else if (event.key === 'ArrowLeft') {
      stepSlide(openLightboxEl, -1);
    } else if (event.key === 'ArrowRight') {
      stepSlide(openLightboxEl, 1);
    }
  });

  /**
   * `load`/`error` don't bubble, but capture-phase listeners on document
   * still fire for them regardless of bubbling -- so this works for
   * thumbnails injected long after this script runs (Storybook's async
   * story rendering, or any dynamically-added gallery), without needing a
   * MutationObserver.
   */
  document.addEventListener('load', function (event) {
    if (event.target && event.target.matches && event.target.matches('.image-gallery__thumb')) {
      markThumbLoaded(event.target);
    }
  }, true);
  document.addEventListener('error', function (event) {
    if (event.target && event.target.matches && event.target.matches('.image-gallery__thumb')) {
      markThumbLoaded(event.target);
    }
  }, true);

  document.querySelectorAll('.image-gallery__thumb').forEach(function (img) {
    if (img.complete && img.naturalWidth > 0) markThumbLoaded(img);
  });
})();
