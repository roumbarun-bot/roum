/* ==========================================================================
   로움 통합 홈페이지 v3 — 오늘의 아로마 카드 뽑기
   서버 없이 동작. 카드 4장 중 한 장을 골라 3D Flip으로 결과를 보여 줍니다.
   ========================================================================== */
(function () {
  'use strict';

  var grid = document.getElementById('aroma-grid');
  var resultBox = document.getElementById('aroma-result');
  var hint = document.getElementById('aroma-hint');

  if (!grid || !resultBox) {
    return;
  }

  /* ---------- 데이터 (로움바른상가 대표 오일 4종과 매칭) ---------- */

  var CARDS = [
    {
      id: 'lavender',
      numeral: 'I',
      name: '라벤더',
      en: 'Lavender',
      keywords: ['잠깐의 쉼', '부드러운 여유'],
      question: '오늘 하루, 나를 위해 내려놓아도 좋을 한 가지는 무엇인가요?',
      oilHref: 'shop/#oil-lavender',
      oilLabel: '스토어에서 라벤더 보기'
    },
    {
      id: 'orange',
      numeral: 'II',
      name: '오렌지 스윗',
      en: 'Orange Sweet',
      keywords: ['가벼운 환기', '밝은 리듬'],
      question: '지금 내 기분에 작은 햇빛을 들여놓는다면 어떤 순간일까요?',
      oilHref: 'shop/#oil-orange',
      oilLabel: '스토어에서 오렌지 스윗 보기'
    },
    {
      id: 'rosemary',
      numeral: 'III',
      name: '로즈마리 캠퍼',
      en: 'Rosemary Camphor',
      keywords: ['또렷한 집중', '새로운 시작'],
      question: '흐릿했던 생각 중 지금 가장 먼저 정리하고 싶은 한 가지는 무엇인가요?',
      oilHref: 'shop/#oil-rosemary',
      oilLabel: '스토어에서 로즈마리 캠퍼 보기'
    },
    {
      id: 'frankincense',
      numeral: 'IV',
      name: '프랭킨센스',
      en: 'Frankincense',
      keywords: ['고요한 중심', '깊은 호흡'],
      question: '바쁜 소리들 사이에서 지금 내 몸이 가장 듣고 싶어 하는 말은 무엇인가요?',
      oilHref: 'shop/#oil-frankincense',
      oilLabel: '스토어에서 프랭킨센스 보기'
    }
  ];

  var HINT_DEFAULT = '카드를 한 장 골라 눌러 보세요.';
  var HINT_PICKED = '오늘의 카드를 뽑았어요. 다시 뽑으려면 아래 ‘다시 뽑기’를 눌러 주세요.';

  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var picked = null;
  var busy = false;

  var SPRIG_SVG =
    '<svg class="aroma-sprig" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M14 106C34 76 58 48 104 16"/>' +
    '<path d="M36 80c-2-14 4-24 16-30-3 13-7 23-16 30z"/>' +
    '<path d="M52 62c10-10 22-13 36-11-8 10-20 15-36 11z"/>' +
    '<path d="M66 46c-1-12 4-21 14-26-2 11-6 20-14 26z"/>' +
    '<path d="M28 94c10-4 19-3 27 3-10 4-19 3-27-3z"/>' +
    '</svg>';

  /* ---------- 유틸 ---------- */

  function shuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    /* 원래 순서 그대로면 한 번 자리를 바꿔 "매번 가볍게 섞이는" 느낌을 살립니다. */
    var same = true;
    for (var k = 0; k < arr.length; k += 1) {
      if (arr[k].id !== CARDS[k].id) {
        same = false;
        break;
      }
    }
    if (same && arr.length > 1) {
      var first = arr[0];
      arr[0] = arr[1];
      arr[1] = first;
    }
    return arr;
  }

  function buildCard(card) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'aroma-card';
    btn.setAttribute('data-card', card.id);
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', '오늘의 아로마 카드 ' + card.numeral + ' — 눌러서 카드 열기');

    var keywords = card.keywords.join(' · ');

    btn.innerHTML =
      '<span class="aroma-card-inner">' +
      '<span class="aroma-face aroma-face--front" aria-hidden="true">' +
      SPRIG_SVG +
      '<span class="aroma-numeral">' +
      card.numeral +
      '</span>' +
      '<span class="aroma-mark">ROUM</span>' +
      '</span>' +
      '<span class="aroma-face aroma-face--back" aria-hidden="true">' +
      '<span class="aroma-back-num">' +
      card.numeral +
      '</span>' +
      '<span class="aroma-back-name">' +
      card.name +
      '</span>' +
      '<span class="aroma-back-en">' +
      card.en +
      '</span>' +
      '<span class="aroma-back-rule"></span>' +
      '<span class="aroma-back-key">' +
      keywords +
      '</span>' +
      '</span>' +
      '</span>';

    btn.addEventListener('click', function () {
      if (busy) {
        return;
      }
      if (picked) {
        return;
      }
      choose(card, btn);
    });

    return btn;
  }

  function render(order) {
    grid.innerHTML = '';
    order.forEach(function (card) {
      grid.appendChild(buildCard(card));
    });
  }

  function cardButtons() {
    return Array.prototype.slice.call(grid.querySelectorAll('.aroma-card'));
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showResult(card) {
    var chips = card.keywords
      .map(function (word) {
        return '<span class="aroma-keyword">' + escapeHtml(word) + '</span>';
      })
      .join('');

    resultBox.innerHTML =
      '<div class="aroma-result-card">' +
      '<p class="aroma-result-label">오늘 뽑은 카드 · ' +
      escapeHtml(card.numeral) +
      '</p>' +
      '<h3 class="aroma-result-name">' +
      escapeHtml(card.name) +
      '</h3>' +
      '<p class="aroma-result-en">' +
      escapeHtml(card.en) +
      '</p>' +
      '<div class="aroma-keywords">' +
      chips +
      '</div>' +
      '<blockquote class="aroma-question">' +
      escapeHtml(card.question) +
      '</blockquote>' +
      '<div class="aroma-result-links">' +
      '<a class="btn btn-primary" href="' +
      escapeHtml(card.oilHref) +
      '">' +
      escapeHtml(card.oilLabel) +
      ' <span class="arrow" aria-hidden="true">→</span></a>' +
      '<a class="btn btn-ghost" href="#find">케어·향기 찾기</a>' +
      '</div>' +
      '<button type="button" class="aroma-reset" id="aroma-reset">↺ 다시 뽑기</button>' +
      '</div>';

    var resetBtn = document.getElementById('aroma-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', reset);
    }
  }

  function choose(card, btn) {
    picked = card;
    btn.classList.add('is-flipped');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', '오늘의 아로마 카드 ' + card.numeral + ' — ' + card.name + ', ' + card.keywords.join(', '));

    cardButtons().forEach(function (other) {
      if (other !== btn) {
        other.classList.add('is-dimmed');
        other.setAttribute('aria-disabled', 'true');
        other.setAttribute('tabindex', '-1');
      }
    });

    if (hint) {
      hint.textContent = HINT_PICKED;
    }

    window.setTimeout(
      function () {
        if (picked === card) {
          showResult(card);
        }
      },
      reduceMotion ? 0 : 380
    );
  }

  function reset() {
    if (busy) {
      return;
    }
    busy = true;

    cardButtons().forEach(function (btn) {
      btn.classList.remove('is-flipped', 'is-dimmed');
      btn.setAttribute('aria-pressed', 'false');
      btn.removeAttribute('aria-disabled');
      btn.removeAttribute('tabindex');
    });

    resultBox.innerHTML = '';
    if (hint) {
      hint.textContent = HINT_DEFAULT;
    }

    window.setTimeout(
      function () {
        picked = null;
        render(shuffle(CARDS));
        busy = false;
        var first = grid.querySelector('.aroma-card');
        if (first) {
          first.focus();
        }
      },
      reduceMotion ? 0 : 850
    );
  }

  /* ---------- 시작 ---------- */

  render(shuffle(CARDS));
})();
