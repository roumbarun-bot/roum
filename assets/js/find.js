/* ==========================================================================
   로움 통합 홈페이지 v3 — 나에게 맞는 케어·향기 찾기 (3단계 진단)
   서버 없이 동작. 추천 문구는 로움 자체 작성.
   ========================================================================== */
(function () {
  'use strict';

  var finder = document.getElementById('finder');
  if (!finder) {
    return;
  }

  /* ---------- 데이터 ---------- */

  var PROGRAMS = {
    'pilates-1on1': {
      name: '재활 필라테스 1:1 레슨',
      tag: '움직임 · 1:1 레슨',
      desc: '물리치료학을 전공한 이지민 원장이 몸의 상태를 살피고, 필라테스 기구·자이로토닉과 맨몸 움직임을 함께 진행합니다.',
      href: '#program-rehab',
      linkLabel: '재활 필라테스 보기'
    },
    'pilates-reformer': {
      name: '기구 필라테스 1:1 레슨',
      tag: '기구 · 움직임',
      desc: '필라테스 기구, 자이로토닉을 활용해 몸의 흐름을 살피는 수업입니다. 처음이어도 강사가 동작 하나하나를 함께 안내합니다.',
      href: '#program-rehab',
      linkLabel: '재활 필라테스 보기'
    },
    'bareun-1on1': {
      name: '바른바디플로우 1:1 세션',
      tag: '기능적 움직임 · 1:1',
      desc: '작업치료사 출신 박대인 원장이 SFMA 등 기능적 움직임 평가를 바탕으로 일상 동작과 운동 목표에 맞춘 세션을 진행합니다.',
      href: '#program-rehab',
      linkLabel: '1:1 재활 프로그램 보기'
    },
    omnifit: {
      name: '옴니핏 브레인 트레이닝',
      tag: '두뇌 트레이닝 · 자율신경 케어',
      desc: '운동 전후 뇌파와 자율신경 균형 등을 측정·기록하며 집중도와 현재 컨디션을 수치로 확인합니다.',
      href: '#program-omnifit',
      linkLabel: '옴니핏 브레인 트레이닝 보기'
    }
  };

  var OILS = {
    lavender: {
      name: '라벤더 에센셜 오일',
      en: 'Lavender · 10ml',
      price: '32,000원',
      badge: '입문자 추천 · 잠들기 전',
      line: '“꽃과 허브가 어우러진, 부드럽고 포근한 향”',
      scene: '잠들기 전 손바닥에 한 방울, 또는 따뜻한 물에 풀어 수건으로 목·어깨를 감쌀 때 잘 어울립니다.',
      href: 'shop/#oil-lavender'
    },
    orange: {
      name: '오렌지 스윗 에센셜 오일',
      en: 'Orange Sweet · 10ml',
      price: '15,000원',
      badge: '입문자 추천 · 기분 전환',
      line: '“껍질을 막 벗긴 오렌지처럼 밝고 달콤한 향”',
      scene: '기분을 가볍게 바꾸고 싶은 오후, 디퓨저에 2~3방울을 떨어뜨려 보세요.',
      href: 'shop/#oil-orange'
    },
    rosemary: {
      name: '로즈마리 캠퍼 에센셜 오일',
      en: 'Rosemary ct. Camphor · 10ml',
      price: '26,000원',
      badge: '집중할 때 · 임산부 주의',
      line: '“알싸하고 시원하게 코끝을 깨우는 허브 향”',
      scene: '집중이 필요한 오전, 티슈에 1방울 떨어뜨려 맡아보세요. 임산부는 사용 전 전문가와 상담해 주세요.',
      href: 'shop/#oil-rosemary'
    },
    frankincense: {
      name: '프랭킨센스 에센셜 오일',
      en: 'Frankincense · 10ml',
      price: '56,000원',
      badge: '숨 고르기',
      line: '“수지를 천천히 태울 때처럼 깊고 차분한 향”',
      scene: '호흡을 고르고 싶은 저녁, 디퓨저에 3~5방울을 떨어뜨려 보세요.',
      href: 'shop/#oil-frankincense'
    }
  };

  /* 1단계 선택 → 기본 추천 */
  var STEP1 = {
    desk: { oil: 'rosemary', alt: 'lavender', program: 'pilates-1on1' },
    stiff: { oil: 'frankincense', alt: 'lavender', program: 'bareun-1on1' },
    sleep: { oil: 'lavender', alt: 'frankincense', program: 'pilates-1on1' },
    focus: { oil: 'rosemary', alt: 'orange', program: 'omnifit' },
    refresh: { oil: 'orange', alt: 'rosemary', program: 'pilates-reformer' },
    start: { oil: 'orange', alt: 'lavender', program: 'pilates-1on1' },
    pelvic: { oil: 'lavender', alt: 'orange', program: 'pilates-1on1' },
    me: { oil: 'frankincense', alt: 'lavender', program: 'bareun-1on1' }
  };

  /* 2단계 선택 → 프로그램 보정 (null이면 1단계 기본 유지) */
  var STEP2 = {
    oneone: null,
    machine: 'pilates-reformer',
    checkup: 'omnifit',
    scent: null
  };

  /* ---------- 상태 ---------- */

  var state = { s1: null, s2: null };

  var steps = Array.prototype.slice.call(finder.querySelectorAll('.finder-step'));
  var progressItems = Array.prototype.slice.call(finder.querySelectorAll('.finder-progress .step'));
  var resultBox = document.getElementById('find-result');
  var altBox = document.getElementById('find-alt');
  var summaryEl = document.getElementById('find-result-summary');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  /* ---------- 유틸 ---------- */

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function labelOf(selector) {
    var btn = finder.querySelector(selector);
    if (!btn) {
      return '';
    }
    var label = btn.querySelector('.opt-label');
    return label ? label.textContent.trim() : '';
  }

  function scrollFinderTopIfNeeded() {
    var rect = finder.getBoundingClientRect();
    if (rect.top < 0) {
      var header = document.getElementById('site-header');
      var offset = (header ? header.offsetHeight : 80) + 14;
      var top = window.pageYOffset + rect.top - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  function updateProgress(step) {
    progressItems.forEach(function (item) {
      var n = Number(item.getAttribute('data-progress'));
      item.classList.toggle('is-active', n === step);
      item.classList.toggle('is-done', n < step);
    });
  }

  function showStep(step) {
    steps.forEach(function (el) {
      var n = Number(el.getAttribute('data-step'));
      var isActive = n === step;
      el.classList.toggle('is-active', isActive);
      if (isActive) {
        el.removeAttribute('hidden');
      } else {
        el.setAttribute('hidden', '');
      }
    });
    updateProgress(step);
  }

  function clearSelection(attr) {
    var nodes = finder.querySelectorAll('[' + attr + ']');
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.remove('is-selected');
      node.setAttribute('aria-pressed', 'false');
    });
  }

  function markSelection(attr, value) {
    clearSelection(attr);
    var target = finder.querySelector('[' + attr + '="' + value + '"]');
    if (target) {
      target.classList.add('is-selected');
      target.setAttribute('aria-pressed', 'true');
    }
  }

  function setHash(hash) {
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, '', hash);
      } catch (e) {
        /* file:// 등에서는 해시 변경이 막힐 수 있음 — 무시 */
      }
    }
  }

  /* ---------- 결과 렌더 ---------- */

  function resolve(s1, s2) {
    var base = STEP1[s1];
    if (!base) {
      return null;
    }
    var programKey = STEP2[s2] || base.program;
    var program = PROGRAMS[programKey] || PROGRAMS[base.program];
    var oil = OILS[base.oil];
    var alt = OILS[base.alt];
    return { program: program, oil: oil, alt: alt, programKey: programKey };
  }

  function renderResult(s1, s2) {
    var pick = resolve(s1, s2);
    if (!pick || !resultBox || !altBox) {
      return;
    }

    var scentNote = s2 === 'scent'
      ? ' 향으로 마무리하는 홈 리추얼을 함께 제안합니다.'
      : '';

    resultBox.innerHTML =
      '<div class="result-card">' +
        '<span class="rc-label">추천 케어</span>' +
        '<div class="tag-row"><span class="tag tag--accent">' + pick.program.tag + '</span></div>' +
        '<h4>' + pick.program.name + '</h4>' +
        '<p>' + pick.program.desc + scentNote + '</p>' +
        '<div class="rc-links">' +
          '<a class="text-link" href="' + pick.program.href + '">' + pick.program.linkLabel + ' →</a>' +
          '<a class="text-link" href="#contact">상담·문의하기 →</a>' +
        '</div>' +
      '</div>' +
      '<div class="result-card">' +
        '<span class="rc-label">추천 오일</span>' +
        '<div class="tag-row"><span class="tag">' + pick.oil.badge + '</span></div>' +
        '<h4>' + pick.oil.name + '<small>' + pick.oil.en + '</small></h4>' +
        '<p class="rc-line">' + pick.oil.line + '</p>' +
        '<p>' + pick.oil.scene + '</p>' +
        '<p class="rc-price">' + pick.oil.price + '</p>' +
        '<div class="rc-links">' +
          '<a class="text-link" href="' + pick.oil.href + '">스토어에서 오일 보기 →</a>' +
        '</div>' +
      '</div>';

    altBox.innerHTML =
      '<span>함께 보면 좋은 향 — <strong>' + pick.alt.name + '</strong> ' + pick.alt.price + '</span>' +
      '<a class="text-link" href="' + pick.alt.href + '">' + pick.alt.name + ' 보기 →</a>';
    altBox.removeAttribute('hidden');

    if (summaryEl) {
      summaryEl.textContent = labelOf('[data-step1="' + s1 + '"]') + ' · ' + labelOf('[data-step2="' + s2 + '"]');
    }
  }

  /* ---------- 흐름 ---------- */

  function chooseStep1(value) {
    if (!STEP1[value]) {
      return;
    }
    state.s1 = value;
    state.s2 = null;
    markSelection('data-step1', value);
    clearSelection('data-step2');
    showStep(2);
    scrollFinderTopIfNeeded();
  }

  function chooseStep2(value) {
    if (!state.s1 || !Object.prototype.hasOwnProperty.call(STEP2, value)) {
      return;
    }
    state.s2 = value;
    markSelection('data-step2', value);
    renderResult(state.s1, state.s2);
    showStep(3);
    setHash('#find-result=' + state.s1 + '.' + state.s2);
    scrollFinderTopIfNeeded();
  }

  function backToStep(step) {
    showStep(step);
    scrollFinderTopIfNeeded();
  }

  function resetAll() {
    state.s1 = null;
    state.s2 = null;
    clearSelection('data-step1');
    clearSelection('data-step2');
    if (altBox) {
      altBox.setAttribute('hidden', '');
    }
    showStep(1);
    setHash('#find');
    scrollFinderTopIfNeeded();
  }

  function copyShareLink() {
    var url = window.location.href;
    function done() {
      showToast('결과 링크를 복사했어요');
    }
    function fallback() {
      var area = document.createElement('textarea');
      area.value = url;
      area.setAttribute('readonly', '');
      area.style.position = 'absolute';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        done();
      } catch (e) {
        showToast('링크를 직접 복사해 주세요: ' + url);
      }
      document.body.removeChild(area);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- 이벤트 ---------- */

  finder.addEventListener('click', function (event) {
    var target = event.target;
    while (target && target !== finder && !target.getAttribute('data-step1') &&
      !target.getAttribute('data-step2') && !target.getAttribute('data-back') &&
      !target.hasAttribute('data-reset') && target.id !== 'find-share') {
      target = target.parentElement;
    }
    if (!target || target === finder) {
      return;
    }
    if (target.getAttribute('data-step1')) {
      chooseStep1(target.getAttribute('data-step1'));
    } else if (target.getAttribute('data-step2')) {
      chooseStep2(target.getAttribute('data-step2'));
    } else if (target.getAttribute('data-back')) {
      backToStep(Number(target.getAttribute('data-back')) === 2 && state.s1 ? 2 : 1);
    } else if (target.hasAttribute('data-reset')) {
      resetAll();
    } else if (target.id === 'find-share') {
      copyShareLink();
    }
  });

  /* ---------- 해시로 결과 복원 (#find-result=desk.oneone) ---------- */

  (function restoreFromHash() {
    var hash = window.location.hash || '';
    var match = /^#find-result=([a-z]+)\.([a-z]+)$/.exec(hash);
    if (!match) {
      return;
    }
    var s1 = match[1];
    var s2 = match[2];
    if (!STEP1[s1] || !Object.prototype.hasOwnProperty.call(STEP2, s2)) {
      return;
    }
    state.s1 = s1;
    state.s2 = s2;
    markSelection('data-step1', s1);
    markSelection('data-step2', s2);
    renderResult(s1, s2);
    showStep(3);
  })();
})();
