/**
* Template Name: Medilab
* Template URL: https://bootstrapmade.com/medilab-free-medical-bootstrap-theme/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Post engagement (likes + comments) using browser localStorage
   */
  function initPostEngagement() {
    const postSections = document.querySelectorAll('.post-engagement[data-post-id]');

    if (!postSections.length) {
      return;
    }

    postSections.forEach((section) => {
      const postId = section.dataset.postId;
      const likeBtn = section.querySelector('[data-like-button]');
      const likeCount = section.querySelector('[data-like-count]');
      const commentForm = section.querySelector('[data-comment-form]');
      const commentName = section.querySelector('[data-comment-name]');
      const commentText = section.querySelector('[data-comment-text]');
      const commentsList = section.querySelector('[data-comments-list]');
      const commentsCount = section.querySelector('[data-comments-count]');
      const commentError = section.querySelector('[data-comment-error]');

      if (!postId || !likeBtn || !likeCount || !commentForm || !commentName || !commentText || !commentsList || !commentsCount) {
        return;
      }

      const storageKey = `healthspring_post_data_${postId}`;
      let postData = {
        likes: 0,
        liked: false,
        comments: []
      };

      try {
        const storedData = localStorage.getItem(storageKey);
        if (storedData) {
          const parsed = JSON.parse(storedData);
          postData.likes = Number.isFinite(parsed.likes) ? parsed.likes : 0;
          postData.liked = Boolean(parsed.liked);
          postData.comments = Array.isArray(parsed.comments) ? parsed.comments : [];
        }
      } catch (error) {
        postData = {
          likes: 0,
          liked: false,
          comments: []
        };
      }

      function savePostData() {
        localStorage.setItem(storageKey, JSON.stringify(postData));
      }

      function renderLikeState() {
        likeCount.textContent = `${postData.likes}`;
        likeBtn.setAttribute('aria-pressed', postData.liked ? 'true' : 'false');
        likeBtn.classList.toggle('liked', postData.liked);
      }

      function renderComments() {
        commentsList.innerHTML = '';
        commentsCount.textContent = `${postData.comments.length}`;

        if (!postData.comments.length) {
          const emptyState = document.createElement('p');
          emptyState.className = 'comment-empty-state';
          emptyState.textContent = 'No comments yet. Be the first to comment below.';
          commentsList.appendChild(emptyState);
          return;
        }

        postData.comments.forEach((comment) => {
          const item = document.createElement('article');
          item.className = 'comment-item';

          const header = document.createElement('div');
          header.className = 'comment-item-header';

          const author = document.createElement('strong');
          author.textContent = comment.name;

          const date = document.createElement('span');
          date.textContent = comment.date;

          const body = document.createElement('p');
          body.textContent = comment.text;

          header.appendChild(author);
          header.appendChild(date);
          item.appendChild(header);
          item.appendChild(body);
          commentsList.appendChild(item);
        });
      }

      likeBtn.addEventListener('click', () => {
        if (postData.liked) {
          postData.likes = Math.max(0, postData.likes - 1);
          postData.liked = false;
        } else {
          postData.likes += 1;
          postData.liked = true;
        }

        savePostData();
        renderLikeState();
      });

      commentForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = commentName.value.trim();
        const text = commentText.value.trim();

        if (!name || !text) {
          if (commentError) {
            commentError.textContent = 'Please enter your name and comment before submitting.';
          }
          return;
        }

        const commentDate = new Date().toLocaleString([], {
          dateStyle: 'medium',
          timeStyle: 'short'
        });

        postData.comments.unshift({
          name,
          text,
          date: commentDate
        });

        savePostData();
        renderComments();

        commentForm.reset();
        if (commentError) {
          commentError.textContent = '';
        }
      });

      renderLikeState();
      renderComments();
    });
  }

  initPostEngagement();

})();