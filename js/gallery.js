document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // BEFORE/AFTER DRAG COMPARISON SLIDER
  // ==========================================================================
  const sliderContainers = document.querySelectorAll('.before-after-container');

  sliderContainers.forEach(container => {
    const handle = container.querySelector('.before-after-handle');
    const afterImg = container.querySelector('.before-after-img-after');
    const button = container.querySelector('.before-after-button');
    
    let isResizing = false;

    // Helper functions
    const startResize = () => {
      isResizing = true;
    };

    const stopResize = () => {
      isResizing = false;
    };

    const resize = (e) => {
      if (!isResizing) return;

      const rect = container.getBoundingClientRect();
      let pageX = 0;

      // Handle touch vs mouse coordinates
      if (e.type === 'touchmove') {
        pageX = e.touches[0].clientX;
      } else {
        pageX = e.clientX;
      }

      // Calculate position relative to container
      let positionX = pageX - rect.left;

      // Restrain within boundaries
      if (positionX < 0) positionX = 0;
      if (positionX > rect.width) positionX = rect.width;

      // Calculate percentage
      const percentage = (positionX / rect.width) * 100;

      // Adjust slider elements
      handle.style.left = `${percentage}%`;
      afterImg.style.width = `${percentage}%`;
      if (button) button.style.left = `${percentage}%`;
    };

    // Event Listeners for mouse
    if (handle) {
      handle.addEventListener('mousedown', startResize);
      window.addEventListener('mouseup', stopResize);
      window.addEventListener('mousemove', resize);

      // Event Listeners for touch
      handle.addEventListener('touchstart', startResize);
      window.addEventListener('touchend', stopResize);
      window.addEventListener('touchmove', resize);
    }
  });

  // ==========================================================================
  // LIGHTBOX & FILTER GALLERY
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentImageIndex = 0;
  let activeGalleryArray = [];

  // 1. FILTERING SYSTEM
  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle Active Button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          if (filterValue === 'all' || item.classList.contains(filterValue)) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // 2. LIGHTBOX INTERACTIVITY
  const updateLightboxImage = (index) => {
    if (activeGalleryArray.length > 0 && index >= 0 && index < activeGalleryArray.length) {
      currentImageIndex = index;
      const targetItem = activeGalleryArray[currentImageIndex];
      const imgSrc = targetItem.querySelector('img').src;
      const imgTitle = targetItem.querySelector('.gallery-item-title').textContent;

      lightboxImg.src = imgSrc;
      lightboxTitle.textContent = imgTitle;
    }
  };

  if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        // Build list of currently visible gallery items
        activeGalleryArray = Array.from(galleryItems).filter(el => el.style.display !== 'none');
        currentImageIndex = activeGalleryArray.indexOf(item);

        updateLightboxImage(currentImageIndex);
        lightbox.classList.add('active');
      });
    });
  }

  // Next / Prev Button Listeners
  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      let nextIndex = currentImageIndex + 1;
      if (nextIndex >= activeGalleryArray.length) nextIndex = 0;
      updateLightboxImage(nextIndex);
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      let prevIndex = currentImageIndex - 1;
      if (prevIndex < 0) prevIndex = activeGalleryArray.length - 1;
      updateLightboxImage(prevIndex);
    });
  }

  // Close Event Listeners
  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }

  // Keyboard navigation support
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'ArrowRight') {
        let nextIndex = currentImageIndex + 1;
        if (nextIndex >= activeGalleryArray.length) nextIndex = 0;
        updateLightboxImage(nextIndex);
      } else if (e.key === 'ArrowLeft') {
        let prevIndex = currentImageIndex - 1;
        if (prevIndex < 0) prevIndex = activeGalleryArray.length - 1;
        updateLightboxImage(prevIndex);
      } else if (e.key === 'Escape') {
        lightbox.classList.remove('active');
      }
    }
  });
});
