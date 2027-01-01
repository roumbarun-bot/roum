/* ==========================================================================
   로움 통합 홈페이지 v3 — 공통 인터랙션
   헤더 스크롤 상태 · 모바일 메뉴 · 등장 애니메이션 · 맨 위로
   ========================================================================== */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('main-nav');
  var toTop = document.getElementById('to-top');

  /* ---------- 헤더 스크롤 상태 & 맨 위로 버튼 ---------- */

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
    }
    if (toTop) {
      toTop.classList.toggle('is-visible', y > 640);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 모바일 메뉴 ---------- */

  function setMenu(open) {
    if (!menuToggle || !nav) {
      return;
    }
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      var link = event.target;
      while (link && link !== nav && link.tagName !== 'A') {
        link = link.parentElement;
      }
      if (link && link.tagName === 'A') {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1020 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* ---------- 스크롤 등장 애니메이션 ---------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- FAQ 해시(#f06 등)로 들어오면 해당 답변 펼치기 ---------- */

  function openTargetFaq() {
    var hash = window.location.hash || '';
    if (hash.length < 2) {
      return;
    }
    var id = hash.slice(1);
    var target = document.getElementById(id);
    if (target && target.tagName === 'DETAILS') {
      target.open = true;
      if (target.scrollIntoView) {
        target.scrollIntoView({ block: 'start' });
      }
    }
  }

  window.addEventListener('hashchange', openTargetFaq);
  openTargetFaq();
})();
