/* ==========================================================================
   내면의 정원 — 비공개 시연 스크립트 (경로 /maumhyang/ 유지)
   · 서버 저장 없음 / 분석 트래커 없음 / 모든 응답은 브라우저 메모리에만
   · 메모 한 줄만 localStorage(이 기기)에 저장
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- 향(오일) 4종 ---------------- */
  var OILS = {
    lavender: {
      id: "lavender",
      name: "라벤더",
      nameAcc: "라벤더를",
      en: "LAVENDER",
      img: "assets/img/card-1.webp",
      question: "오늘 해야 할 일을 다 마치지 않아도 잠시 쉴 수 있을까요?",
      why: "부드럽고 잔잔하게 가라앉는 라벤더의 향은, 긴장을 내려놓고 쉼으로 돌아가는 시간에 잘 어울려요.",
      routine: [
        "어깨를 한 번 올렸다가 천천히 내려요.",
        "턱에 들어간 힘을 잠깐 알아차려요.",
        "숨을 천천히 세 번 내쉬어요."
      ],
      tip: "사용 팁 · 처음에는 향을 맡아 보는 정도로 충분해요. 피부에 직접 바르지 않아요."
    },
    orange: {
      id: "orange",
      name: "오렌지 스윗",
      nameAcc: "오렌지 스윗을",
      en: "SWEET ORANGE",
      img: "assets/img/card-2.webp",
      question: "오늘 나를 가볍게 해 줄 작고 즐거운 일 하나는 무엇일까요?",
      why: "밝고 둥근 오렌지 스윗의 향은, 무겁게 가라앉은 기분에 작은 숨구멍을 내어 주는 데 잘 어울려요.",
      routine: [
        "발바닥이 바닥에 닿는 감각을 알아차려요.",
        "어깨를 넓게 한 번 펴고, 기지개하듯 숨을 들이마셔요.",
        "숨을 가볍게 세 번 내쉬어요."
      ],
      tip: "사용 팁 · 시트러스 향은 햇빛을 오래 받는 피부에 직접 바르지 않아요."
    },
    rosemary: {
      id: "rosemary",
      name: "로즈마리 캠퍼",
      nameAcc: "로즈마리 캠퍼를",
      en: "ROSEMARY CAMPHOR",
      img: "assets/img/card-3.webp",
      question: "지금 가장 먼저 붙들고 싶은 한 가지는 무엇인가요?",
      why: "선명하고 또렷한 로즈마리 캠퍼의 향은, 흐트러진 시선을 한곳에 모아 주는 신호가 되어 줘요.",
      routine: [
        "눈을 살며시 감고 눈가의 힘을 풀어요.",
        "시선을 한 곳에 가만히 두어요.",
        "숨을 천천히 세 번 내쉬어요."
      ],
      tip: "사용 팁 · 임신 중이거나 어린아이와 함께라면 사용을 피하고 전문가와 상의해 주세요."
    },
    frankincense: {
      id: "frankincense",
      name: "프랭킨센스",
      nameAcc: "프랭킨센스를",
      en: "FRANKINCENSE",
      img: "assets/img/card-4.webp",
      question: "천천히 내쉬는 숨 한 번으로, 오늘의 속도를 조금 늦춰 볼까요?",
      why: "깊고 고요한 프랭킨센스의 향은, 길게 내쉬는 호흡 곁에 조용히 머물러 주는 데 잘 어울려요.",
      routine: [
        "혀와 입술 주변의 힘을 살며시 풀어요.",
        "손바닥을 배 위에 가볍게 올려 두어요.",
        "숨을 길게 세 번 내쉬어요."
      ],
      tip: "사용 팁 · 은은하고 깊은 향이에요. 한 방울의 향을 맡아 보는 정도로 시작해요."
    }
  };

  var OIL_IDS = ["lavender", "orange", "rosemary", "frankincense"];
  var CARD_OIL = { 1: "lavender", 2: "orange", 3: "rosemary", 4: "frankincense" };
  var DISLIKE_LABEL = { lavender: "라벤더", orange: "오렌지 스윗", rosemary: "로즈마리", frankincense: "프랭킨센스" };

  /* ---------------- 성찰 질문 3개 ---------------- */
  var QUESTIONS = [
    {
      id: "q1",
      title: "무엇에 눈이 머물렀나요?",
      sub: "고른 그림에서 가장 먼저 눈이 간 곳을 골라 주세요.",
      chips: ["잔잔한 색감", "뻗어가는 선", "따뜻한 빛", "차분한 여백"],
      customLabel: "기타 직접 적기",
      placeholder: "예: 아래로 흐르는 줄기가 좋았어요"
    },
    {
      id: "q2",
      title: "몸에서 지금 가장 또렷한 느낌은?",
      sub: "정답은 없어요. 지금 느껴지는 그대로면 충분해요.",
      chips: ["어깨·턱의 긴장", "눈의 피로", "나른함·무거움", "가슴의 답답함", "비교적 편안함"],
      customLabel: "기타 직접 적기",
      placeholder: "예: 뒷목이 조금 뻣뻣해요"
    },
    {
      id: "q3",
      title: "오늘 나에게 허락하고 싶은 것은?",
      sub: "오늘 하루, 나에게 조금 허락해 주고 싶은 마음을 골라 주세요.",
      chips: ["잠시 멈추고 쉬기", "기분 환기·가벼움", "한 가지에 차분히 집중", "속도를 늦추고 호흡하기"],
      customLabel: "기타 직접 적기",
      placeholder: "예: 좋아하는 음악 한 곡 듣기"
    }
  ];

  /* 폴백 향을 고를 때 쓰는 완만한 참고 가중치 (진단 아님) */
  var AFFINITY = {
    q1: {
      "잔잔한 색감": { lavender: 2, frankincense: 1 },
      "뻗어가는 선": { rosemary: 2, lavender: 1 },
      "따뜻한 빛": { orange: 2, frankincense: 1 },
      "차분한 여백": { frankincense: 2, lavender: 1 }
    },
    q2: {
      "어깨·턱의 긴장": { lavender: 2, frankincense: 1 },
      "눈의 피로": { rosemary: 1, lavender: 1 },
      "나른함·무거움": { orange: 2 },
      "가슴의 답답함": { frankincense: 2 },
      "비교적 편안함": { lavender: 1, orange: 1 }
    },
    q3: {
      "잠시 멈추고 쉬기": { lavender: 2 },
      "기분 환기·가벼움": { orange: 2 },
      "한 가지에 차분히 집중": { rosemary: 2 },
      "속도를 늦추고 호흡하기": { frankincense: 2 }
    }
  };

  var MEMO_KEY = "maumhyang.memo.v1";

  /* ---------------- 상태 ---------------- */
  function emptyAnswers() {
    var a = {};
    QUESTIONS.forEach(function (q) { a[q.id] = { chip: null, text: "", custom: false }; });
    return a;
  }

  var state = {
    screen: "intro",
    mode: "personal",
    order: [1, 2, 3, 4],
    card: null,
    answers: emptyAnswers(),
    qIndex: 0,
    dislikes: {}, // oilId -> true
    noDislike: false,
    skipOil: false,
    result: null,
    memo: ""
  };

  /* ---------------- DOM ---------------- */
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function stamp(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  var el = {
    screens: null,
    homeBtn: $("#homeBtn"),
    modeChip: $("#modeChip"),
    modeSwitch: $("#modeSwitch"),
    modeNote: $("#modeNote"),
    startBtn: $("#startBtn"),
    cardGrid: $("#cardGrid"),
    pickHint: $("#pickHint"),
    step1Next: $("#step1Next"),
    qDots: $("#qDots"),
    qCount: $("#qCount"),
    qTitle: $("#qTitle"),
    qSub: $("#qSub"),
    qChips: $("#qChips"),
    qText: $("#qText"),
    qTextLabel: $("#qTextLabel"),
    qBack: $("#qBack"),
    qNext: $("#qNext"),
    qSkip: $("#qSkip"),
    skipOilBtn: $("#skipOilBtn"),
    dislikeChips: $("#dislikeChips"),
    dislikeHint: $("#dislikeHint"),
    step3Back: $("#step3Back"),
    step3Next: $("#step3Next"),
    resImg: $("#resImg"),
    resName: $("#resName"),
    resEn: $("#resEn"),
    resSwitch: $("#resSwitch"),
    resQuestion: $("#resQuestion"),
    resWhy: $("#resWhy"),
    resTip: $("#resTip"),
    resRoutine: $("#resRoutine"),
    memoInput: $("#memoInput"),
    memoStatus: $("#memoStatus"),
    copyWrap: $("#copyWrap"),
    copyBtn: $("#copyBtn"),
    copyBtnLabel: $("#copyBtnLabel"),
    againBtn: $("#againBtn"),
    finishBtn: $("#finishBtn"),
    endArt: $("#endArt"),
    endImg: $("#endImg"),
    endTitle: $("#endTitle"),
    endText: $("#endText"),
    endRecap: $("#endRecap"),
    endLine: $("#endLine"),
    endCopyWrap: $("#endCopyWrap"),
    endCopyBtn: $("#endCopyBtn"),
    endCopyLabel: $("#endCopyLabel"),
    endAgainBtn: $("#endAgainBtn"),
    endFinishBtn: $("#endFinishBtn"),
    doneRestartBtn: $("#doneRestartBtn"),
    toast: $("#toast")
  };

  /* ---------------- 화면 전환 ---------------- */
  function focusHeading(screen) {
    var map = {
      intro: "#introTitle",
      step1: "#step1Title",
      step2: "#qTitle",
      step3: "#step3Title",
      result: "#resName",
      ending: "#endTitle",
      done: "#doneTitle"
    };
    var node = map[screen] ? $(map[screen]) : null;
    if (node) {
      try { node.focus({ preventScroll: true }); } catch (e) { node.focus(); }
    }
  }

  function go(screen, opts) {
    state.screen = screen;
    el.screens.forEach(function (sec) {
      var on = sec.getAttribute("data-screen") === screen;
      sec.classList.toggle("is-active", on);
    });
    el.homeBtn.hidden = screen === "intro";
    el.modeChip.hidden = !(state.mode === "counsel" && screen !== "intro");
    window.scrollTo(0, 0);
    if (!(opts && opts.noFocus)) focusHeading(screen);
  }

  /* ---------------- 모드 ---------------- */
  function setMode(mode) {
    state.mode = mode === "counsel" ? "counsel" : "personal";
    el.modeSwitch.setAttribute("data-mode", state.mode);
    $all(".mode-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-mode") === state.mode ? "true" : "false");
    });
    el.modeNote.textContent = state.mode === "counsel"
      ? "회원과 함께 보는 모드예요. 마지막에 원장님용 요약을 복사할 수 있어요."
      : "혼자 조용히 보는 모드예요.";
    el.modeChip.hidden = !(state.mode === "counsel" && state.screen !== "intro");
    // 결과·마무리 화면에 머문 채 모드가 바뀐 경우를 대비
    var showCopy = state.mode === "counsel";
    if (state.result) {
      el.copyWrap.hidden = !showCopy;
      el.endCopyWrap.hidden = !showCopy;
    }
  }

  /* ---------------- 세션 초기화 ---------------- */
  function resetSession() {
    state.card = null;
    state.answers = emptyAnswers();
    state.qIndex = 0;
    state.dislikes = {};
    state.noDislike = false;
    state.skipOil = false;
    state.result = null;
    state.memo = "";
    if (el.memoInput) el.memoInput.value = "";
    setMemoStatus(false);
  }

  /* ---------------- 01. 그림 카드 ---------------- */
  function renderStep1() {
    state.order = shuffle([1, 2, 3, 4]);
    el.cardGrid.innerHTML = state.order.map(function (card, i) {
      return '<button type="button" class="plant-card" data-card="' + card + '" aria-pressed="false" aria-label="그림 ' + (i + 1) + '">' +
        '<img src="assets/img/card-' + card + '.webp" width="864" height="1152" alt="" loading="eager" decoding="async">' +
        '<span class="check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</button>';
    }).join("");
    el.step1Next.disabled = true;
    el.pickHint.textContent = "한 장을 고르면 다음으로 넘어갈 수 있어요.";
    el.pickHint.classList.remove("is-picked");
  }

  function onCardPick(e) {
    var btn = e.target.closest(".plant-card");
    if (!btn) return;
    state.card = Number(btn.getAttribute("data-card"));
    $all(".plant-card").forEach(function (b) {
      var on = b === btn;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    el.step1Next.disabled = false;
    el.pickHint.textContent = "그림을 골랐어요. 마음이 바뀌면 다른 그림을 눌러도 좋아요.";
    el.pickHint.classList.add("is-picked");
  }

  /* ---------------- 02. 질문 ---------------- */
  function isAnswered(a) {
    return !!a.chip || a.text.trim().length > 0;
  }

  function renderQuestion() {
    var q = QUESTIONS[state.qIndex];
    var a = state.answers[q.id];

    el.qCount.textContent = "질문 " + (state.qIndex + 1) + " / 3";
    Array.prototype.forEach.call(el.qDots.children, function (dot, i) {
      dot.classList.toggle("is-on", i < state.qIndex);
      dot.classList.toggle("is-now", i === state.qIndex);
    });

    el.qTitle.textContent = q.title;
    el.qSub.textContent = q.sub;

    var customOn = a.chip === null && (a.custom || a.text.trim().length > 0);
    var html = q.chips.map(function (c) {
      return '<button type="button" class="chip" data-chip="' + esc(c) + '" aria-pressed="' + (a.chip === c ? "true" : "false") + '">' + esc(c) + "</button>";
    }).join("");
    html += '<button type="button" class="chip chip--custom" data-custom="1" aria-pressed="' + (customOn ? "true" : "false") + '">' + esc(q.customLabel) + "</button>";
    el.qChips.innerHTML = html;

    el.qText.value = a.text;
    el.qText.placeholder = q.placeholder;
    el.qTextLabel.innerHTML = customOn ? "직접 적어 주세요" : '한 줄 더 적고 싶다면 <span>선택</span>';

    el.qNext.textContent = state.qIndex === 2 ? "다음으로" : "다음 질문";
    el.qNext.disabled = !isAnswered(a);
  }

  function onQChipsClick(e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    var q = QUESTIONS[state.qIndex];
    var a = state.answers[q.id];

    if (chip.hasAttribute("data-custom")) {
      a.chip = null;
      a.custom = true;
      renderQuestion();
      try { el.qText.focus({ preventScroll: false }); } catch (err) { el.qText.focus(); }
      return;
    }
    var val = chip.getAttribute("data-chip");
    a.chip = a.chip === val ? null : val;
    a.custom = false;
    renderQuestion();
  }

  function onQTextInput() {
    var q = QUESTIONS[state.qIndex];
    var a = state.answers[q.id];
    a.text = el.qText.value;
    if (a.chip === null) a.custom = a.custom || a.text.trim().length > 0;
    // 칩 상태만 부드럽게 갱신 (입력 포커스 유지)
    var customChip = el.qChips.querySelector(".chip--custom");
    if (customChip) {
      var customOn = a.chip === null && (a.custom || a.text.trim().length > 0);
      customChip.setAttribute("aria-pressed", customOn ? "true" : "false");
    }
    el.qTextLabel.innerHTML = (a.chip === null && a.custom) ? "직접 적어 주세요" : '한 줄 더 적고 싶다면 <span>선택</span>';
    el.qNext.disabled = !isAnswered(a);
  }

  function onQNext() {
    var a = state.answers[QUESTIONS[state.qIndex].id];
    if (!isAnswered(a)) return;
    if (state.qIndex < 2) {
      state.qIndex += 1;
      renderQuestion();
      try { el.qTitle.focus({ preventScroll: true }); } catch (e) {}
      window.scrollTo(0, 0);
    } else {
      renderStep3();
      go("step3");
    }
  }

  function onQBack() {
    if (state.qIndex > 0) {
      state.qIndex -= 1;
      renderQuestion();
    } else {
      go("step1");
    }
  }

  function onQSkip() {
    if (state.qIndex < 2) {
      state.qIndex += 1;
      renderQuestion();
      try { el.qTitle.focus({ preventScroll: true }); } catch (e) {}
      window.scrollTo(0, 0);
    } else {
      renderStep3();
      go("step3");
    }
  }

  /* ---------------- 03. 선호·기피 향 ---------------- */
  function dislikeCount() { return Object.keys(state.dislikes).length; }

  function renderStep3() {
    $all("#dislikeChips .chip").forEach(function (b) {
      var on = false;
      if (b.hasAttribute("data-dislike")) on = !!state.dislikes[b.getAttribute("data-dislike")];
      else if (b.hasAttribute("data-none")) on = state.noDislike;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var chosen = state.card ? CARD_OIL[state.card] : null;
    if (chosen && state.dislikes[chosen]) {
      el.dislikeHint.hidden = false;
      el.dislikeHint.textContent = "고르신 그림의 향이 포함되어 있어요. 불편하신 향은 피해 다른 향으로 안내해 드릴게요.";
    } else {
      el.dislikeHint.hidden = true;
      el.dislikeHint.textContent = "";
    }

    el.step3Next.textContent = "오늘의 향 보기";
  }

  function onDislikeClick(e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;

    if (chip.hasAttribute("data-none")) {
      state.noDislike = !state.noDislike;
      if (state.noDislike) state.dislikes = {};
    } else if (chip.hasAttribute("data-dislike")) {
      var id = chip.getAttribute("data-dislike");
      if (state.dislikes[id]) delete state.dislikes[id];
      else state.dislikes[id] = true;
      state.noDislike = false;
    }
    renderStep3();
  }

  /* 향 추천 없이 내 기록만 보기 → 향 없이 마무리(성찰 기록) 화면으로 바로 이동 */
  function onSkipOil() {
    state.dislikes = {};
    state.noDislike = false;
    state.skipOil = true;
    renderEnding(computeResult());
  }

  /* ---------------- 결과 계산 ---------------- */
  function computeResult() {
    if (state.skipOil) return { type: "skip" };

    var chosen = CARD_OIL[state.card];
    var disliked = state.dislikes;

    if (!disliked[chosen]) {
      return { type: "oil", chosen: chosen, rec: chosen, switched: false };
    }

    // 고른 그림의 향이 기피 대상 → 남아 있는 향 중에서 답변과 가장 가까운 향을 고른다
    var candidates = OIL_IDS.filter(function (id) { return id !== chosen && !disliked[id]; });
    if (!candidates.length) {
      return { type: "nooil", chosen: chosen };
    }

    var scores = {};
    candidates.forEach(function (id) { scores[id] = 0; });
    QUESTIONS.forEach(function (q) {
      var a = state.answers[q.id];
      if (!a.chip) return;
      var map = AFFINITY[q.id] && AFFINITY[q.id][a.chip];
      if (!map) return;
      Object.keys(map).forEach(function (id) {
        if (scores.hasOwnProperty(id)) scores[id] += map[id];
      });
    });

    var best = candidates[0];
    candidates.forEach(function (id) {
      if (scores[id] > scores[best]) best = id;
    });

    return { type: "oil", chosen: chosen, rec: best, switched: true };
  }

  /* ---------------- 답변 문장 도우미 ---------------- */
  function answerMain(a) {
    if (a.chip) return "“" + a.chip + "”";
    var t = a.text.trim();
    return t ? "“" + t + "”" : "";
  }
  function answerPlain(a) {
    var t = a.text.trim();
    if (a.chip && t) return a.chip + " (“" + t + "”)";
    if (a.chip) return a.chip;
    if (t) return "“" + t + "”";
    return "—";
  }
  function extraNotes() {
    var notes = [];
    QUESTIONS.forEach(function (q) {
      var a = state.answers[q.id];
      var t = a.text.trim();
      if (a.chip && t) notes.push("“" + t + "”");
    });
    return notes;
  }

  function whyParagraphs(res) {
    var oil = OILS[res.rec];
    var chosen = OILS[res.chosen];
    var a1 = answerMain(state.answers.q1) || "고른 그림의 분위기";
    var a2 = answerMain(state.answers.q2) || "지금의 몸 느낌";
    var a3 = answerMain(state.answers.q3) || "오늘의 마음";

    var paras = [];
    paras.push("고르신 그림은 <strong>" + esc(chosen.name) + "</strong> 그림이었어요. 그림에서는 " + esc(a1) + "에 눈이 머물렀고, 몸에서는 " + esc(a2) + "이 가장 또렷하다고 하셨어요. 오늘은 " + esc(a3) + "를 나에게 허락하고 싶다고 하셨지요.");

    var notes = extraNotes();
    if (notes.length) {
      paras.push("한 줄 메모로 " + notes.map(esc).join(", ") + "도 남겨 주셨어요.");
    }

    if (res.switched) {
      paras.push("불편하다고 하신 <strong>" + esc(chosen.name) + "</strong> 향을 피해, 남아 있는 향 중에서 오늘의 답변과 가장 가까운 <strong>" + esc(oil.name) + "</strong> 향을 골랐어요.");
    } else {
      paras.push("그래서 오늘의 향으로 " + esc(oil.nameAcc) + " 골랐어요.");
    }
    paras.push(esc(oil.why));
    return paras;
  }

  /* ---------------- 04. 결과 렌더 ---------------- */
  function renderResult(res) {
    var oil = OILS[res.rec];
    state.result = res;

    el.resImg.src = oil.img;
    el.resImg.alt = oil.name + " 보태니컬 수채화";
    el.resName.textContent = oil.name;
    el.resEn.textContent = oil.en;

    if (res.switched) {
      el.resSwitch.hidden = false;
      el.resSwitch.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v9m0 4.2v.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' +
        "<span>불편하다고 하신 <strong>" + esc(OILS[res.chosen].name) + "</strong> 향을 피해 다른 향을 골랐어요.</span>";
    } else {
      el.resSwitch.hidden = true;
      el.resSwitch.innerHTML = "";
    }

    el.resQuestion.textContent = oil.question;

    el.resWhy.innerHTML = whyParagraphs(res).map(function (p) { return "<p>" + p + "</p>"; }).join("");
    el.resTip.textContent = oil.tip;

    el.resRoutine.innerHTML = oil.routine.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");

    el.memoInput.value = state.memo;
    setMemoStatus(state.memo.trim().length > 0);

    el.copyWrap.hidden = state.mode !== "counsel";
    el.copyBtnLabel.textContent = "원장용 요약 복사";

    go("result");
  }

  /* ---------------- 05. 향 없이 마무리 ---------------- */
  function renderEnding(res) {
    state.result = res;

    if (res.type === "skip") {
      el.endArt.hidden = false;
      el.endImg.src = "assets/img/card-" + state.card + ".webp";
      el.endImg.alt = "고르신 식물 그림";
      el.endTitle.innerHTML = "오늘은 질문만으로 충분해요";
      el.endText.textContent = "향을 고르지 않아도 괜찮아요. 그림 한 장과 세 가지 질문으로 오늘의 나를 잠시 들여다본 시간이면 충분해요.";
    } else {
      el.endArt.hidden = true;
      el.endTitle.innerHTML = "남아 있는 향이 없어요";
      el.endText.textContent = "오늘은 향 없이, 질문으로만 마음을 정리해 볼게요. 피하고 싶은 향을 모두 빼고 보니 어울릴 향이 남아 있지 않았어요.";
    }

    el.endRecap.innerHTML = QUESTIONS.map(function (q) {
      return '<div class="recap-row"><dt>' + esc(q.title) + "</dt><dd>" + esc(answerPlain(state.answers[q.id])) + "</dd></div>";
    }).join("");

    el.endLine.textContent = "어깨를 한 번 내리고, 숨을 길게 한 번 내쉬어 보세요.";

    el.endCopyWrap.hidden = state.mode !== "counsel";
    el.endCopyLabel.textContent = "원장용 요약 복사";

    go("ending");
  }

  /* ---------------- 요약 텍스트 ---------------- */
  function buildSummary() {
    var res = state.result;
    var lines = [];
    lines.push("[내면의 정원 · 상담 모드]");
    lines.push("일시: " + stamp(new Date()));
    if (state.card) lines.push("고르신 그림: " + OILS[CARD_OIL[state.card]].name + " 그림");

    QUESTIONS.forEach(function (q) {
      lines.push("· " + q.title + " " + answerPlain(state.answers[q.id]));
    });

    if (res && res.type === "skip") {
      lines.push("· 향 추천: 없음 (향 없이 질문만 마침)");
    } else if (res && res.type === "nooil") {
      lines.push("· 향 추천: 없음 (피하고 싶은 향을 모두 제외하니 남는 향이 없음)");
    } else if (res && res.type === "oil") {
      var rec = OILS[res.rec];
      var dis = Object.keys(state.dislikes).map(function (id) { return DISLIKE_LABEL[id]; });
      lines.push("· 불편하거나 피하고 싶은 향: " + (dis.length ? dis.join(", ") : "없음"));
      lines.push("· 오늘의 향: " + rec.name);
      if (res.switched) {
        lines.push("· 안내: 불편하다고 하신 " + OILS[res.chosen].name + " 향을 피해 " + rec.name + " 향을 골랐어요.");
      }
      lines.push("· 오늘의 질문: " + rec.question);
      lines.push("· 30초 관찰 루틴: " + rec.routine.join(" / "));
    }
    if (state.memo.trim()) lines.push("· 메모: " + state.memo.trim());
    return lines.join("\n");
  }

  /* ---------------- 클립보드 ---------------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, onOk, onFail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { onOk(); }).catch(function () {
        if (fallbackCopy(text)) onOk(); else onFail();
      });
    } else if (fallbackCopy(text)) {
      onOk();
    } else {
      onFail();
    }
  }

  var toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove("is-on"); }, 2600);
  }

  function handleCopy(labelEl) {
    var text = buildSummary();
    copyText(text, function () {
      labelEl.textContent = "복사했어요 ✓";
      showToast("요약을 복사했어요. 원장님 기록에 붙여 넣어 주세요.");
      setTimeout(function () { labelEl.textContent = "원장용 요약 복사"; }, 2200);
    }, function () {
      showToast("자동 복사가 안 됐어요. 아래 요약을 길게 눌러 복사해 주세요.");
      try { window.prompt("아래 요약을 길게 눌러 복사해 주세요.", text); } catch (e) {}
    });
  }

  /* ---------------- 메모 (이 기기에만) ---------------- */
  var memoTimer = null;
  function setMemoStatus(saved) {
    if (!el.memoStatus) return;
    el.memoStatus.textContent = saved ? "✓ 이 기기에 저장됐어요." : "이 기기에만 저장돼요.";
    el.memoStatus.classList.toggle("is-saved", !!saved);
  }
  function saveMemo() {
    var text = state.memo.trim();
    try {
      if (text) {
        localStorage.setItem(MEMO_KEY, JSON.stringify({ text: text, savedAt: new Date().toISOString() }));
      } else {
        localStorage.removeItem(MEMO_KEY);
      }
      setMemoStatus(text.length > 0);
    } catch (e) {
      el.memoStatus.textContent = text ? "메모는 이 화면에만 남아 있어요." : "이 기기에만 저장돼요.";
      el.memoStatus.classList.remove("is-saved");
    }
  }
  function onMemoInput() {
    state.memo = el.memoInput.value;
    clearTimeout(memoTimer);
    memoTimer = setTimeout(saveMemo, 250);
  }

  /* ---------------- 이벤트 연결 ---------------- */
  function bind() {
    el.screens = $all(".screen");

    $all(".mode-btn").forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); });
    });

    el.startBtn.addEventListener("click", function () {
      resetSession();
      renderStep1();
      go("step1");
    });

    el.homeBtn.addEventListener("click", function () { go("intro"); });

    el.cardGrid.addEventListener("click", onCardPick);
    el.step1Next.addEventListener("click", function () {
      if (state.card === null) return;
      renderQuestion();
      go("step2");
    });

    el.qChips.addEventListener("click", onQChipsClick);
    el.qText.addEventListener("input", onQTextInput);
    el.qText.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); onQNext(); }
    });
    el.qNext.addEventListener("click", onQNext);
    el.qBack.addEventListener("click", onQBack);
    el.qSkip.addEventListener("click", onQSkip);

    el.dislikeChips.addEventListener("click", onDislikeClick);
    el.skipOilBtn.addEventListener("click", onSkipOil);
    el.step3Back.addEventListener("click", function () {
      state.qIndex = 2;
      renderQuestion();
      go("step2");
    });
    el.step3Next.addEventListener("click", function () {
      var res = computeResult();
      if (res.type === "oil") renderResult(res);
      else renderEnding(res);
    });

    el.memoInput.addEventListener("input", onMemoInput);
    el.copyBtn.addEventListener("click", function () { handleCopy(el.copyBtnLabel); });
    el.endCopyBtn.addEventListener("click", function () { handleCopy(el.endCopyLabel); });

    el.againBtn.addEventListener("click", function () {
      resetSession();
      renderStep1();
      go("step1");
    });
    el.finishBtn.addEventListener("click", function () { go("done"); });
    el.endAgainBtn.addEventListener("click", function () {
      resetSession();
      renderStep1();
      go("step1");
    });
    el.endFinishBtn.addEventListener("click", function () { go("done"); });
    el.doneRestartBtn.addEventListener("click", function () { go("intro"); });
  }

  /* ---------------- 시작 ---------------- */
  function init() {
    bind();
    setMode("personal");
    renderStep1();
    go("intro", { noFocus: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
