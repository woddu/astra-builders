/**
* Template Name: Nova
* Template URL: https://bootstrapmade.com/nova-bootstrap-business-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

function initNovaScripts() {
  "use strict";

  // Apply scrolled class
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') &&
        !selectHeader.classList.contains('sticky-top') &&
        !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }
  document.addEventListener('scroll', toggleScrolled);
  toggleScrolled();

  // Mobile nav toggle
  console.log("Initializing mobile nav toggle");
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
  if (mobileNavToggleBtn) {
    // Clone the element to clear old listeners
    const newBtn = mobileNavToggleBtn.cloneNode(true);
    mobileNavToggleBtn.parentNode.replaceChild(newBtn, mobileNavToggleBtn);

    newBtn.addEventListener('click', function() {
      document.body.classList.toggle('mobile-nav-active');
      this.classList.toggle('bi-list');
      this.classList.toggle('bi-x');
    });
  }

  // Hide mobile nav on same-page links
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    const newLink = navmenu.cloneNode(true);
    navmenu.parentNode.replaceChild(newLink, navmenu);

    newLink.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        document.body.classList.remove('mobile-nav-active');
      }
    });
  });


  // Dropdown toggles
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    const newToggle = navmenu.cloneNode(true);
    navmenu.parentNode.replaceChild(newToggle, navmenu);

    newToggle.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });


  // Preloader
  const preloader = document.querySelector('#preloader');
  if (preloader) preloader.remove();

  // Scroll top button
  let scrollTop = document.querySelector('.scroll-top');
  if (scrollTop) {
    const newScrollTop = scrollTop.cloneNode(true);
    scrollTop.parentNode.replaceChild(newScrollTop, scrollTop);

    function toggleScrollTop() {
      window.scrollY > 100 ? newScrollTop.classList.add('active') : newScrollTop.classList.remove('active');
    }
    document.addEventListener('scroll', toggleScrollTop);
    toggleScrollTop();

    newScrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // AOS init
  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
  }

  // GLightbox init
  if (typeof GLightbox !== "undefined") {
    GLightbox({ selector: '.glightbox' });
  }

  // Swiper init
  if (typeof Swiper !== "undefined") {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      // Parse config
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      // If a Swiper instance already exists, destroy it first
      if (swiperElement.swiper) {
        swiperElement.swiper.destroy(true, true);
      }

      // Wait until images inside the swiper are loaded before initializing
      imagesLoaded(swiperElement, function() {
        // Adjust config if not enough slides for loop
        const slidesCount = swiperElement.querySelectorAll(".swiper-slide").length;
        if (config.loop && slidesCount <= config.slidesPerView) {
          console.warn("Not enough slides for loop mode, disabling loop.");
          config.loop = false;
        }

        new Swiper(swiperElement, config);
      });
    });
  }

  // Isotope init
  if (typeof Isotope !== "undefined") {
    document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
      let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
      let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
      let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
      let initIsotope;
      imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
        initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
          itemSelector: '.isotope-item',
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });
      });
      isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
        filters.addEventListener('click', function() {
          isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
          this.classList.add('filter-active');
          initIsotope.arrange({ filter: this.getAttribute('data-filter') });
          if (typeof AOS !== 'undefined') AOS.init();
        }, false);
      });
    });
  }
}
