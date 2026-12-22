/* =========================================================
   🏢 STUDIO YES · 스튜디오 예스 — 4인 AI 가상 오피스
   순수 정적 웹앱 (HTML / CSS / JS) · Firebase Realtime Database 대응
   ========================================================= */
(function () {
  'use strict';

  // ---------- 기본 상수 ----------
  var W = 480, H = 300;
  var SEAT_Y = 176;
  var SPEED = 78; // px/sec

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // ---------- 상태 메타 ----------
  var STATE_META = {
    working:  { label: '작업 중', icon: '💻' },
    thinking: { label: '고민 중', icon: '💭' },
    done:     { label: '완료',   icon: '✅' },
    idle:     { label: '휴식',   icon: '☕' },
    meeting:  { label: '회의',   icon: '📢' }
  };

  var STATE_ALIASES = {
    'working': 'working', '작업': 'working', '작업 중': 'working', '작업중': 'working', '일하는 중': 'working',
    'thinking': 'thinking', '고민': 'thinking', '고민 중': 'thinking', '고민중': 'thinking', '생각 중': 'thinking',
    'done': 'done', '완료': 'done', '완료됨': 'done', '끝': 'done',
    'idle': 'idle', '휴식': 'idle', '휴식 중': 'idle', '대기': 'idle', '쉬는 중': 'idle',
    'meeting': 'meeting', '회의': 'meeting', '회의 중': 'meeting'
  };

  // ---------- 4인 에이전트 정의 ----------
  var AGENTS = [
    {
      id: 'phoebe', name: '피비', en: 'Phoebe', role: '일상 + 전체 총괄',
      duty: '일정·할 일 · 배민/쿠팡이츠 답글 · 쿠팡 리뷰·이벤트 · 노션 정리 · 릴스 캡션',
      color: '#9F7AEA', colorL: '#EDE7FF', colorD: '#6d4fc0', hair: '#8a6fe0',
      deskX: 16, seatX: 46,
      lounge: { x: 100, y: 262 }, meet: { x: 204, y: 268 },
      init: { state: 'working', task: '쿠팡 리뷰 10건 작성 중' },
      chips: ['쿠팡 리뷰 10건 작성 중', '예스플리즈 배민·쿠팡이츠 답글 정리', '오늘 일정·할 일 확인 중', '노션 할 일·메모 정리 중', '릴스 캡션 마무리 중'],
      demo: [
        { state: 'working', task: '쿠팡 리뷰 10건 작성 중' },
        { state: 'done', task: '쿠팡 리뷰 10건 완료!' },
        { state: 'idle', task: '잠깐 커피 한 잔 ☕' },
        { state: 'working', task: '예스플리즈 배민·쿠팡이츠 답글 정리 중' },
        { state: 'thinking', task: '오늘 일정·할 일 정리 중' },
        { state: 'working', task: '릴스 캡션 마무리 중' }
      ]
    },
    {
      id: 'muse', name: '뮤즈', en: 'Muse', role: '인사이트 분석 + 네이버',
      duty: '인스타 인사이트 공유·분석 · 네이버 스마트플레이스 리뷰 · 네이버 블로그',
      color: '#10B981', colorL: '#DCF7EC', colorD: '#0b7f5b', hair: '#16a37d',
      deskX: 110, seatX: 140,
      lounge: { x: 136, y: 262 }, meet: { x: 216, y: 228 },
      init: { state: 'thinking', task: '시계 릴스 인사이트 분석 중' },
      chips: ['시계 릴스 인사이트 분석 중', '인스타 인사이트 정리 중', '네이버 스마트플레이스 리뷰 답글', '네이버 블로그 임시저장 점검', '인스타 주간 지표 정리 중'],
      demo: [
        { state: 'thinking', task: '시계 릴스 인사이트 분석 중' },
        { state: 'working', task: '인스타 인사이트 정리 중' },
        { state: 'done', task: '인사이트 공유 완료!' },
        { state: 'idle', task: '잠깐 스트레칭 중' },
        { state: 'working', task: '네이버 스마트플레이스 리뷰 답글 중' },
        { state: 'thinking', task: '블로그 소재 고민 중' }
      ]
    },
    {
      id: 'dot', name: '닷', en: 'Dot / GPT', role: '기획 + 이미지 생성 + 가계부',
      duty: '집핀 & 예스플리즈 시즌메뉴 기획 · 이미지 생성 · 릴스 기획 · 가계부 관리',
      color: '#F97316', colorL: '#FFEBD9', colorD: '#c05a0e', hair: '#e2661a',
      deskX: 288, seatX: 318,
      lounge: { x: 60, y: 276 }, meet: { x: 276, y: 268 },
      init: { state: 'working', task: '겨울 스튜 시즌메뉴 이미지 시안' },
      chips: ['가계부 관리·정리 중', '겨울 스튜 시즌메뉴 이미지 시안', '집핀 크리스마스 릴스 기획 중', '예스플리즈 메뉴 이미지 생성 중', '집핀 DIY 콘텐츠 기획 중', '미리캔버스 요소 아이디어 중'],
      demo: [
        { state: 'working', task: '겨울 스튜 시즌메뉴 이미지 시안' },
        { state: 'thinking', task: '메뉴 네이밍 고민 중' },
        { state: 'working', task: '크리스마스 릴스 기획 중' },
        { state: 'done', task: '시즌메뉴 시안 완성!' },
        { state: 'idle', task: '커피 타임 ☕' },
        { state: 'working', task: '집핀 DIY 콘텐츠 이미지 생성 중' }
      ]
    },
    {
      id: 'claude', name: '클로드', en: 'Claude', role: '문서작성 + 학교업무',
      duty: '공문·교재·생기부 등 긴 문서 초안 작성 · 학교 업무',
      color: '#B45309', colorL: '#FDEFCB', colorD: '#8a3f07', hair: '#8a4b16',
      deskX: 382, seatX: 412,
      lounge: { x: 172, y: 276 }, meet: { x: 264, y: 228 },
      init: { state: 'working', task: '3학년 생기부 문안 초안 작성 중' },
      chips: ['3학년 생기부 문안 초안 작성 중', '건축구조 교재 편집 중', '산학겸임 공문 초안 작성 중', '학교 행사 안내문 작성 중', '2027 입학 자료 정리 중'],
      demo: [
        { state: 'working', task: '3학년 생기부 문안 초안 작성 중' },
        { state: 'thinking', task: '공문 문구 다듬는 중' },
        { state: 'working', task: '건축구조 교재 편집 중' },
        { state: 'done', task: '생기부 초안 완료!' },
        { state: 'idle', task: '휴식 중' },
        { state: 'working', task: '산학겸임 공문 초안 작성 중' }
      ]
    }
  ];

  var agents = AGENTS.map(function (def, i) {
    var ag = Object.assign({}, def);
    ag.state = def.init.state;
    ag.task = def.init.task;
    ag.bubble = def.init.task;
    ag.seat = { x: def.seatX, y: SEAT_Y };
    ag.pos = { x: def.seatX, y: SEAT_Y };
    ag.target = { x: def.seatX, y: SEAT_Y };
    ag.walking = false;
    ag.phase = i * 1.7;
    ag.breaking = false;
    ag.breakReturn = 0;
    ag.demoIdx = 0;
    ag._pushTimer = null;
    return ag;
  });

  function agentById(id) {
    for (var i = 0; i < agents.length; i++) if (agents[i].id === id) return agents[i];
    return null;
  }

  // ---------- 공용 대화방 발신자 메타 ----------
  var CHAT_SENDERS = {
    jiye: {
      name: '지예', badge: '👑 지예 대표님', emoji: '👑', isOwner: true, agentId: null,
      color: '#D4A017', colorL: '#FFF4CC', colorD: '#7a5500'
    }
  };
  var CHAT_EMOJI = { phoebe: '💜', muse: '💚', dot: '🧡', claude: '🤎' };
  AGENTS.forEach(function (def) {
    CHAT_SENDERS[def.id] = {
      name: def.name, badge: CHAT_EMOJI[def.id] + ' ' + def.name, emoji: CHAT_EMOJI[def.id], isOwner: false,
      agentId: def.id, color: def.color, colorL: def.colorL, colorD: def.colorD
    };
  });
  var CHAT_ALIASES = {
    '지예': 'jiye', '대표': 'jiye', '대표님': 'jiye',
    '피비': 'phoebe', '뮤즈': 'muse', '닷': 'dot', '클로드': 'claude'
  };

  // ---------- 시간대 팔레트 ----------
  var TOD = {
    day: {
      label: '낮', skyTop: '#7fc9ee', skyBot: '#d8f1ff', sun: '#ffe27a',
      sunGlow: 'rgba(255,230,130,0.45)', cloud: '#ffffff', city: '#8bbccd',
      stars: false, tint: null
    },
    sunset: {
      label: '노을', skyTop: '#ff8a5b', skyBot: '#ffd79a', sun: '#ffd166',
      sunGlow: 'rgba(255,170,90,0.5)', cloud: '#ffd9c2', city: '#a5634a',
      stars: false, tint: 'rgba(255,150,80,0.16)'
    },
    night: {
      label: '밤', skyTop: '#16224f', skyBot: '#3f4f92', sun: '#f4f1d0',
      sunGlow: 'rgba(220,230,255,0.25)', cloud: '#9aa8d8', city: '#1d2850',
      stars: true, tint: 'rgba(95,110,190,0.34)'
    }
  };

  var STARS = [[10, 8], [26, 18], [44, 6], [62, 14], [78, 24], [96, 10], [110, 20], [18, 30], [52, 26], [88, 32], [118, 8], [6, 20]];

  // ---------- DOM ----------
  var els = {
    modeBadge: $('#modeBadge'),
    todBtns: $$('.tod-btn'),
    btnFirebase: $('#btnFirebase'),
    stage: $('#stage'),
    office: $('#office'),
    overlay: $('#overlay'),
    btnMeeting: $('#btnMeeting'),
    btnDemo: $('#btnDemo'),
    btnReset: $('#btnReset'),
    demoNote: $('#demoNote'),
    cards: $('#cards'),
    editor: $('#editor'),
    editWho: $('#editWho'),
    editAppLink: $('#editAppLink'),
    stateBtns: $$('.state-btn'),
    taskInput: $('#taskInput'),
    taskChips: $('#taskChips'),
    logList: $('#logList'),
    logCount: $('#logCount'),
    chatSection: $('#chat'),
    chatList: $('#chatList'),
    chatSub: $('#chatSub'),
    btnChatJump: $('#btnChatJump'),
    chatJumpCount: $('#chatJumpCount'),
    chatSender: $('#chatSender'),
    chatText: $('#chatText'),
    chatSend: $('#chatSend'),
    chatNote: $('#chatNote'),
    fbModal: $('#fbModal'),
    fbClose: $('#fbClose'),
    fbInput: $('#fbInput'),
    fbConnect: $('#fbConnect'),
    fbDisconnect: $('#fbDisconnect'),
    fbSample: $('#fbSample'),
    fbStatus: $('#fbStatus'),
    appLinkPhoebe: $('#appLinkPhoebe'),
    appLinkMuse: $('#appLinkMuse'),
    appLinkDot: $('#appLinkDot'),
    appLinkClaude: $('#appLinkClaude'),
    appLinkSave: $('#appLinkSave'),
    appLinkReset: $('#appLinkReset'),
    appLinkStatus: $('#appLinkStatus'),
    toast: $('#toast')
  };

  var ctx = els.office.getContext('2d');
  var bgCache = null;
  var curTod = 'day';
  var selectedId = 'phoebe';
  var logs = [];
  var demoOn = false;
  var demoNext = 0;
  var breakTimer = 11;
  var meeting = { active: false, saved: null, timer: null };

  var FB_KEY = 'studioYesOffice.firebaseConfig.v1';
  var FB_DISABLED_KEY = 'studioYesOffice.firebaseDisabled.v1';
  // 기본 Firebase 프로젝트(studio-yes-office) — 설정을 저장하지 않은 기기에서도 바로 LIVE로 연결
  var DEFAULT_FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBgeuyr0ue_s4irL7mdvlFI3aFwLwIrLDc',
    authDomain: 'studio-yes-office.firebaseapp.com',
    databaseURL: 'https://studio-yes-office-default-rtdb.firebaseio.com',
    projectId: 'studio-yes-office',
    storageBucket: 'studio-yes-office.firebasestorage.app',
    messagingSenderId: '636419546700',
    appId: '1:636419546700:web:e8b4b37e53c231a1dc9ee9'
  };
  var fb = { mode: 'demo', app: null, db: null, ref: null, infoRef: null, valueRef: null, chatRef: null, _timer: null };

  // 대화방 상태
  var chatMessages = [];   // [{ id, sender, text, createdAt }] — 최신 50건, 오래된 순
  var chatSeen = {};       // 이미 본 메시지 id
  var chatReady = false;   // 첫 스냅샷을 받았는지 (첫 로드에는 말풍선 반응 안 함)
  var chatJumpTimer = null; // 💬 대화방 바로가기 — 스크롤 뒤 입력창 포커스 예약

  // ↗ 앱 열기 링크 (에이전트별 실제 AI 어플 주소 — localStorage에 저장)
  var APP_LINK_KEY = 'studioYesOffice.appLinks.v1';
  var DEFAULT_APP_LINKS = {
    phoebe: '',
    muse: 'https://muse.ai/',
    dot: 'https://chatgpt.com/dots/4a3dfa7f80472c9dbdca9ce773bbf5b8cf0c9b16f0975369ce3d69b0a054be1d~6b2a1f05e01c81989ec135a5ff3992db',
    claude: 'https://claude.ai/duet'
  };
  var PHOEBE_APP_TOAST = '피클(Pickle) 앱에서 피비와 바로 대화해 보세요!';
  var appLinks = loadAppLinks();

  // =========================================================
  //  작은 그리기 헬퍼
  // =========================================================
  function px(g, x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function rr(g, x, y, w, h, r, fill, stroke, lw) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }

  function circle(g, cx, cy, r, fill, stroke, lw) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }

  function hexA(hex, a) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + gg + ',' + b + ',' + a + ')';
  }

  // =========================================================
  //  배경(정적) 그리기
  // =========================================================
  function drawCloud(g, x, y, color) {
    px(g, x, y, 18, 5, color);
    px(g, x + 4, y - 3, 12, 4, color);
    px(g, x + 14, y + 2, 10, 4, color);
  }

  function drawWindow(g, x, y, w, h, tod) {
    var T = TOD[tod];
    px(g, x - 5, y - 5, w + 10, h + 10, '#7a4f28');
    px(g, x - 3, y - 3, w + 6, h + 6, '#5b3a1e');

    var grad = g.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, T.skyTop);
    grad.addColorStop(1, T.skyBot);
    g.fillStyle = grad;
    g.fillRect(x, y, w, h);

    if (T.stars) {
      for (var i = 0; i < STARS.length; i++) {
        var sx = STARS[i][0], sy = STARS[i][1];
        if (sx < w - 6 && sy < h - 20) px(g, x + sx, y + sy, 1, 1, 'rgba(255,255,235,0.85)');
      }
    }

    if (tod === 'day') {
      circle(g, x + w - 24, y + 16, 10, T.sunGlow);
      circle(g, x + w - 24, y + 16, 6, T.sun);
      drawCloud(g, x + 20, y + 20, T.cloud);
      drawCloud(g, x + 70, y + 32, T.cloud);
    } else if (tod === 'sunset') {
      circle(g, x + w * 0.62, y + h - 22, 14, T.sunGlow);
      circle(g, x + w * 0.62, y + h - 22, 8, T.sun);
      drawCloud(g, x + 24, y + 20, T.cloud);
    } else {
      circle(g, x + w - 28, y + 18, 7, T.sun);
      circle(g, x + w - 24, y + 15, 6, T.skyTop);
      drawCloud(g, x + 24, y + 22, T.cloud);
    }

    // 도시 실루엣
    for (var k = 0; k < 14; k++) {
      var bw = 8 + ((k * 7) % 9);
      var bh = 8 + ((k * 13) % 16);
      var bx = x + k * 11;
      if (bx + bw <= x + w) px(g, bx, y + h - bh, bw, bh, T.city);
    }
    if (tod === 'night') {
      for (var j = 0; j < 10; j++) {
        var wx = x + 4 + ((j * 29) % (w - 10));
        var wy = y + h - 4 - ((j * 7) % 10);
        px(g, wx, wy, 2, 2, 'rgba(255,220,130,0.85)');
      }
    }

    // 창틀 십자바
    px(g, x + Math.floor(w / 2) - 2, y, 4, h, '#7a4f28');
    px(g, x + Math.floor(w / 2) - 1, y, 2, h, '#8a5a32');

    // 창틀 선반
    px(g, x - 8, y + h + 5, w + 16, 5, '#d9b27f');
    px(g, x - 8, y + h + 10, w + 16, 2, '#7a4f28');
  }

  function drawSign(g) {
    // 매다는 줄
    px(g, 194, 0, 2, 9, '#7a4f28');
    px(g, 284, 0, 2, 9, '#7a4f28');
    // 그림자 + 나무 간판
    px(g, 183, 12, 118, 29, 'rgba(60,35,15,0.25)');
    px(g, 180, 8, 120, 30, '#5b3a1e');
    px(g, 182, 10, 116, 26, '#f2e2c6');
    px(g, 184, 12, 112, 22, '#f8ecd6');
    // 좌우 전구
    px(g, 187, 20, 4, 4, '#9F7AEA');
    px(g, 289, 20, 4, 4, '#F97316');
    // 간판 텍스트
    g.save();
    g.font = 'bold 12px Galmuri11, Galmuri9, "Apple SD Gothic Neo", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#5b3a1e';
    g.fillText('STUDIO YES', 240, 20);
    g.restore();
    // 4인 컬러 도트
    var cs = ['#9F7AEA', '#10B981', '#F97316', '#B45309'];
    for (var i = 0; i < 4; i++) px(g, 231 + i * 5, 29, 3, 3, cs[i]);
  }

  function drawClock(g, cx, cy, r) {
    circle(g, cx, cy, r, '#fff8ea', '#5b3a1e', 2);
    g.strokeStyle = '#5b3a1e';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - 3, cy - 3); g.stroke();
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 4, cy - 3); g.stroke();
    px(g, cx - 1, cy - 1, 2, 2, '#5b3a1e');
  }

  function drawWhiteboard(g) {
    px(g, 196, 64, 88, 34, '#8a5a32');
    px(g, 199, 67, 82, 28, '#fbfdf8');
    px(g, 204, 73, 28, 2, '#c8d6e5');
    px(g, 204, 79, 22, 2, '#c8d6e5');
    px(g, 204, 85, 30, 2, '#c8d6e5');
    // 4인 스티키 메모
    px(g, 250, 70, 8, 8, '#EDE7FF');
    px(g, 261, 70, 8, 8, '#DCF7EC');
    px(g, 250, 81, 8, 8, '#FFEBD9');
    px(g, 261, 81, 8, 8, '#FDEFCB');
    // 트레이 + 마커
    px(g, 206, 98, 68, 3, '#7a4f28');
    px(g, 220, 96, 8, 2, '#9F7AEA');
    px(g, 232, 96, 8, 2, '#10B981');
    px(g, 244, 96, 8, 2, '#F97316');
    px(g, 256, 96, 8, 2, '#B45309');
  }

  function drawLounge(g) {
    // 커피 캐비닛
    px(g, 12, 220, 44, 38, '#8a5a32');
    px(g, 10, 216, 48, 6, '#b9855a');
    px(g, 16, 226, 16, 28, '#9c6a3d');
    px(g, 36, 226, 16, 28, '#9c6a3d');
    px(g, 30, 238, 2, 4, '#5b3a1e');
    px(g, 36, 238, 2, 4, '#5b3a1e');
    // 커피 머신
    px(g, 16, 194, 34, 4, '#5a5a68');
    px(g, 18, 198, 30, 18, '#3c3c46');
    px(g, 22, 201, 14, 6, '#22222a');
    px(g, 40, 201, 3, 3, '#ef5350');
    px(g, 40, 206, 3, 3, '#66bb6a');
    px(g, 44, 208, 2, 4, '#22222a');
    px(g, 42, 212, 5, 4, '#fff8ea');
    // 소파
    px(g, 66, 274, 4, 4, '#5b3a1e');
    px(g, 158, 274, 4, 4, '#5b3a1e');
    px(g, 62, 266, 104, 8, '#7a4f28');
    px(g, 62, 244, 8, 26, '#8a5a32');
    px(g, 158, 244, 8, 26, '#8a5a32');
    px(g, 70, 236, 88, 14, '#a86f3b');
    px(g, 72, 236, 40, 10, '#d9a05b');
    px(g, 116, 236, 40, 10, '#d9a05b');
    px(g, 70, 250, 88, 16, '#e3b877');
    px(g, 70, 258, 88, 1, '#c99a5c');
    // 커피 테이블
    g.save();
    g.beginPath();
    g.ellipse(114, 288, 28, 8, 0, 0, Math.PI * 2);
    g.fillStyle = '#d9a05b';
    g.fill();
    g.strokeStyle = '#8a5a32';
    g.lineWidth = 2;
    g.stroke();
    g.restore();
    px(g, 104, 282, 5, 4, '#fff8ea');
    px(g, 109, 283, 1, 2, '#fff8ea');
    // 왼쪽 화분
    px(g, 26, 282, 16, 12, '#a86f3b');
    px(g, 24, 292, 20, 2, '#7a4f28');
    px(g, 30, 268, 8, 16, '#4a9c6d');
    px(g, 22, 272, 10, 6, '#5fb880');
    px(g, 36, 262, 8, 12, '#5fb880');
    px(g, 28, 258, 8, 10, '#6cc98f');
    px(g, 34, 252, 6, 8, '#7ad39a');
  }

  function drawMeetingTable(g) {
    var stools = [[200, 266], [280, 266], [240, 224], [240, 286]];
    for (var i = 0; i < stools.length; i++) {
      var sx = stools[i][0], sy = stools[i][1];
      px(g, sx - 6, sy + 5, 3, 5, '#5b3a1e');
      px(g, sx + 3, sy + 5, 3, 5, '#5b3a1e');
      px(g, sx - 7, sy, 14, 5, '#8a5a32');
      px(g, sx - 6, sy, 12, 2, '#b9855a');
    }
    g.save();
    g.beginPath();
    g.ellipse(240, 250, 34, 19, 0, 0, Math.PI * 2);
    g.fillStyle = '#8a5a32';
    g.fill();
    g.beginPath();
    g.ellipse(240, 247, 32, 17, 0, 0, Math.PI * 2);
    g.fillStyle = '#d9a05b';
    g.fill();
    g.strokeStyle = '#b17a43';
    g.lineWidth = 1;
    g.beginPath();
    g.ellipse(240, 247, 24, 11, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
    // 테이블 위 소품
    px(g, 222, 242, 6, 5, '#fff8ea');
    px(g, 230, 240, 7, 6, '#fffdf7');
    px(g, 248, 243, 6, 5, '#fff8ea');
    px(g, 256, 246, 7, 5, '#e3b877');
    px(g, 238, 252, 8, 5, '#9F7AEA');
  }

  function drawDesk(g, ag) {
    var x = ag.deskX;
    px(g, x + 4, 170, 80, 6, 'rgba(60,35,15,0.18)');
    px(g, x + 4, 158, 6, 14, '#7a4f28');
    px(g, x + 74, 158, 6, 14, '#7a4f28');
    // 의자
    px(g, ag.seatX - 9, 171, 18, 4, '#6b4423');
    px(g, ag.seatX - 8, 175, 3, 5, '#4a3018');
    px(g, ag.seatX + 5, 175, 3, 5, '#4a3018');
    // 책상 앞판(서랍)
    px(g, x + 2, 144, 80, 18, '#a86f3b');
    px(g, x + 2, 144, 80, 2, '#8a5a32');
    for (var k = 0; k < 3; k++) {
      px(g, x + 6 + k * 26, 149, 22, 9, '#b97e46');
      px(g, x + 14 + k * 26, 153, 6, 2, '#6b4423');
    }
    // 상판
    px(g, x, 128, 84, 16, '#d9a05b');
    px(g, x, 128, 84, 3, '#f0c98a');
    px(g, x, 141, 84, 3, '#b17a43');
    // 스탠드
    px(g, x + 2, 125, 8, 3, '#2f2a3a');
    px(g, x + 5, 111, 2, 14, '#2f2a3a');
    px(g, x + 1, 105, 10, 7, '#ffd166');
    px(g, x + 1, 105, 10, 2, '#ffe9a8');
    // 키보드 · 마우스 · 머그컵
    px(g, x + 14, 132, 26, 7, '#efe3cb');
    px(g, x + 16, 134, 22, 1, '#c9b89a');
    px(g, x + 16, 136, 22, 1, '#c9b89a');
    px(g, x + 42, 134, 4, 5, '#efe3cb');
    px(g, x + 44, 129, 5, 5, '#fff8ea');
    px(g, x + 49, 130, 2, 3, '#fff8ea');
    // 모니터
    var mx = x + 54;
    px(g, mx + 11, 122, 4, 6, '#2f2a3a');
    px(g, mx + 5, 126, 16, 2, '#2f2a3a');
    px(g, mx, 104, 26, 18, '#2f2a3a');
    px(g, mx + 2, 106, 22, 14, '#26233a');
    px(g, mx + 4, 109, 10, 2, ag.color);
    px(g, mx + 4, 112, 14, 1, hexA(ag.color, 0.75));
    px(g, mx + 4, 114, 8, 1, hexA(ag.color, 0.6));
    px(g, mx + 4, 116, 12, 1, hexA(ag.color, 0.5));
    px(g, mx + 18, 111, 4, 6, hexA(ag.color, 0.35));
  }

  function drawCornerDecor(g) {
    // 오른쪽 화분
    px(g, 458, 258, 14, 16, '#a86f3b');
    px(g, 456, 272, 18, 2, '#7a4f28');
    px(g, 462, 244, 6, 14, '#4a9c6d');
    px(g, 454, 250, 8, 6, '#5fb880');
    px(g, 468, 248, 8, 10, '#5fb880');
    px(g, 460, 236, 10, 10, '#6cc98f');
    px(g, 456, 230, 8, 8, '#7ad39a');
    // 고양이 침대
    rr(g, 396, 272, 60, 20, 8, '#d9b27f', '#8a5a32', 2);
    rr(g, 400, 276, 52, 13, 6, '#f0dcc0', null, 0);
  }

  function buildBackground(tod) {
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    var T = TOD[tod];

    // 벽
    px(g, 0, 0, W, 106, '#f4e3c6');
    for (var x = 12; x < W; x += 24) px(g, x, 0, 1, 100, 'rgba(205,170,120,0.20)');
    px(g, 0, 78, W, 22, '#ecd8b6');
    px(g, 0, 78, W, 2, '#d9bd97');

    // 창문
    drawWindow(g, 26, 26, 142, 64, tod);
    drawWindow(g, 316, 26, 134, 64, tod);

    // 간판 · 시계 · 화이트보드
    drawSign(g);
    drawClock(g, 240, 50, 8);
    drawWhiteboard(g);

    // 바닥
    px(g, 0, 106, W, H - 106, '#c98f5a');
    px(g, 0, 100, W, 6, '#8a5a32');
    px(g, 0, 100, W, 2, '#b9855a');
    var r = 0;
    for (var y = 106; y < H; y += 14, r++) {
      px(g, 0, y, W, 1, '#b57c49');
      var off = (r % 2) * 32;
      for (var xx = off; xx < W; xx += 64) px(g, xx, y, 1, 14, '#b57c49');
    }
    px(g, 0, 106, W, 3, 'rgba(60,35,15,0.10)');

    // 러그
    rr(g, 8, 202, 174, 94, 10, '#efd9b6', '#c9a877', 2);
    g.save();
    g.beginPath();
    g.ellipse(240, 250, 54, 36, 0, 0, Math.PI * 2);
    g.fillStyle = '#e9d3ae';
    g.fill();
    g.strokeStyle = '#c9a877';
    g.lineWidth = 2;
    g.stroke();
    g.beginPath();
    g.ellipse(240, 250, 44, 28, 0, 0, Math.PI * 2);
    g.strokeStyle = '#d8bd93';
    g.lineWidth = 1;
    g.stroke();
    g.restore();

    // 라운지 · 회의 테이블 · 책상
    drawLounge(g);
    drawMeetingTable(g);
    for (var i = 0; i < agents.length; i++) drawDesk(g, agents[i]);
    drawCornerDecor(g);

    // 시간대 틴트
    if (T.tint) {
      g.globalCompositeOperation = 'multiply';
      g.fillStyle = T.tint;
      g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over';
    }
    return c;
  }

  // =========================================================
  //  캐릭터 · 움직이는 요소
  // =========================================================
  var PANTS = '#4a3d5c', SHOES = '#2f2438', SKIN = '#f6cfa8', EYE = '#3a2a1f';

  function drawCharAt(g, ag, px0, py0, now, isStatic) {
    var x = Math.round(px0), y = Math.round(py0);
    var st = ag.state;
    var t = isStatic ? 0 : now;
    var walking = !isStatic && ag.walking;
    var stepPhase = Math.floor(t / 110 + ag.phase) % 2;
    var bob = walking ? -Math.abs(Math.sin(t / 70 + ag.phase)) * 1.4 : 0;
    var by = Math.round(y + bob);

    // 그림자
    g.fillStyle = 'rgba(60,35,15,0.22)';
    g.beginPath();
    g.ellipse(x, y + 1, 9, 3, 0, 0, Math.PI * 2);
    g.fill();

    // 다리 · 발
    px(g, x - 5, by - 6, 4, 5, PANTS);
    px(g, x + 1, by - 6, 4, 5, PANTS);
    px(g, x - 5, by - 1 - (walking && stepPhase ? 1 : 0), 4, 2, SHOES);
    px(g, x + 1, by - 1 - (walking && !stepPhase ? 1 : 0), 4, 2, SHOES);

    // 몸통
    var typing = st === 'working' && !walking && !ag.breaking && !isStatic;
    var armB = typing ? (Math.sin(t / 90 + ag.phase) > 0 ? 1 : 0) : 0;
    px(g, x - 6, by - 17, 12, 11, ag.color);
    px(g, x - 6, by - 17, 12, 2, ag.colorD);
    px(g, x - 2, by - 14, 4, 4, ag.colorL);
    // 팔
    px(g, x - 9, by - 16 + armB, 3, 7, ag.colorD);
    px(g, x + 6, by - 16 + armB, 3, 7, ag.colorD);
    px(g, x - 9, by - 9 + armB, 3, 2, SKIN);
    px(g, x + 6, by - 9 + armB, 3, 2, SKIN);

    // 머리
    px(g, x - 6, by - 28, 12, 11, SKIN);

    // 머리카락
    var hair = ag.hair;
    px(g, x - 6, by - 28, 12, 3, hair);
    if (ag.id === 'phoebe') {
      px(g, x - 7, by - 26, 2, 7, hair);
      px(g, x + 5, by - 26, 2, 7, hair);
      px(g, x + 4, by - 28, 2, 2, '#fff3c4');
    } else if (ag.id === 'muse') {
      px(g, x + 6, by - 26, 3, 8, hair);
      px(g, x + 7, by - 18, 2, 3, hair);
      px(g, x + 6, by - 27, 2, 2, '#f2e2c6');
      px(g, x - 7, by - 26, 2, 5, hair);
    } else if (ag.id === 'dot') {
      px(g, x - 2, by - 32, 5, 4, hair);
      px(g, x - 7, by - 26, 1, 4, hair);
      px(g, x + 6, by - 26, 1, 4, hair);
    } else if (ag.id === 'claude') {
      px(g, x - 7, by - 26, 2, 4, hair);
      px(g, x + 5, by - 26, 2, 4, hair);
    }

    // 볼 · 눈 · 입
    px(g, x - 6, by - 20, 1, 1, '#f2a2a2');
    px(g, x + 5, by - 20, 1, 1, '#f2a2a2');
    var blink = !isStatic && ((t + ag.phase * 930) % 4300) < 140;
    if (blink) {
      px(g, x - 4, by - 22, 2, 1, EYE);
      px(g, x + 2, by - 22, 2, 1, EYE);
    } else {
      px(g, x - 4, by - 23, 2, 2, EYE);
      px(g, x + 2, by - 23, 2, 2, EYE);
    }
    if (st === 'done') {
      px(g, x - 2, by - 20, 1, 1, EYE);
      px(g, x + 2, by - 20, 1, 1, EYE);
      px(g, x - 1, by - 19, 2, 1, EYE);
    } else {
      px(g, x - 1, by - 19, 2, 1, '#b57764');
    }

    // 클로드 안경
    if (ag.id === 'claude') {
      px(g, x - 5, by - 24, 4, 1, '#3d2a17');
      px(g, x - 5, by - 22, 1, 2, '#3d2a17');
      px(g, x - 2, by - 22, 1, 2, '#3d2a17');
      px(g, x + 1, by - 24, 4, 1, '#3d2a17');
      px(g, x + 1, by - 22, 1, 2, '#3d2a17');
      px(g, x + 4, by - 22, 1, 2, '#3d2a17');
      px(g, x - 1, by - 23, 2, 1, '#3d2a17');
    }

    // 상태 소품
    if (!isStatic) {
      if (st === 'thinking') {
        for (var k = 0; k < 3; k++) {
          var a = 0.35 + 0.65 * ((Math.sin(t / 280 - k * 0.9 + ag.phase) + 1) / 2);
          px(g, x + 9 + k * 3, by - 30 - k * 2, 2, 2, hexA(ag.colorD, a));
        }
      }
      if (st === 'done') {
        var p = (Math.sin(t / 260 + ag.phase) + 1) / 2;
        var s = p > 0.5 ? 2 : 1;
        px(g, x - 12, by - 30, s, s, '#ffd166');
        px(g, x + 11, by - 26, s, s, '#ffd166');
        px(g, x + 1, by - 35, s, s, '#fff3c4');
        px(g, x - 9, by - 22, 1, 1, '#ffd166');
      }
      if (st === 'idle' || ag.breaking) {
        px(g, x + 7, by - 12, 4, 4, '#fff8ea');
        px(g, x + 11, by - 11, 2, 2, '#fff8ea');
        px(g, x + 8, by - 10, 2, 2, '#c98f5a');
      }
      if (st === 'meeting') {
        px(g, x + 7, by - 13, 5, 6, '#fffdf7');
        px(g, x + 8, by - 11, 3, 1, '#9F7AEA');
        px(g, x + 8, by - 9, 3, 1, '#9F7AEA');
      }
    }
  }

  function drawCat(g, now) {
    var br = Math.sin(now / 700) > 0.6 ? 1 : 0;
    var tail = Math.round(Math.sin(now / 420) * 1.5);
    px(g, 414, 278 - br, 22, 9 + br, '#f3e2c8');
    px(g, 418, 276 - br, 4, 3, '#e2c9a6');
    px(g, 426, 276 - br, 4, 3, '#e2c9a6');
    px(g, 409, 276, 10, 8, '#f3e2c8');
    px(g, 410, 273, 3, 4, '#f3e2c8');
    px(g, 415, 273, 3, 4, '#f3e2c8');
    px(g, 416, 279, 1, 1, '#5b3a1e');
    px(g, 412, 279, 1, 1, '#5b3a1e');
    px(g, 413, 281, 2, 1, '#e79aa5');
    px(g, 436, 280 + tail, 7, 2, '#f3e2c8');
  }

  function drawLights(g, now) {
    if (curTod === 'day') return;
    var k = curTod === 'night' ? 1 : 0.5;
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < agents.length; i++) {
      var ag = agents[i];
      var mx = ag.deskX + 67, my = 113;
      var gr = g.createRadialGradient(mx, my, 2, mx, my, 30);
      gr.addColorStop(0, hexA(ag.color, 0.42 * k));
      gr.addColorStop(1, hexA(ag.color, 0));
      g.fillStyle = gr;
      g.fillRect(mx - 32, my - 32, 64, 64);

      var lx = ag.deskX + 6, ly = 109;
      gr = g.createRadialGradient(lx, ly, 1, lx, ly, 26);
      gr.addColorStop(0, 'rgba(255,214,120,' + (0.5 * k) + ')');
      gr.addColorStop(1, 'rgba(255,214,120,0)');
      g.fillStyle = gr;
      g.fillRect(lx - 28, ly - 28, 56, 56);
    }
    g.restore();
  }

  function drawSteam(g, now) {
    for (var i = 0; i < 3; i++) {
      var p = ((now / 1300) + i * 0.33) % 1;
      var a = p < 0.15 ? p / 0.15 : (1 - p) * 1.1;
      if (a <= 0) continue;
      g.fillStyle = 'rgba(255,255,255,' + (0.5 * Math.max(0, Math.min(1, a))) + ')';
      g.fillRect(Math.round(44 + Math.sin(p * 6 + i) * 2), Math.round(190 - p * 16), 2, 2);
    }
  }

  function drawMeetingFx(g, now) {
    if (!meeting.active) return;
    var pulse = 0.5 + 0.5 * Math.sin(now / 240);
    g.strokeStyle = 'rgba(224,86,122,' + (0.55 + 0.45 * pulse) + ')';
    g.lineWidth = 2;
    g.strokeRect(195, 63, 90, 36);
    px(g, 236, 58, 8, 4, '#e0567a');
  }

  // =========================================================
  //  상태 · 이동 · 로그
  // =========================================================
  function homeOf(ag, state) {
    if (state === 'meeting') return ag.meet;
    if (state === 'idle') return ag.lounge;
    return ag.seat;
  }

  function moveTo(ag, x, y) {
    ag.target.x = x;
    ag.target.y = y;
    ag.walking = Math.abs(ag.pos.x - x) > 0.5 || Math.abs(ag.pos.y - y) > 0.5;
  }

  function stepAgent(ag, dt) {
    if (!ag.walking) return;
    var dx = ag.target.x - ag.pos.x;
    var dy = ag.target.y - ag.pos.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    var step = SPEED * dt;
    if (d <= step) {
      ag.pos.x = ag.target.x;
      ag.pos.y = ag.target.y;
      ag.walking = false;
    } else {
      ag.pos.x += dx / d * step;
      ag.pos.y += dy / d * step;
    }
  }

  function fmtTime(ts) {
    var d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function addLog(ag, text) {
    logs.unshift({ t: Date.now(), agent: ag || null, text: text });
    if (logs.length > 48) logs.pop();
    renderLogs();
  }

  function renderLogs() {
    els.logList.textContent = '';
    els.logCount.textContent = String(logs.length);
    logs.forEach(function (en) {
      var li = document.createElement('li');
      li.className = 'log-item' + (en.agent ? '' : ' system');
      if (en.agent) {
        li.style.setProperty('--ac', en.agent.color);
        li.style.setProperty('--ac-d', en.agent.colorD);
      }
      var time = document.createElement('span');
      time.className = 'log-time';
      time.textContent = fmtTime(en.t);
      var dot = document.createElement('span');
      dot.className = 'log-dot';
      var txt = document.createElement('span');
      txt.className = 'log-text';
      if (en.agent) {
        var b = document.createElement('b');
        b.textContent = en.agent.name;
        txt.append(b, document.createTextNode(' ' + en.text));
      } else {
        txt.textContent = en.text;
      }
      li.append(time, dot, txt);
      els.logList.appendChild(li);
    });
  }

  // ---------- 토스트 ----------
  var toastTimer = null;
  function toast(msg, ms) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.add('hidden'); }, ms || 2300);
  }

  // ---------- ↗ 앱 열기 (에이전트별 실제 AI 어플 링크) ----------
  function sanitizeAppUrl(raw) {
    var u = String(raw == null ? '' : raw).trim();
    if (!u) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
    try {
      var p = new URL(u);
      if (p.protocol !== 'http:' && p.protocol !== 'https:') return null;
      return p.href;
    } catch (e) {
      return null;
    }
  }

  function loadAppLinks() {
    var out = Object.assign({}, DEFAULT_APP_LINKS);
    try {
      var raw = localStorage.getItem(APP_LINK_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && typeof saved === 'object') {
          Object.keys(DEFAULT_APP_LINKS).forEach(function (k) {
            if (typeof saved[k] === 'string') {
              var clean = sanitizeAppUrl(saved[k]);
              if (clean !== null) out[k] = clean;
            }
          });
        }
      }
    } catch (e) {}
    return out;
  }

  function effectiveAppUrl(id) {
    return (appLinks && appLinks[id]) ? appLinks[id] : '';
  }

  function configureAppLink(el, ag) {
    if (!el || !ag) return;
    var url = effectiveAppUrl(ag.id);
    if (url) {
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.removeAttribute('role');
      el.removeAttribute('tabindex');
      el.classList.remove('no-url');
      el.setAttribute('aria-label', ag.name + ' 앱 열기 (' + url + ')');
      el.title = ag.name + ' 앱 열기 — ' + url;
    } else {
      el.removeAttribute('href');
      el.removeAttribute('target');
      el.removeAttribute('rel');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.classList.add('no-url');
      el.setAttribute('aria-label', ag.name + ' — ' + (ag.id === 'phoebe' ? PHOEBE_APP_TOAST : ag.name + ' 앱 링크가 설정되지 않았어요'));
      el.title = ag.id === 'phoebe' ? PHOEBE_APP_TOAST : ag.name + ' 앱 링크가 비어 있어요';
    }
  }

  function appLinkEmptyMessage(ag) {
    return ag.id === 'phoebe'
      ? PHOEBE_APP_TOAST
      : ag.name + ' 앱 링크가 비어 있어요 — ⚙️ Firebase 설정 → 🔗 앱 링크 설정에서 넣어 주세요.';
  }

  function handleAppLinkClick(e, ag) {
    e.stopPropagation();
    if (!ag) return;
    if (!effectiveAppUrl(ag.id)) {
      e.preventDefault();
      toast(appLinkEmptyMessage(ag));
    }
  }

  function handleAppLinkKeydown(e, ag) {
    e.stopPropagation();
    if ((e.key === 'Enter' || e.key === ' ') && !effectiveAppUrl(ag.id)) {
      e.preventDefault();
      toast(appLinkEmptyMessage(ag));
    }
  }

  function refreshAppLinks() {
    agents.forEach(function (ag) { configureAppLink(ag.appLinkEl, ag); });
    configureAppLink(els.editAppLink, agentById(selectedId));
  }

  function fillAppLinkInputs() {
    var map = { phoebe: els.appLinkPhoebe, muse: els.appLinkMuse, dot: els.appLinkDot, claude: els.appLinkClaude };
    Object.keys(map).forEach(function (k) {
      if (map[k]) map[k].value = appLinks[k] || '';
    });
  }

  function setAppLinkStatus(text, cls) {
    if (!els.appLinkStatus) return;
    els.appLinkStatus.textContent = text || '';
    els.appLinkStatus.className = 'fb-status ' + (cls || '');
  }

  function saveAppLinkSettings() {
    var map = { phoebe: els.appLinkPhoebe, muse: els.appLinkMuse, dot: els.appLinkDot, claude: els.appLinkClaude };
    var names = { phoebe: '피비', muse: '뮤즈', dot: '닷', claude: '클로드' };
    var next = {};
    var bad = [];
    Object.keys(map).forEach(function (k) {
      var clean = sanitizeAppUrl(map[k] ? map[k].value : '');
      if (clean === null) { bad.push(names[k]); return; }
      next[k] = clean;
    });
    if (bad.length) {
      setAppLinkStatus(bad.join('·') + ' 주소가 올바른 URL이 아니에요. 예: https://chatgpt.com/', 'err');
      return;
    }
    appLinks = Object.assign({}, DEFAULT_APP_LINKS, next);
    try { localStorage.setItem(APP_LINK_KEY, JSON.stringify(appLinks)); } catch (e) {}
    fillAppLinkInputs();
    refreshAppLinks();
    setAppLinkStatus('저장했어요 — 카드와 빠른 편집의 ↗ 앱 열기 버튼에 바로 반영됐어요.', 'ok');
    toast('🔗 앱 링크를 저장했어요');
  }

  function resetAppLinkSettings() {
    appLinks = Object.assign({}, DEFAULT_APP_LINKS);
    try { localStorage.removeItem(APP_LINK_KEY); } catch (e) {}
    fillAppLinkInputs();
    refreshAppLinks();
    setAppLinkStatus('기본값으로 되돌렸어요. (뮤즈 → muse.ai, 닷 → 닷 전용 링크, 클로드 → claude.ai/duet, 피비 → 피클 앱 안내)', 'ok');
    toast('↺ 앱 링크를 기본값으로 되돌렸어요');
  }

  // ---------- 카드 · 말풍선 ----------
  function drawAvatar(cv, ag) {
    cv.width = 36;
    cv.height = 36;
    var g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, 36, 36);
    g.save();
    g.scale(1.25, 1.25);
    drawCharAt(g, ag, 14.4, 28, 0, true);
    g.restore();
  }

  function buildCard(ag) {
    var card = document.createElement('div');
    card.className = 'agent-card';
    card.dataset.agent = ag.id;
    card.style.setProperty('--ac', ag.color);
    card.style.setProperty('--ac-l', ag.colorL);
    card.style.setProperty('--ac-d', ag.colorD);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', ag.name + ' 카드 선택');

    var top = document.createElement('div');
    top.className = 'agent-top';

    var avatar = document.createElement('div');
    avatar.className = 'avatar';
    var cv = document.createElement('canvas');
    avatar.appendChild(cv);

    var names = document.createElement('div');
    names.className = 'agent-names';
    var nameRow = document.createElement('div');
    nameRow.className = 'agent-name-row';
    var nm = document.createElement('span');
    nm.className = 'agent-name';
    nm.textContent = ag.name;
    var en = document.createElement('span');
    en.className = 'agent-en';
    en.textContent = ag.en;
    nameRow.append(nm, en);
    var role = document.createElement('span');
    role.className = 'role-tag';
    role.textContent = ag.role;
    names.append(nameRow, role);

    var badge = document.createElement('span');
    badge.className = 'badge ' + ag.state;

    top.append(avatar, names, badge);

    var task = document.createElement('div');
    task.className = 'agent-task';
    task.textContent = ag.task;

    var duty = document.createElement('div');
    duty.className = 'agent-duty';
    duty.textContent = ag.duty;

    var actions = document.createElement('div');
    actions.className = 'agent-actions';
    var appLink = document.createElement('a');
    appLink.className = 'agent-app-link';
    appLink.textContent = '↗ 앱 열기';
    configureAppLink(appLink, ag);
    appLink.addEventListener('click', function (e) { handleAppLinkClick(e, ag); });
    appLink.addEventListener('keydown', function (e) { handleAppLinkKeydown(e, ag); });
    actions.appendChild(appLink);

    card.append(top, task, duty, actions);
    card.addEventListener('click', function () { selectAgent(ag.id); });
    card.addEventListener('keydown', function (e) {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAgent(ag.id); }
    });

    els.cards.appendChild(card);
    ag.card = card;
    ag.cardBadge = badge;
    ag.cardTask = task;
    ag.appLinkEl = appLink;
    drawAvatar(cv, ag);
  }

  function buildOverlay(ag) {
    var bubble = document.createElement('button');
    bubble.type = 'button';
    bubble.className = 'bubble';
    bubble.dataset.agent = ag.id;
    bubble.style.setProperty('--ac', ag.color);
    bubble.style.setProperty('--ac-l', ag.colorL);
    bubble.addEventListener('click', function (e) {
      e.stopPropagation();
      selectAgent(ag.id);
    });

    var plate = document.createElement('button');
    plate.type = 'button';
    plate.className = 'nameplate';
    plate.dataset.agent = ag.id;
    plate.style.setProperty('--ac', ag.color);
    var dot = document.createElement('i');
    plate.append(dot, document.createTextNode(ag.name));
    plate.addEventListener('click', function (e) {
      e.stopPropagation();
      selectAgent(ag.id);
    });

    els.overlay.append(bubble, plate);
    ag.bubbleEl = bubble;
    ag.plateEl = plate;
  }

  function updateBubble(ag, pop) {
    var meta = STATE_META[ag.state] || STATE_META.working;
    var chatTmp = ag._chatTmp || null;
    var text = (chatTmp || ag.bubble || ag.task || '').trim() || '할 일을 적어 보세요';
    var b = ag.bubbleEl;
    b.dataset.state = ag.state;
    b.classList.remove('hidden');
    b.textContent = '';
    var ico = document.createElement('span');
    ico.className = 'b-ico';
    ico.textContent = chatTmp ? '💬' : meta.icon;
    if (chatTmp) b.dataset.chat = '1'; else delete b.dataset.chat;
    b.append(ico, document.createTextNode(text));
    b.setAttribute('aria-label', ag.name + ' · ' + meta.label + ' — ' + text);
    if (pop) {
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    }
  }

  function updateCard(ag) {
    var meta = STATE_META[ag.state] || STATE_META.working;
    ag.cardBadge.className = 'badge ' + ag.state;
    ag.cardBadge.textContent = meta.icon + ' ' + meta.label;
    ag.cardTask.textContent = (ag.task || '').trim() || '할 일을 적어 보세요';
    var sel = selectedId === ag.id;
    ag.card.classList.toggle('selected', sel);
    ag.bubbleEl.classList.toggle('selected', sel);
    ag.plateEl.classList.toggle('selected', sel);
  }

  function refreshAgent(ag, opts) {
    opts = opts || {};
    updateCard(ag);
    updateBubble(ag, !!opts.pop);
    if (selectedId === ag.id && !opts.skipEditor) syncEditor(ag);
  }

  // ---------- 편집 패널 ----------
  function renderChips(ag) {
    els.taskChips.textContent = '';
    ag.chips.forEach(function (chip) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = chip;
      b.addEventListener('click', function () {
        setTask(ag, chip, { syncInput: true, pop: true, log: true });
        if (ag.state === 'idle' || ag.state === 'done') applyState(ag, 'working', { pop: true });
      });
      els.taskChips.appendChild(b);
    });
  }

  function syncEditor(ag) {
    if (!ag) return;
    els.editor.style.setProperty('--ac', ag.color);
    els.editor.style.setProperty('--ac-l', ag.colorL);
    els.editor.style.setProperty('--ac-d', ag.colorD);
    els.editWho.textContent = ag.name;
    els.editWho.style.setProperty('--ac', ag.color);
    els.editWho.style.setProperty('--ac-l', ag.colorL);
    els.editWho.style.setProperty('--ac-d', ag.colorD);
    configureAppLink(els.editAppLink, ag);
    els.stateBtns.forEach(function (b) {
      b.classList.toggle('active', b.dataset.state === ag.state);
    });
    if (document.activeElement !== els.taskInput || els.taskInput.value !== ag.task) {
      els.taskInput.value = ag.task;
    }
    renderChips(ag);
  }

  function selectAgent(id) {
    var ag = agentById(id);
    if (!ag) return;
    selectedId = id;
    agents.forEach(function (a) {
      var sel = a.id === id;
      a.card.classList.toggle('selected', sel);
      a.bubbleEl.classList.toggle('selected', sel);
      a.plateEl.classList.toggle('selected', sel);
    });
    syncEditor(ag);
  }

  function setTask(ag, text, opts) {
    opts = opts || {};
    var val = String(text == null ? '' : text).slice(0, 60);
    if (ag.task === val) {
      if (opts.syncInput) els.taskInput.value = val;
      return;
    }
    ag.task = val;
    ag.bubble = val;
    updateCard(ag);
    updateBubble(ag, !!opts.pop);
    if (opts.syncInput) els.taskInput.value = val;
    if (opts.log) addLog(ag, val ? '할 일 → ' + val : '할 일을 비웠어요');
    if (!opts.noPush) pushAgent(ag);
  }

  function applyState(ag, state, opts) {
    opts = opts || {};
    if (!ag || !STATE_META[state]) return;

    // 회의 중에 개별 상태를 바꾸면 회의는 조용히 종료
    if (meeting.active && state !== 'meeting') {
      clearTimeout(meeting.timer);
      meeting.timer = null;
      meeting.active = false;
      meeting.saved = null;
      els.btnMeeting.textContent = '📢 전체 회의 소집';
      els.btnMeeting.classList.remove('active-on');
      agents.forEach(function (a) {
        if (a.state === 'meeting') {
          a.state = a.init.state;
          a.task = a.init.task;
          a.bubble = a.task;
          moveTo(a, a.seat.x, a.seat.y);
          refreshAgent(a);
        }
      });
      addLog(null, '회의를 마치고 개별 업무로 돌아갔어요');
    }

    var prev = ag.state;
    ag.state = state;
    ag.breaking = false;
    var h = homeOf(ag, state);
    moveTo(ag, h.x, h.y);
    refreshAgent(ag, { pop: true });
    if (!opts.silent && prev !== state) addLog(ag, '상태 → ' + STATE_META[state].label);
    if (!opts.noPush) pushAgent(ag);
  }

  // ---------- 회의 ----------
  function startMeeting() {
    if (meeting.active) return;
    meeting.active = true;
    meeting.saved = agents.map(function (a) {
      return { id: a.id, state: a.state, task: a.task };
    });
    agents.forEach(function (ag) {
      ag.breaking = false;
      ag.state = 'meeting';
      ag.task = '전체 회의 중 · 오늘 업무 공유';
      ag.bubble = '회의 중!';
      moveTo(ag, ag.meet.x, ag.meet.y);
      refreshAgent(ag, { pop: true });
    });
    if (selectedId) syncEditor(agentById(selectedId));
    els.btnMeeting.textContent = '🏁 회의 종료';
    els.btnMeeting.classList.add('active-on');
    if (demoOn) stopDemo(true);
    addLog(null, '📢 전체 회의를 소집했어요 — 4인 모두 회의 테이블로 모여요');
    toast('전체 회의 소집! 14초 뒤 자동으로 끝나요 📢');
    meeting.timer = setTimeout(function () { endMeeting(true); }, 14000);
    if (fb.mode === 'live') agents.forEach(pushAgentNow);
  }

  function endMeeting(auto) {
    if (!meeting.active) return;
    clearTimeout(meeting.timer);
    meeting.timer = null;
    meeting.active = false;
    if (meeting.saved) {
      meeting.saved.forEach(function (s) {
        var ag = agentById(s.id);
        if (!ag) return;
        ag.state = s.state;
        ag.task = s.task;
        ag.bubble = s.task;
        var h = homeOf(ag, ag.state);
        moveTo(ag, h.x, h.y);
        refreshAgent(ag, { pop: true });
      });
    } else {
      agents.forEach(function (ag) {
        if (ag.state === 'meeting') ag.state = 'working';
        refreshAgent(ag);
      });
    }
    meeting.saved = null;
    els.btnMeeting.textContent = '📢 전체 회의 소집';
    els.btnMeeting.classList.remove('active-on');
    if (selectedId) syncEditor(agentById(selectedId));
    addLog(null, auto ? '회의가 끝났어요 — 각자 자리로 복귀 🏁' : '회의를 마쳤어요 🏁');
    toast(auto ? '회의 종료! 각자 자리로 돌아갔어요' : '회의를 마쳤어요');
    if (fb.mode === 'live') agents.forEach(pushAgentNow);
  }

  // ---------- 데모 자동 진행 ----------
  function stopDemo(silent) {
    if (!demoOn) return;
    demoOn = false;
    els.btnDemo.classList.remove('active-on');
    els.btnDemo.textContent = '▶ 데모 자동 진행';
    els.demoNote.textContent = fb.mode === 'live'
      ? 'LIVE 모드예요 — Firebase의 agents 데이터를 실시간으로 따라가요.'
      : '데모 자동 진행을 켜면 에이전트들이 알아서 일하고 쉬어요.';
    if (!silent) addLog(null, '데모 자동 진행을 멈췄어요 ⏸');
  }

  function toggleDemo() {
    if (fb.mode === 'live') {
      toast('LIVE 모드에서는 자동 데모가 꺼져 있어요 — Firebase 데이터를 따라가요.');
      return;
    }
    if (demoOn) {
      stopDemo(false);
      return;
    }
    demoOn = true;
    demoNext = performance.now() + 500;
    els.btnDemo.classList.add('active-on');
    els.btnDemo.textContent = '⏸ 데모 일시정지';
    els.demoNote.textContent = '데모 자동 진행 중 — 3초마다 누군가의 상태·할 일이 바뀌어요.';
    addLog(null, '데모 자동 진행을 시작했어요 ▶');
    toast('데모 자동 진행 시작 ▶');
  }

  function stepDemo() {
    var ag = agents[Math.floor(Math.random() * agents.length)];
    if (ag.state === 'meeting') return;
    ag.demoIdx = (ag.demoIdx + 1) % ag.demo.length;
    var st = ag.demo[ag.demoIdx];
    ag.state = st.state;
    ag.task = st.task;
    ag.bubble = st.task;
    ag.breaking = false;
    var h = homeOf(ag, st.state);
    moveTo(ag, h.x, h.y);
    refreshAgent(ag, { pop: true });
    addLog(ag, '데모 · ' + STATE_META[st.state].label + ' — ' + st.task);
  }

  // ---------- 초기화 ----------
  function resetAll() {
    if (fb.mode === 'live') {
      toast('LIVE 모드에서는 초기화 대신 Firebase 데이터를 따라가요.');
      return;
    }
    if (meeting.active) {
      clearTimeout(meeting.timer);
      meeting.timer = null;
      meeting.active = false;
      meeting.saved = null;
      els.btnMeeting.textContent = '📢 전체 회의 소집';
      els.btnMeeting.classList.remove('active-on');
    }
    stopDemo(true);
    agents.forEach(function (ag) {
      ag.state = ag.init.state;
      ag.task = ag.init.task;
      ag.bubble = ag.init.task;
      ag.breaking = false;
      ag.demoIdx = 0;
      ag.walking = false;
      ag.pos.x = ag.seat.x;
      ag.pos.y = ag.seat.y;
      ag.target.x = ag.seat.x;
      ag.target.y = ag.seat.y;
      refreshAgent(ag, { pop: true });
    });
    if (selectedId) syncEditor(agentById(selectedId));
    addLog(null, '오피스를 초기 상태로 되돌렸어요 ↺');
    toast('초기 상태로 되돌렸어요');
  }

  // ---------- 시간대 ----------
  function setTod(tod) {
    if (!TOD[tod]) return;
    curTod = tod;
    els.todBtns.forEach(function (b) {
      b.classList.toggle('active', b.dataset.tod === tod);
    });
    bgCache = buildBackground(tod);
    addLog(null, '시간대 → ' + TOD[tod].label);
  }

  // =========================================================
  //  Firebase Realtime Database
  // =========================================================
  function normalizeState(s) {
    if (typeof s !== 'string') return null;
    var k = s.trim().toLowerCase();
    if (STATE_META[k]) return k;
    return STATE_ALIASES[s.trim()] || null;
  }

  function setMode(mode) {
    fb.mode = mode;
    var b = els.modeBadge;
    b.classList.remove('demo', 'live', 'connecting');
    if (mode === 'live') {
      b.classList.add('live');
      b.textContent = '🔥 LIVE MODE';
      b.title = 'Firebase Realtime Database와 실시간 연결 중이에요';
      if (demoOn) stopDemo(true);
      els.demoNote.textContent = 'LIVE 모드예요 — Firebase의 agents 데이터를 실시간으로 따라가요.';
      updateChatNote();
    } else if (mode === 'connecting') {
      updateChatNote();
      b.classList.add('connecting');
      b.textContent = 'CONNECTING…';
      b.title = 'Firebase에 연결하는 중이에요';
    } else {
      b.classList.add('demo');
      b.textContent = 'DEMO MODE';
      b.title = '지금은 브라우저 안에서만 도는 데모 모드예요';
      if (!demoOn) els.demoNote.textContent = '데모 자동 진행을 켜면 에이전트들이 알아서 일하고 쉬어요.';
      updateChatNote();
    }
  }

  function setFbStatus(text, cls) {
    els.fbStatus.textContent = text || '';
    els.fbStatus.className = 'fb-status ' + (cls || '');
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('SDK 스크립트를 불러오지 못했어요: ' + src)); };
      document.head.appendChild(s);
    });
  }

  function ensureSdk() {
    if (window.firebase && window.firebase.database) return Promise.resolve();
    return loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js')
      .then(function () { return loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'); })
      .then(function () {
        if (!window.firebase || !window.firebase.database) {
          throw new Error('Firebase SDK를 불러오지 못했어요.');
        }
      });
  }

  function parseConfig(text) {
    if (!text || !text.trim()) throw new Error('firebaseConfig를 먼저 붙여넣어 주세요.');
    var t = text.trim();
    t = t.replace(/^\s*(const|let|var)\s+\w+\s*=\s*/, '');
    t = t.replace(/;\s*$/, '');
    try {
      var o = JSON.parse(t);
      if (o && typeof o === 'object') return o;
    } catch (e) { /* JSON이 아니면 JS 객체 리터럴로 시도 */ }
    try {
      /* eslint-disable no-new-func */
      var obj = (new Function('"use strict"; return (' + t + ');'))();
      if (obj && typeof obj === 'object') return obj;
    } catch (e2) { /* 아래에서 안내 */ }
    throw new Error('firebaseConfig 형식을 읽지 못했어요. Firebase 콘솔의 설정 코드를 그대로 붙여넣어 주세요.');
  }

  function detachFirebase() {
    try { if (fb.valueRef) fb.valueRef.off(); } catch (e) {}
    try { if (fb.infoRef) fb.infoRef.off(); } catch (e) {}
    try { if (fb.chatRef) fb.chatRef.off(); } catch (e) {}
    fb.valueRef = null;
    fb.infoRef = null;
    fb.chatRef = null;
    fb.ref = null;
    fb.db = null;
    if (fb.app) {
      try {
        var p = fb.app.delete();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) {}
    }
    fb.app = null;
  }

  var connectSeq = 0;

  function failConnect(msg, quiet) {
    if (fb._timer) { clearTimeout(fb._timer); fb._timer = null; }
    detachFirebase();
    try { localStorage.removeItem(FB_KEY); } catch (e) {}
    setMode('demo');
    setFbStatus(msg, 'err');
    if (!quiet && els.fbModal.classList.contains('hidden')) {
      toast('Firebase 연결에 실패했어요 — ⚙️ 설정에서 안내를 확인해 주세요.');
    }
  }

  function connectFirebase(cfg, opts) {
    opts = opts || {};
    if (!cfg || typeof cfg !== 'object') {
      setFbStatus('firebaseConfig 객체가 아니에요.', 'err');
      return Promise.resolve(false);
    }
    if (!cfg.databaseURL) {
      setFbStatus('firebaseConfig에 databaseURL이 없어요.\nFirebase 콘솔 → Realtime Database를 먼저 만들고 설정 코드를 다시 복사해 주세요.', 'err');
      return Promise.resolve(false);
    }
    var seq = ++connectSeq;
    fb._toasted = false;
    if (fb._timer) { clearTimeout(fb._timer); fb._timer = null; }
    setMode('connecting');
    setFbStatus('Firebase SDK를 불러오는 중…', 'info');

    return ensureSdk().then(function () {
      if (seq !== connectSeq) return false;
      detachFirebase();
      fb.app = window.firebase.initializeApp(cfg);
      fb.db = window.firebase.database(fb.app);
      fb.ref = fb.db.ref('agents');
      fb.infoRef = fb.db.ref('.info/connected');

      // 💬 공용 대화방 구독 — 최근 50건 (외부 에이전트의 REST POST도 바로 반영)
      fb.chatRef = fb.db.ref('messages').limitToLast(50);
      fb.chatRef.on('value', function (snap) {
        if (seq !== connectSeq) return;
        onChatValue(snap);
      }, function (err) {
        if (seq !== connectSeq) return;
        chatNoteError(err);
      });

      var markLive = function () {
        if (seq !== connectSeq) return;
        if (fb._timer) { clearTimeout(fb._timer); fb._timer = null; }
        if (!opts.builtin) {
          try { localStorage.setItem(FB_KEY, JSON.stringify(cfg)); } catch (e) {}
        }
        setMode('live');
        setFbStatus('LIVE 연결 완료 — agents 경로를 구독 중이에요.', 'ok');
        if (!opts.auto && !fb._toasted) {
          fb._toasted = true;
          toast('LIVE 모드로 연결했어요! 🔥');
          setTimeout(function () {
            if (fb.mode === 'live' && seq === connectSeq) closeFbModal();
          }, 1100);
        }
      };

      fb.infoRef.on('value', function (snap) {
        if (seq !== connectSeq) return;
        if (snap.val() === true) {
          markLive();
        } else if (fb.mode === 'live') {
          setMode('connecting');
          setFbStatus('연결이 잠깐 끊겨 다시 연결하는 중…', 'info');
        }
      });

      fb.valueRef = fb.ref;
      fb.valueRef.on('value', function (snap) {
        if (seq !== connectSeq) return;
        var val = snap.val();
        if (val && typeof val === 'object') {
          agents.forEach(function (ag) {
            var d = val[ag.id] || val[ag.name];
            if (d && typeof d === 'object') applyRemote(ag, d);
          });
        }
        markLive();
      }, function (err) {
        if (seq !== connectSeq) return;
        failConnect('구독 오류: ' + (err && err.message ? err.message : err) + '\nFirebase 콘솔에서 Realtime Database를 만들었는지, 규칙에서 읽기 권한이 있는지 확인해 주세요.', !!opts.builtin);
      });

      fb._timer = setTimeout(function () {
        if (seq !== connectSeq) return;
        if (fb.mode !== 'live') {
          failConnect('연결 시간이 초과됐어요 — databaseURL, 인터넷 연결, Realtime Database 규칙을 확인해 주세요.', !!opts.builtin);
        }
      }, 9000);
      return true;
    }).catch(function (err) {
      console.error(err);
      if (seq !== connectSeq) return false;
      failConnect('연결 실패: ' + (err && err.message ? err.message : err), !!opts.builtin);
      return false;
    });
  }

  function disconnectFirebase() {
    connectSeq++;
    if (fb._timer) { clearTimeout(fb._timer); fb._timer = null; }
    detachFirebase();
    try { localStorage.removeItem(FB_KEY); } catch (e) {}
    try { localStorage.setItem(FB_DISABLED_KEY, '1'); } catch (e) {}
    setMode('demo');
    setFbStatus('DEMO 모드로 돌아왔어요. 브라우저 안에서만 동작해요.', 'info');
    toast('DEMO 모드로 돌아왔어요');
    addLog(null, 'Firebase 연결을 해제하고 DEMO 모드로 돌아왔어요');
  }

  function applyRemote(ag, d) {
    var st = normalizeState(d.state) || ag.state;
    var txt = ag.task;
    if (typeof d.bubble === 'string' && d.bubble.trim()) txt = d.bubble.trim();
    else if (typeof d.task === 'string') txt = d.task.trim();
    if (st === ag.state && txt === ag.task) return;
    ag.state = st;
    ag.task = txt;
    ag.bubble = txt;
    ag.breaking = false;
    var h = homeOf(ag, st);
    moveTo(ag, h.x, h.y);
    refreshAgent(ag, { pop: true });
    addLog(ag, 'LIVE · ' + STATE_META[st].label + ' — ' + (txt || '...'));
  }

  function pushAgentNow(ag) {
    if (fb.mode !== 'live' || !fb.ref) return;
    try {
      fb.ref.child(ag.id).update({
        state: ag.state,
        task: ag.task,
        bubble: ag.bubble || ag.task,
        updatedAt: Date.now()
      });
    } catch (e) { console.warn(e); }
  }

  function pushAgent(ag) {
    if (fb.mode !== 'live' || !fb.ref) return;
    clearTimeout(ag._pushTimer);
    ag._pushTimer = setTimeout(function () { pushAgentNow(ag); }, 350);
  }

  function sampleJson() {
    var out = {};
    agents.forEach(function (ag) {
      out[ag.id] = { state: ag.state, task: ag.task, bubble: ag.bubble || ag.task, updatedAt: Date.now() };
    });
    return JSON.stringify({ agents: out }, null, 2);
  }

  function fallbackCopy(text, cb) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    } catch (e) {
      setFbStatus('클립보드 복사에 실패했어요. 아래 JSON을 직접 확인해 주세요.', 'err');
    }
  }

  function copySample() {
    var json = sampleJson();
    var done = function () {
      setFbStatus('현재 상태 JSON을 클립보드에 복사했어요.\nFirebase 콘솔 → Realtime Database → 데이터 → JSON 가져오기에서 그대로 붙여넣으면 agents/ 아래에 들어가요.', 'ok');
      toast('현재 상태 JSON을 복사했어요 📋');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(json).then(done, function () { fallbackCopy(json, done); });
    } else {
      fallbackCopy(json, done);
    }
  }

  // =========================================================
  //  💬 오피스 공용 대화방
  // =========================================================
  function normalizeSender(s) {
    if (typeof s !== 'string') return 'phoebe';
    var raw = s.trim();
    if (!raw) return 'phoebe';
    var k = raw.toLowerCase();
    if (CHAT_SENDERS[k]) return k;
    if (CHAT_ALIASES[raw]) return CHAT_ALIASES[raw];
    return raw.slice(0, 24);
  }

  function chatMetaFor(m) {
    var meta = CHAT_SENDERS[m.sender];
    if (meta) return meta;
    return { name: m.sender, badge: '👤 ' + m.sender, emoji: '👤', isOwner: false, agentId: null, color: '#a58a68', colorL: '#f6ecd9', colorD: '#5b4630' };
  }

  function parseChat(val) {
    var out = [];
    if (val && typeof val === 'object') {
      Object.keys(val).forEach(function (k) {
        var v = val[k];
        if (typeof v === 'string') v = { text: v };
        if (!v || typeof v !== 'object') return;
        var text = typeof v.text === 'string' ? v.text.trim() : '';
        if (!text) return;
        var ts = v.createdAt;
        if (typeof ts === 'string') { var p = Date.parse(ts); ts = isNaN(p) ? 0 : p; }
        if (typeof ts !== 'number' || !isFinite(ts)) ts = 0;
        out.push({ id: k, sender: normalizeSender(v.sender), text: text.slice(0, 500), createdAt: ts });
      });
    }
    out.sort(function (a, b) {
      return (a.createdAt - b.createdAt) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    });
    return out.slice(-50);
  }

  function renderChat(scrollToBottom) {
    var list = els.chatList;
    if (!list) return;
    var nearBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 28;
    list.textContent = '';
    if (!chatMessages.length) {
      var empty = document.createElement('li');
      empty.className = 'chat-empty';
      empty.textContent = '아직 대화가 없어요. 첫 메시지를 남겨 보세요 💬';
      list.appendChild(empty);
    } else {
      chatMessages.forEach(function (m) {
        var meta = chatMetaFor(m);
        var li = document.createElement('li');
        li.className = 'chat-msg' + (meta.isOwner ? ' jiye' : '');
        li.dataset.sender = m.sender;
        li.style.setProperty('--ac', meta.color);
        li.style.setProperty('--ac-l', meta.colorL);
        li.style.setProperty('--ac-d', meta.colorD);

        var row = document.createElement('div');
        row.className = 'chat-meta';
        var badge = document.createElement('span');
        badge.className = 'chat-badge';
        badge.textContent = meta.badge;
        var time = document.createElement('span');
        time.className = 'chat-time';
        time.textContent = m.createdAt ? fmtTime(m.createdAt) : '--:--';
        if (meta.isOwner) row.append(time, badge); else row.append(badge, time);

        var txt = document.createElement('p');
        txt.className = 'chat-text';
        txt.textContent = m.text;

        li.append(row, txt);
        list.appendChild(li);
      });
    }
    if (els.chatSub) {
      els.chatSub.textContent = (fb.mode === 'live' ? 'LIVE' : fb.mode === 'connecting' ? '연결 중' : 'DEMO') + ' · ' + chatMessages.length + '건';
    }
    updateChatJumpBadge();
    if (scrollToBottom || nearBottom) list.scrollTop = list.scrollHeight;
  }

  // ---------- 💬 대화방 바로가기 (헤더 버튼) ----------
  function updateChatJumpBadge() {
    if (!els.chatJumpCount) return;
    var n = chatMessages.length;
    els.chatJumpCount.textContent = n > 99 ? '99+' : String(n);
    if (n > 0) els.chatJumpCount.removeAttribute('hidden');
    else els.chatJumpCount.setAttribute('hidden', '');
  }

  function clearChatNew() {
    if (els.btnChatJump) els.btnChatJump.classList.remove('has-new');
  }

  function isChatVisible() {
    var sec = els.chatSection;
    if (!sec) return false;
    var r = sec.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    return visible > Math.min(r.height, vh) * 0.5;
  }

  function jumpToChat() {
    var sec = els.chatSection;
    if (!sec) return;
    clearChatNew();
    try {
      sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (e) {
      sec.scrollIntoView();
    }
    if (chatJumpTimer) clearTimeout(chatJumpTimer);
    chatJumpTimer = setTimeout(function () {
      chatJumpTimer = null;
      if (els.chatText) {
        try { els.chatText.focus({ preventScroll: true }); } catch (e) { els.chatText.focus(); }
      }
    }, 480);
  }

  function updateChatNote() {
    var note = els.chatNote;
    if (!note) return;
    note.classList.remove('live', 'err');
    if (fb.mode === 'live') {
      note.classList.add('live');
      note.textContent = '🔥 LIVE — 오피스 모두와 실시간으로 함께 보는 대화방이에요.';
    } else if (fb.mode === 'connecting') {
      note.textContent = 'Firebase에 연결하는 중…';
    } else {
      note.textContent = 'DEMO 모드 — 보낸 메시지는 이 브라우저에만 남아요.';
    }
    renderChat(false);
  }

  function chatNoteError(err) {
    if (!els.chatNote) return;
    els.chatNote.classList.remove('live');
    els.chatNote.classList.add('err');
    els.chatNote.textContent = '대화방을 불러오지 못했어요 — ' + (err && err.message ? err.message : err);
  }

  // 새 에이전트 메시지가 오면 말풍선을 잠깐 그 내용으로 바꿔 준다 (과하지 않게 5초)
  function showChatBubble(ag, text) {
    if (ag._chatTimer) clearTimeout(ag._chatTimer);
    ag._chatTmp = text;
    updateBubble(ag, true);
    ag._chatTimer = setTimeout(function () {
      ag._chatTimer = null;
      ag._chatTmp = null;
      updateBubble(ag, false);
    }, 5200);
  }

  function reactToChat(m) {
    var meta = chatMetaFor(m);
    var shortText = m.text.length > 40 ? m.text.slice(0, 40) + '…' : m.text;
    if (meta.agentId) {
      var ag = agentById(meta.agentId);
      if (!ag) return;
      addLog(ag, '💬 ' + shortText);
      showChatBubble(ag, shortText);
    } else {
      addLog(null, '💬 지예 대표님 — ' + shortText);
    }
  }

  function onChatValue(snap) {
    var parsed = parseChat(snap.val());
    var fresh = [];
    if (chatReady) {
      parsed.forEach(function (m) {
        if (!chatSeen[m.id]) fresh.push(m);
      });
    }
    parsed.forEach(function (m) { chatSeen[m.id] = true; });
    chatReady = true;
    chatMessages = parsed;
    renderChat(true);
    var hasIncoming = fresh.some(function (m) { return !chatMetaFor(m).isOwner; });
    if (hasIncoming && !isChatVisible() && document.activeElement !== els.chatText) {
      if (els.btnChatJump) els.btnChatJump.classList.add('has-new');
    }
    fresh.forEach(function (m) { reactToChat(m); });
  }

  function sendChat() {
    if (!els.chatText) return;
    var text = els.chatText.value.trim();
    if (!text) { els.chatText.focus(); return; }
    text = text.slice(0, 300);
    var sender = normalizeSender(els.chatSender.value);
    var createdAt = Date.now();
    var payload = { sender: sender, text: text, createdAt: createdAt };

    if (fb.mode === 'live' && fb.db) {
      els.chatText.value = '';
      try {
        var pushed = fb.db.ref('messages').push(payload);
        if (pushed && typeof pushed.catch === 'function') {
          pushed.catch(function (err) {
            toast('메시지를 보내지 못했어요 — ' + (err && err.message ? err.message : err));
            if (!els.chatText.value.trim()) els.chatText.value = text;
          });
        }
      } catch (e) {
        toast('메시지를 보내지 못했어요 — ' + (e && e.message ? e.message : e));
        if (!els.chatText.value.trim()) els.chatText.value = text;
      }
    } else {
      // DEMO 모드: 이 브라우저 메모리에만 추가
      var local = {
        id: 'local-' + createdAt + '-' + Math.random().toString(36).slice(2, 7),
        sender: sender, text: text, createdAt: createdAt
      };
      chatSeen[local.id] = true;
      chatReady = true;
      chatMessages.push(local);
      if (chatMessages.length > 50) chatMessages = chatMessages.slice(-50);
      els.chatText.value = '';
      clearChatNew();
      renderChat(true);
      reactToChat(local);
    }
    clearChatNew();
    els.chatText.focus();
  }

  function openFbModal() {
    els.fbModal.classList.remove('hidden');
    fillAppLinkInputs();
    setAppLinkStatus('', '');
    try {
      var saved = localStorage.getItem(FB_KEY);
      var cfg = null;
      if (saved) { try { cfg = JSON.parse(saved); } catch (e) { cfg = null; } }
      if (!cfg) cfg = DEFAULT_FIREBASE_CONFIG;
      if (!els.fbInput.value.trim()) {
        els.fbInput.value = 'const firebaseConfig = ' + JSON.stringify(cfg, null, 2) + ';';
      }
      if (fb.mode === 'live') {
        setFbStatus('LIVE 연결 중 — ' + (fb.app && fb.app.options && fb.app.options.projectId ? fb.app.options.projectId : 'Firebase') + ' 프로젝트의 agents 경로를 구독하고 있어요.', 'ok');
      }
    } catch (e) {}
    setTimeout(function () { els.fbInput.focus(); }, 30);
  }

  function closeFbModal() {
    els.fbModal.classList.add('hidden');
  }

  // =========================================================
  //  캔버스 상호작용
  // =========================================================
  function canvasPoint(e) {
    var r = els.office.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width * W,
      y: (e.clientY - r.top) / r.height * H
    };
  }

  function hitAgent(p) {
    var best = null, bd = 1e9;
    for (var i = 0; i < agents.length; i++) {
      var ag = agents[i];
      var dx = p.x - ag.pos.x;
      var dy = p.y - (ag.pos.y - 14);
      var d = Math.sqrt(dx * dx + dy * dy * 0.85);
      if (d < 18 && d < bd) { bd = d; best = ag; }
    }
    return best;
  }

  // =========================================================
  //  프레임 루프
  // =========================================================
  function updateOverlayPositions(now) {
    for (var i = 0; i < agents.length; i++) {
      var ag = agents[i];
      var bob = ag.walking
        ? -Math.abs(Math.sin(now / 70 + ag.phase)) * 1.4
        : ((ag.state === 'working' && !ag.breaking) ? (Math.sin(now / 160 + ag.phase) > 0.5 ? -1 : 0) : 0);
      var headTop = ag.pos.y - 28 + bob;
      ag.bubbleEl.style.left = (ag.pos.x / W * 100).toFixed(2) + '%';
      ag.bubbleEl.style.top = ((headTop - 2) / H * 100).toFixed(2) + '%';
      ag.plateEl.style.left = (ag.pos.x / W * 100).toFixed(2) + '%';
      ag.plateEl.style.top = (Math.min(ag.pos.y + 10, 290) / H * 100).toFixed(2) + '%';
    }
  }

  function update(dt, now) {
    for (var i = 0; i < agents.length; i++) stepAgent(agents[i], dt);

    // 잠깐 스트레칭하러 라운지로
    if (!meeting.active) {
      breakTimer -= dt;
      if (breakTimer <= 0) {
        breakTimer = 9 + Math.random() * 7;
        var cands = agents.filter(function (a) {
          return !a.breaking && !a.walking && (a.state === 'working' || a.state === 'thinking') &&
            a.target.x === a.seat.x && a.target.y === a.seat.y;
        });
        if (cands.length) {
          var ag = cands[Math.floor(Math.random() * cands.length)];
          ag.breaking = true;
          ag.breakReturn = now + 5200;
          moveTo(ag, ag.lounge.x, ag.lounge.y);
          addLog(ag, '잠깐 스트레칭하러 라운지로 ☕');
        }
      }
    }
    for (var j = 0; j < agents.length; j++) {
      var a = agents[j];
      if (a.breaking && !meeting.active && now >= a.breakReturn) {
        a.breaking = false;
        var h = homeOf(a, a.state);
        moveTo(a, h.x, h.y);
        addLog(a, '다시 자리로 복귀');
      }
    }

    // 데모 자동 진행
    if (demoOn && now >= demoNext && !meeting.active && fb.mode !== 'live') {
      demoNext = now + 3000;
      stepDemo();
    }

    updateOverlayPositions(now);
  }

  function draw(now) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);
    if (bgCache) ctx.drawImage(bgCache, 0, 0);
    drawLights(ctx, now);
    drawSteam(ctx, now);
    drawCat(ctx, now);
    drawMeetingFx(ctx, now);
    var order = agents.slice().sort(function (a, b) { return a.pos.y - b.pos.y; });
    for (var i = 0; i < order.length; i++) {
      var ag = order[i];
      drawCharAt(ctx, ag, ag.pos.x, ag.pos.y, now, false);
    }
  }

  var lastTs = 0;
  function frame(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    try {
      update(dt, ts);
      draw(ts);
    } catch (err) {
      if (window.__officeErrors) window.__officeErrors.push('frame: ' + String(err && err.message || err));
    }
    requestAnimationFrame(frame);
  }

  // =========================================================
  //  이벤트 바인딩 · 초기화
  // =========================================================
  function bindEvents() {
    // 시간대
    els.todBtns.forEach(function (b) {
      b.addEventListener('click', function () { setTod(b.dataset.tod); });
    });

    // 액션 버튼
    els.btnMeeting.addEventListener('click', function () {
      if (meeting.active) endMeeting(false);
      else startMeeting();
    });
    els.btnDemo.addEventListener('click', toggleDemo);
    els.btnReset.addEventListener('click', resetAll);

    // 상태 버튼
    els.stateBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var ag = agentById(selectedId);
        if (ag) applyState(ag, b.dataset.state);
      });
    });

    // 할 일 입력
    els.taskInput.addEventListener('input', function () {
      var ag = agentById(selectedId);
      if (ag) setTask(ag, els.taskInput.value, { noLog: true });
    });
    els.taskInput.addEventListener('change', function () {
      var ag = agentById(selectedId);
      if (!ag) return;
      var val = els.taskInput.value.trim().slice(0, 60);
      if (val !== ag.task) setTask(ag, val, { syncInput: true, pop: true });
      addLog(ag, val ? '할 일 → ' + val : '할 일을 비웠어요');
      if (fb.mode === 'live') pushAgent(ag);
    });
    els.taskInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') els.taskInput.blur();
    });

    // 캔버스 클릭
    els.office.addEventListener('click', function (e) {
      var ag = hitAgent(canvasPoint(e));
      if (ag) selectAgent(ag.id);
    });
    els.office.addEventListener('mousemove', function (e) {
      els.office.style.cursor = hitAgent(canvasPoint(e)) ? 'pointer' : 'default';
    });

    // Firebase 모달
    els.btnFirebase.addEventListener('click', openFbModal);
    els.fbClose.addEventListener('click', closeFbModal);
    els.fbModal.addEventListener('click', function (e) {
      if (e.target === els.fbModal) closeFbModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !els.fbModal.classList.contains('hidden')) closeFbModal();
    });
    els.fbConnect.addEventListener('click', function () {
      var cfg;
      try {
        cfg = parseConfig(els.fbInput.value);
      } catch (err) {
        setFbStatus(err.message, 'err');
        return;
      }
      try { localStorage.removeItem(FB_DISABLED_KEY); } catch (e) {}
      setFbStatus('Firebase SDK를 불러오는 중…', 'info');
      connectFirebase(cfg, {});
    });
    els.fbDisconnect.addEventListener('click', disconnectFirebase);
    els.fbSample.addEventListener('click', copySample);

    // 🔗 앱 링크 설정 (에이전트별 ↗ 앱 열기 주소)
    if (els.appLinkSave) els.appLinkSave.addEventListener('click', saveAppLinkSettings);
    if (els.appLinkReset) els.appLinkReset.addEventListener('click', resetAppLinkSettings);
    if (els.editAppLink) {
      els.editAppLink.addEventListener('click', function (e) {
        handleAppLinkClick(e, agentById(selectedId));
      });
      els.editAppLink.addEventListener('keydown', function (e) {
        handleAppLinkKeydown(e, agentById(selectedId));
      });
    }

    // 💬 대화방 바로가기 버튼 — 부드럽게 스크롤 후 입력창 포커스
    if (els.btnChatJump) els.btnChatJump.addEventListener('click', jumpToChat);
    if (els.chatText) els.chatText.addEventListener('focus', clearChatNew);

    // 💬 대화방 입력 — Enter 전송
    els.chatSend.addEventListener('click', sendChat);
    els.chatText.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        sendChat();
      }
    });
    els.chatSender.addEventListener('change', function () { els.chatText.focus(); });
  }

  function init() {
    agents.forEach(function (ag) {
      buildCard(ag);
      buildOverlay(ag);
    });
    bgCache = buildBackground(curTod);
    bindEvents();

    agents.forEach(function (ag) {
      updateCard(ag);
      updateBubble(ag, false);
    });
    selectAgent('phoebe');

    addLog(null, 'STUDIO YES · 스튜디오 예스 오피스 오픈 🏢 — 4인 에이전트가 출근했어요');
    agents.forEach(function (ag) {
      addLog(ag, '출근 · ' + STATE_META[ag.state].label + ' — ' + ag.task);
    });

    chatMessages = [];
    chatSeen = {};
    chatReady = false;
    renderChat(false);
    updateChatNote();

    // 웹폰트(Galmuri) 로드 후 간판·말풍선 폰트 반영을 위해 배경 다시 그리기
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        bgCache = buildBackground(curTod);
      }).catch(function () {});
    }

    // 저장된 firebaseConfig가 있으면 그것을 우선 사용하고,
    // 없으면 기본 Firebase(studio-yes-office)로 조용히 자동 연결 시도.
    // 사용자가 '연결 해제'를 누른 기기(FB_DISABLED_KEY)는 자동 연결하지 않는다.
    try {
      var saved = localStorage.getItem(FB_KEY);
      var cfg = null;
      if (saved) { try { cfg = JSON.parse(saved); } catch (e) { cfg = null; } }
      if (cfg && cfg.databaseURL) {
        setFbStatus('저장된 설정으로 자동 연결하는 중…', 'info');
        connectFirebase(cfg, { auto: true });
      } else if (!localStorage.getItem(FB_DISABLED_KEY)) {
        setFbStatus('기본 Firebase로 자동 연결하는 중…', 'info');
        connectFirebase(DEFAULT_FIREBASE_CONFIG, { auto: true, builtin: true });
      }
    } catch (e) {}

    requestAnimationFrame(frame);
  }

  init();
})();
