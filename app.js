/* Sealions Level Up (เดิม Manager Playbook) · v3 (AM + เครื่องมือ BM + ประเมิน BM) */
(function () {
  'use strict';

  /* ---------------- data ---------------- */
  var BRANCHES = [
    ['206', 'Studio 7-Central-Phuket', 'APP', 'ภูเก็ต'], ['256', 'Studio 7-Lotus-Samui', 'AAR', 'เกาะสมุย'],
    ['310', 'Studio 7-Central-Samui', 'AAR', 'เกาะสมุย'], ['313', 'Studio 7-Jungceylon-Phuket', 'AAR', 'ภูเก็ต'],
    ['329', 'Studio 7-Central-Suratthani', 'APR', 'สุราษฎร์ธานี'], ['340', 'Studio 7-Lotus-Krabi', 'AAR Tier1', 'กระบี่'],
    ['341', 'Studio 7-Lotus-Phuket', 'AAR Tier1', 'ภูเก็ต'], ['1106', 'Studio 7-Robinson-Thalang-Phuket', 'AAR Tier1', 'ภูเก็ต'],
    ['1113', 'Studio 7-Big C-Suratthani', 'AAR', 'สุราษฎร์ธานี'], ['1785', 'Studio 7-Lotus-Mueang-Chumphon', 'AAR', 'ชุมพร'],
    ['2744', 'Studio7-Lotus-Thalang', 'AAR', 'ภูเก็ต'], ['2909', 'Studio7-Big C-Phuket', 'AAR', 'ภูเก็ต'],
    ['2925', 'Studio7-Lotus-Langsuan', 'AAR', 'ชุมพร'], ['2935', 'Studio7-Big C-Phang Nga', 'AAR', 'พังงา'],
    ['3025', 'Studio7-Lotus Chalong', 'AAR', 'ภูเก็ต'], ['3147', 'Studio7-Takuapa Square-Phangnga', 'AAR', 'พังงา'],
    ['3109', 'Studio7-Sahathai-Suratthani', 'AAR', 'สุราษฎร์ธานี']
  ].map(function (b) { return { code: b[0], name: b[1], channel: b[2], prov: b[3] }; });

  var SECTIONS = [
    { id: 'store', name: 'Store', hint: 'ร้านและบรรยากาศ · เดินดูรอบร้าน', items: [
      'หน้าร้านและพื้นร้านสะอาด ไฟสว่างครบทุกจุด',
      'เคาน์เตอร์และพื้นที่รับลูกค้าเป็นระเบียบ ไม่มีของวางเกะกะ',
      'เครื่องโชว์เปิดใช้งานได้ แบตพร้อม Demo',
      'Wall ทุกวอลจัดเป็นระเบียบ',
      'อุปกรณ์ Security ติดครบทุกเครื่อง',
      'ความสะอาดในร้านระหว่างวัน',
      'เครื่อง Demo อยู่ในโหมด Demo และซอฟต์แวร์อัปเดต ไม่มีข้อมูลส่วนตัว / แอปแปลกปลอม',
      'สายชาร์จ Demo ใช้งานปกติ ทุกเครื่องชาร์จได้',
      'Backstock จัดเป็นระเบียบ',
      'บรรยากาศร้าน: แสงสว่าง แอร์ เสียงเพลง เหมาะสม'
    ] },
    { id: 'merch', name: 'Merchandise', hint: 'สินค้าและการจัดวาง · ตรวจตามแปลนร้าน', items: [
      'สินค้าโชว์ครบและวางตามแปลน (Planogram)',
      'ป้ายราคาตรงกับสินค้า และเป็นราคาปัจจุบัน',
      'สื่อโปรโมชั่น (POP) ติดตั้งถูกต้อง ไม่หมดอายุ',
      'อุปกรณ์เสริม (ACC) จัดวางครบ เติมของแล้ว',
      'รุ่นขายดีมีสต็อกพร้อมขาย',
      'สินค้าและเครื่องโชว์ไม่มีฝุ่น รอยนิ้วมือ หรือรอยขีดข่วน'
    ] },
    { id: 'staff', name: 'Staff', hint: 'พนักงาน · สังเกตตอนให้บริการลูกค้าจริง · หัวข้อเดียวกับที่ BM ใช้ประเมินพนักงาน', items: [
      // ข้อ 1–16 ชุดเดิม เลิกใช้แล้ว (ธ.ค. 2569) · คงช่องไว้เพื่อให้ผลประเมินเก่าตรงข้อ · ข้อความเดิมอยู่ใน RETIRED
      null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null,
      // ชุดใหม่ = หัวข้อการขายหน้าร้านของ BM (content.js · scoreItems)
      'บุคลิกภาพ การแต่งกาย สะอาดเรียบร้อย พร้อมให้บริการลูกค้า',
      'แนะนำตัวเองและทักทายลูกค้า',
      'ค้นหาความต้องการลูกค้า รับฟังเข้าใจสิ่งที่ลูกค้าสื่อ และเชื่อมโยงกับ Product ได้',
      'แนะนำรุ่นตรงกับการใช้งาน',
      'เสนอคู่ Accessory (เคส ฟิล์ม พาวเวอร์แบงก์ และอื่น ๆ) และบริการเพิ่มเติม ประกัน (iPhone = Cover+ · Device อื่น = AppleCare+)',
      'เสนอ Ufund / Trade-in',
      'แจ้งโปรโมชันสินค้าหลักและสิทธิประโยชน์อื่น ๆ (เช่น sims และอื่น ๆ)',
      'ตอบข้อโต้แย้งและปิดการขาย',
      'แก้ไขปัญหาเฉพาะหน้า ดูแลบริการลูกค้า ยินดีที่จะให้บริการ (Service mind)',
      'ชวนสมัคร 7Club+ (เป็นสมาชิกแล้วให้เลือกผ่าน)',
      'ชวนลูกค้าทำแบบประเมินความพึงพอใจในการรับบริการ',
      'เดินส่งลูกค้าและกล่าวขอบคุณ'
    ] }
  ];
  // ข้อที่เอาออกจากแบบประเมินแล้ว · ใช้แสดงในผลประเมินเก่าเท่านั้น
  var RETIRED = {};
  ['แต่งกายตามระเบียบ ติดป้ายชื่อ', 'ทักทายลูกค้าทันทีที่เข้าร้าน', 'Engagement · ยิ้มแย้ม สบตา และให้ความสนใจลูกค้าตลอดการสนทนา', 'Engagement · เรียกชื่อลูกค้า พูดคุยเรื่องการใช้งานของลูกค้า ไม่เน้นขายอย่างเดียว', 'สอบถามความต้องการลูกค้าก่อนแนะนำสินค้า (ใช้กับใคร · ตอนนี้ใช้รุ่นไหนอยู่ · ใช้ทำอะไรเป็นหลัก · ติดปัญหาอะไรอยู่)', 'แนะนำรุ่นตรงกับการใช้งาน', 'Demo สินค้าให้ลูกค้าลองใช้จริง', 'เสนอคู่ Cover+ (ไม่ได้ซื้อ iPhone ให้เลือกผ่าน)', 'เสนอ ACC (อุปกรณ์เสริม)', 'เสนอ Ufund / Trade-in', 'แจ้งโปรโมชันสินค้าและสิทธิประโยชน์ (รวมส่วนลดนักศึกษา)', 'เสนอส่วนลดเปิดเบอร์ SIM true', 'ตอบข้อโต้แย้งและปิดการขาย', 'ชวนสมัคร 7Club+ (เป็นสมาชิกแล้วให้เลือกผ่าน)', 'ชวนลูกค้าทำแบบประเมินความพึงพอใจในการรับบริการ', 'Engagement · ขอบคุณและส่งลูกค้าออกจากร้าน เชิญกลับมาใช้บริการ'].forEach(function (t, i) { RETIRED['staff-' + i] = t; });
  function liveCount(s) { return s.items.filter(function (t) { return t != null; }).length; }
  var POSITIONS = ['PIA', 'Demo Presenter', 'Trainer'];
  var PASS_LINE = 80;

  /* ---------------- utils ---------------- */
  var app = document.getElementById('app');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel) { return app.querySelector(sel); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function branch(code) { return BRANCHES.filter(function (b) { return b.code === String(code); })[0]; }
  function pctColor(p) { return p == null || p === '' ? '' : (Number(p) >= PASS_LINE ? 'good' : 'bad'); }
  function fmtDate(iso) { if (!iso) return '–'; var d = new Date(iso); if (isNaN(d)) return String(iso); return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }) + ' ' + d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false }); }
  function nowParts() { var d = new Date(); return { date: d.toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }), time: d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }), iso: d.toISOString() }; }
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 2600); }
  var ICON = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    out: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
    check: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
    pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    cam: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'
  };

  /* ---------------- API ---------------- */
  function apiUrl() { return window.MP_API || store('mp_api') || ''; }
  function api(params, post) {
    var url = apiUrl();
    if (!url) return Promise.reject(new Error('ยังไม่ได้ตั้งค่า API'));
    var req;
    if (post) {
      req = fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(params), redirect: 'follow' });
    } else {
      var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
      req = fetch(url + (url.indexOf('?') >= 0 ? '&' : '?') + q, { redirect: 'follow', cache: 'no-store' });
    }
    return req.then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.ok === false) throw new Error((j && j.error) || 'เกิดข้อผิดพลาด');
      // เดือนที่ประเมิน: Google Sheet อาจแปลง "2026-11" เป็นวันที่ → แปลงกลับเป็น ปี-เดือน
      if (j.evals) j.evals.forEach(function (e) {
        var v = String(e.period || '');
        if (v && !/^\d{4}-\d{2}$/.test(v)) { var d = new Date(v); if (!isNaN(d)) e.period = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
      });
      return j;
    });
  }

  /* ---------------- session / routing ---------------- */
  function user() { return store('mp_user'); }
  // BM ที่ดูแลหลายสาขา: แถบเลือกสาขา (เปลี่ยนแล้วทุกหน้ากรองพนักงานตามสาขาที่เลือก)
  function branchBar() {
    var u = user();
    if (!u || u.role === 'ASM' || !u.branches || u.branches.length < 2) return '';
    var h = location.hash.replace(/^#\/?/, '');
    if (h && h.indexOf('bm/') !== 0) return ''; // แสดงเฉพาะหน้าแรกและหน้าเครื่องมือ BM
    return '<div class="branch-bar"><span class="small muted">สาขาที่ดูแล</span><div class="seg">' + u.branches.map(function (c) {
      var b = branch(c);
      return '<button class="choice' + (c === String(u.branch) ? ' on' : '') + '" data-switch="' + esc(c) + '" aria-pressed="' + (c === String(u.branch)) + '"><b>' + esc(c) + '</b> <span class="tiny" style="opacity:.75">' + esc(b ? b.name.replace(/^Studio ?7-?/, '') : '') + '</span></button>';
    }).join('') + '</div></div>';
  }
  function wireBranchBar() {
    app.querySelectorAll('[data-switch]').forEach(function (el) {
      el.onclick = function () {
        var u = user(), c = el.getAttribute('data-switch'); if (c === String(u.branch)) return;
        var b = branch(c); u.branch = c; u.branchName = b ? b.name : ''; store('mp_user', u);
        toast('เปลี่ยนเป็นสาขา ' + c); render();
      };
    });
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  window.addEventListener('hashchange', render);

  var timers = [];
  function clearTimers() { timers.forEach(clearInterval); timers = []; }

  /* ---------------- แถบเมนูล่างจอ (หน้าแรก · สาขา · + ประเมิน · ทีม · รายงาน) ---------------- */
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  var TAB_ICON = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/></svg>',
    branch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5 5.5 5h13L20 9.5"/><path d="M4 9.5h16v1.2a2.6 2.6 0 0 1-5.3 0 2.6 2.6 0 0 1-5.4 0 2.6 2.6 0 0 1-5.3 0z"/><path d="M5.5 13v6.5h13V13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    team: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.8 14.2c2.4.1 4.1 1.7 4.7 4.8"/></svg>',
    report: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>'
  };
  function tabsFor(u) {
    if (u.role === 'ASM') return [['home', '#/', 'หน้าแรก'], ['branch', '#/branches', 'สาขา'], ['plus', '#/eval', 'ประเมิน'], ['team', '#/team', 'ทีม'], ['report', '#/results', 'รายงาน']];
    return [['home', '#/', 'หน้าแรก'], ['branch', '#/branch/' + u.branch, 'สาขา'], ['plus', '#/eval', 'ประเมิน'], ['team', '#/team', 'ทีม'], ['report', '#/results', 'รายงาน']];
  }
  function activeTab(parts, u) {
    var p = parts[0];
    if (p === '') return 'home';
    if (p === 'branches' || (p === 'branch' && parts[1])) return 'branch';
    if (p === 'eval') return 'plus';
    if (p === 'team' || p === 'staff' || p === 'history' || (p === 'bm' && parts[1] === 'history')) return 'team';
    if (p === 'results') return 'report';
    return '';
  }
  function updateTabbar(parts, u) {
    var el = document.getElementById('tabbar');
    if (!el) { el = document.createElement('nav'); el.id = 'tabbar'; el.className = 'tabbar'; el.setAttribute('aria-label', 'เมนูหลัก'); document.body.appendChild(el); }
    var on = u ? activeTab(parts, u) : '';
    if (!on) { el.hidden = true; el.innerHTML = ''; document.body.classList.remove('has-tabbar'); return; }
    var tabs = tabsFor(u);
    el.hidden = false; document.body.classList.add('has-tabbar');
    el.innerHTML = '<div class="inner" style="grid-template-columns:repeat(' + tabs.length + ',1fr)">' + tabs.map(function (t) {
      return '<a href="' + t[1] + '" class="' + (t[0] === 'plus' ? 'plus' : '') + (t[0] === on ? ' on' : '') + '"' + (t[0] === on ? ' aria-current="page"' : '') + '>' + TAB_ICON[t[0]] + '<span>' + t[2] + '</span></a>';
    }).join('') + '</div>';
  }

  function render() {
    clearTimers();
    window.scrollTo(0, 0);
    if (!apiUrl()) { updateTabbar([], null); return viewSetup(); }
    var u = user();
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    updateTabbar(parts, u);
    if (!u) return viewLogin();
    if (parts[0] === 'eval') return viewEvalMenu();
    if (parts[0] === 'team') return viewTeam(parts[1]);
    if (parts[0] === 'staff' && parts[1] && parts[2]) return viewTalent(parts[1], parts[2]);
    if (parts[0] === 'branches' && u.role === 'ASM') return viewBranchList();
    if (parts[0] === 'audit' && parts[1] === 'new' && u.role === 'ASM') return viewAuditForm();
    if (parts[0] === 'audit' && parts[1] === 'edit' && parts[2] && u.role === 'ASM') return viewAuditForm(parts[2]);
    if (parts[0] === 'audit' && parts[1]) return viewAuditDetail(parts[1]);
    if (parts[0] === 'branch' && parts[1]) return viewBranch(parts[1]);
    if (parts[0] === 'results') return u.role === 'ASM' ? viewResults() : viewBmReport();
    if (parts[0] === 'bmeval' && parts[1] === 'new' && u.role === 'ASM') return viewBmEvalForm();
    if (parts[0] === 'bmeval' && parts[1] === 'edit' && parts[2] && u.role === 'ASM') return viewBmEvalForm(parts[2]);
    if (parts[0] === 'bmeval' && parts[1]) return viewBmEvalDetail(parts[1]);
    if (parts[0] === 'bmeval' && u.role === 'ASM') return viewBmEvalList();
    if (parts[0] === 'history') return u.role === 'ASM' ? (parts[1] ? viewHistory(parts[1]) : viewHistoryOverview()) : viewHistory(u.branch);
    if (parts[0] === 'am' && u.role === 'ASM') {
      if (parts[1] === 'roleplay') return viewBmRoleplay();
      if (parts[1] === 'score' && parts[2]) return viewBmScore(parts[3], parts[2]);
    }
    if (parts[0] === 'bm' && u.role !== 'ASM') {
      if (parts[1] === 'history') return viewHistory(u.branch);
      if (parts[1] === 'score') return viewBmScore(parts[2]);
      if (parts[1] === 'demo') return viewBmDemo();
      if (parts[1] === 'roleplay') return viewBmRoleplay();
      if (parts[1] === 'objection' || parts[1] === 'democards') return viewCards(parts[1]);
    }
    if (u.role === 'ASM') return viewAmHome();
    return viewBmHome();
  }

  /* ---------------- setup ---------------- */
  function viewSetup() {
    app.innerHTML =
      '<div class="wrap narrow"><div class="stack">' +
      '<h1 class="h1">ตั้งค่าครั้งแรก</h1>' +
      '<p class="muted">วาง URL ของ Apps Script Web App (ลงท้ายด้วย /exec) ระบบจะจำไว้ในเครื่องนี้</p>' +
      '<div class="field"><label for="u">API URL</label><input id="u" class="input" type="url" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/.../exec"></div>' +
      '<div id="err" class="alert" hidden></div>' +
      '<button id="save" class="btn">ทดสอบและบันทึก</button></div></div>';
    $('#save').onclick = function () {
      var v = $('#u').value.trim();
      if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(v)) { $('#err').hidden = false; $('#err').textContent = 'URL ต้องขึ้นต้นด้วย https://script.google.com และลงท้ายด้วย /exec'; return; }
      store('mp_api', v);
      api({ action: 'ping' }).then(function () { toast('เชื่อมต่อสำเร็จ'); render(); })
        .catch(function (e) { store('mp_api', null); $('#err').hidden = false; $('#err').textContent = 'เชื่อมต่อไม่ได้: ' + e.message; });
    };
  }

  /* ---------------- login ---------------- */
  function viewLogin() {
    app.innerHTML =
      '<div class="login-hero"><div style="max-width:440px;margin:0 auto">' +
      '<div class="logo">' + ICON.check + '</div>' +
      '<div style="font-size:30px;font-weight:700;line-height:1.2">Sealions Level Up</div>' +
      '<div style="color:#8FB2FF;font-size:14px;margin-top:4px">ทุกคนมี Level ต่อไปเสมอ</div></div></div>' +
      '<div class="login-body"><form class="inner" id="f" novalidate>' +
      '<div class="field"><label for="id">รหัสพนักงาน</label><input id="id" class="input" inputmode="numeric" autocomplete="username" required></div>' +
      '<div class="field"><label for="pw">รหัสผ่าน</label><input id="pw" class="input" type="password" autocomplete="current-password" autocapitalize="characters" required>' +
      '<span class="small muted">ใช้ชื่อตำแหน่ง: ASM, BM หรือ ABM</span></div>' +
      '<div id="err" class="alert" role="alert" hidden></div>' +
      '<button class="btn" id="go" type="submit">เข้าสู่ระบบ</button>' +
      '<p class="small muted" style="margin:0">ASM เห็นทั้ง 17 สาขา · BM / ABM เห็นเฉพาะสาขาตัวเอง</p>' +
      '</form></div>';
    $('#f').onsubmit = function (ev) {
      ev.preventDefault();
      var id = $('#id').value.trim(), pw = $('#pw').value.trim();
      if (!id || !pw) { $('#err').hidden = false; $('#err').textContent = 'กรอกรหัสพนักงานและรหัสผ่าน'; return; }
      $('#go').disabled = true; $('#go').textContent = 'กำลังตรวจสอบ…';
      api({ action: 'login', id: id, pw: pw }).then(function (j) {
        store('mp_user', j.user); go('#/');
      }).catch(function (e) {
        $('#err').hidden = false; $('#err').textContent = e.message;
        $('#go').disabled = false; $('#go').textContent = 'เข้าสู่ระบบ';
      });
    };
  }

  function logout() { store('mp_user', null); go('#/'); }

  function header(eyebrow, title, back) {
    return '<div class="top">' +
      (back ? '<button class="icon-btn back" data-back aria-label="ย้อนกลับ">' + ICON.back + '</button>' : '') +
      '<div class="grow"><div class="eyebrow ellipsis">' + esc(eyebrow) + '</div><h1 class="h1">' + esc(title) + '</h1></div>' +
      (back ? '' : '<button class="icon-btn" data-logout aria-label="ออกจากระบบ">' + ICON.out + '</button>') + '</div>' + branchBar();
  }
  function wireHeader() {
    var b = app.querySelector('[data-back]'); if (b) b.onclick = function () { history.length > 1 ? history.back() : go('#/'); };
    var l = app.querySelector('[data-logout]'); if (l) l.onclick = logout;
    wireBranchBar();
  }
  function loading(msg) { return '<div class="center"><div class="spinner"></div>' + esc(msg || 'กำลังโหลด…') + '</div>'; }

  /* ---------------- สถานะ เขียว / เหลือง / แดง (Store · Staff · BM) ---------------- */
  // เกณฑ์สี: เขียว ≥ g · เหลือง ≥ y · ต่ำกว่านั้นแดง
  var TL = { store: { g: 90, y: 75 }, staff: { g: 80, y: 60 }, bm: { g: 80, y: 70 } };
  // ข้อหลัก: ไม่ผ่านข้อใดข้อหนึ่ง → สีสูงสุดได้แค่เหลือง
  var MUST = { 'store-2': 1, 'store-4': 1, 'staff-4': 1, 'staff-6': 1, 'staff-7': 1, 'staff-18': 1, 'staff-20': 1 }; // staff-4/6/7 = ชุดเดิม · staff-18 ค้นหาความต้องการ · staff-20 เสนอคู่ Accessory + Cover+
  var TL_NAME = { g: 'เขียว', y: 'เหลือง', r: 'แดง' };
  var PARTS = [['store', 'Store', 'ร้าน + สินค้า'], ['staff', 'Staff', 'บริการ + ขาย'], ['bm', 'BM', 'เกรดประจำเดือน']];
  var PART_SECS = { store: ['store', 'merch'], staff: ['staff'] };

  function secOf(id) { return SECTIONS.filter(function (s) { return s.id === id; })[0]; }
  function tlLevel(part, pct, mustFail) {
    if (pct == null || isNaN(pct)) return '';
    var t = TL[part], lv = pct >= t.g ? 'g' : pct >= t.y ? 'y' : 'r';
    return mustFail && lv === 'g' ? 'y' : lv;
  }
  function tl(lv, txt, cls) { return '<span class="tl ' + (lv || 'n') + (cls ? ' ' + cls : '') + '">' + txt + '</span>'; }

  // คะแนน Store (Store + Merchandise) และ Staff จากผลประเมินหน้าร้าน 1 ครั้ง
  function auditPart(a, part) {
    var ans = {}; try { ans = JSON.parse(a.answers_json || '{}'); } catch (e) {}
    var fails = [], pass = [], per = {};
    PART_SECS[part].forEach(function (sid) {
      var s = secOf(sid), p = 0, f = 0;
      s.items.forEach(function (t, i) {
        var k = sid + '-' + i, r = ans[k];
        if (!r || !r.v) return;
        var o = { k: k, t: t == null ? (RETIRED[k] || '') : t, note: r.note || '', must: !!MUST[k], sec: s.name };
        if (r.v === 'pass') { p++; pass.push(o); } else if (r.v === 'fail') { f++; fails.push(o); }
      });
      per[sid] = { p: p, n: p + f };
    });
    var P = pass.length, F = fails.length;
    var pct = P + F ? Math.round(P / (P + F) * 100) : null;
    if (pct == null) pct = part === 'store' ? avgOf([a.store_pct, a.merch_pct]) : avgOf([a.staff_pct]);
    fails.sort(function (x, y) { return y.must - x.must; });
    var mustFail = fails.some(function (x) { return x.must; });
    return { pct: pct, lv: tlLevel(part, pct, mustFail), fails: fails, pass: pass, per: per, mustFail: mustFail, a: a };
  }
  function emptyPart() { return { pct: null, lv: '', fails: [], pass: [], per: {} }; }

  // คะแนน BM จากผลประเมิน BM 1 ครั้ง
  function evalPart(e) {
    if (!e) return { pct: null, lv: '', grade: '–', weak: [], strong: [] };
    var t = Number(e.total_score), sec = {};
    try { sec = JSON.parse(e.sections_json || '{}'); } catch (er) {}
    var weak = [], strong = [];
    (C.bmEvalSections || []).forEach(function (s) {
      var x = sec[s.id]; if (!x) return;
      var nm = s.name + (x.vals && s.inputs ? ' (' + s.inputs.map(function (inp) { return x.vals[inp.k] != null ? (inp.short || inp.name) + ' ' + x.vals[inp.k] + '%' : ''; }).filter(Boolean).join(' · ') + ')' : '');
      (x.p < x.n ? weak : strong).push({ name: nm, p: x.p, n: x.n });
    });
    var pct = e.total_score === '' || isNaN(t) ? null : t;
    return { pct: pct, lv: tlLevel('bm', pct, false), grade: e.grade || gradeOf(pct), weak: weak, strong: strong, e: e };
  }

  // สถานะทุกสาขาในเดือนที่เลือก (ใช้ผลล่าสุดของแต่ละส่วน)
  function zoneStatus(audits, evals, month) {
    var inM = function (k) { return month === 'all' || k === month; };
    var res = {};
    BRANCHES.forEach(function (b) { res[b.code] = { b: b, a: null, e: null, store: emptyPart(), staff: emptyPart() }; });
    audits.forEach(function (a) {
      var r = res[a.branch_code]; if (!r || !inM(monthKey(a.saved_at))) return;
      if (!r.a) r.a = a;
      ['store', 'staff'].forEach(function (p) {
        if (r[p].pct != null) return;
        var x = auditPart(a, p); if (x.pct != null) r[p] = x;
      });
    });
    evals.forEach(function (e) { var r = res[e.branch_code]; if (r && !r.e && inM(String(e.period))) r.e = e; });
    return BRANCHES.map(function (b) {
      var r = res[b.code];
      r.bm = evalPart(r.e);
      r.lvs = [r.store.lv, r.staff.lv, r.bm.lv];
      r.reds = r.lvs.filter(function (x) { return x === 'r'; }).length;
      r.yels = r.lvs.filter(function (x) { return x === 'y'; }).length;
      r.done = !!(r.a || r.e);
      return r;
    }).sort(function (x, y) {
      if (x.done !== y.done) return x.done ? -1 : 1;
      if (x.reds !== y.reds) return y.reds - x.reds;
      if (x.yels !== y.yels) return y.yels - x.yels;
      var s = function (r) { return (r.store.pct == null ? 100 : r.store.pct) + (r.staff.pct == null ? 100 : r.staff.pct) + (r.bm.pct == null ? 100 : r.bm.pct); };
      return s(x) - s(y);
    });
  }
  function needText(r) {
    if (!r.done) return '<span class="tiny muted">ยังไม่เคยประเมิน</span>';
    var names = function (lv) { return PARTS.filter(function (p) { return r[p[0]].lv === lv; }).map(function (p) { return p[1]; }); };
    var red = names('r'), yel = names('y'), miss = PARTS.filter(function (p) { return !r[p[0]].lv; }).map(function (p) { return p[1]; });
    var t = red.length ? '<span class="tl-t r">ต้องปรับ: ' + red.join(', ') + '</span>' : yel.length ? '<span class="tl-t y">จับตา: ' + yel.join(', ') + '</span>' : '<span class="tl-t g">ผ่านทุกส่วนที่ประเมิน</span>';
    if (red.length && yel.length) t += ' <span class="tiny muted">· จับตา ' + yel.join(', ') + '</span>';
    if (miss.length) t += ' <span class="tiny muted">· ยังไม่ประเมิน ' + miss.join(', ') + '</span>';
    var last = r.a ? r.a.saved_at : r.e ? r.e.saved_at : '';
    if (last) t += ' <span class="tiny muted">· ล่าสุด ' + esc(shortDay(last)) + '</span>';
    return t;
  }
  function partCell(r, p) {
    var x = r[p];
    if (!x.lv) return tl('', '–');
    return tl(x.lv, p === 'bm' ? esc(x.grade) : x.pct);
  }
  function tlCount(rows, p) { var c = { g: 0, y: 0, r: 0 }; rows.forEach(function (r) { if (r[p].lv) c[r[p].lv]++; }); return c; }
  function tlBar(c) {
    var tot = c.g + c.y + c.r;
    if (!tot) return '<div class="tlbar"><i class="n" style="flex:1">ยังไม่มีข้อมูล</i></div>';
    return '<div class="tlbar">' + ['g', 'y', 'r'].filter(function (k) { return c[k]; }).map(function (k) { return '<i class="' + k + '" style="flex:' + c[k] + '">' + c[k] + '</i>'; }).join('') + '</div>';
  }
  function tlLegend() {
    return '<p class="tiny muted" style="margin:8px 4px 0">เขียว · Store ≥' + TL.store.g + '% · Staff ≥' + TL.staff.g + '% · BM เกรด A–B (≥' + TL.bm.g + ')' +
      ' &nbsp;|&nbsp; แดง · Store &lt;' + TL.store.y + '% · Staff &lt;' + TL.staff.y + '% · BM เกรด D (&lt;' + TL.bm.y + ')' +
      ' &nbsp;|&nbsp; ข้อหลักไม่ผ่าน = ไม่เกินเหลือง</p>';
  }
  // ข้อที่ไม่ผ่านบ่อย (นับจำนวนสาขา) ของส่วนที่เลือก
  function topFails(rows, part) {
    var cnt = {};
    rows.forEach(function (r) {
      (part ? [part] : ['store', 'staff']).forEach(function (p) {
        if (p === 'bm') { r.bm.weak.forEach(function (w) { var k = 'BM|' + w.name; cnt[k] = cnt[k] || { p: 'BM', t: w.name, br: [] }; cnt[k].br.push(r.b.code); }); return; }
        r[p].fails.forEach(function (f) { var k = f.k; cnt[k] = cnt[k] || { p: p === 'store' ? 'Store' : 'Staff', t: f.t, must: f.must, br: [] }; cnt[k].br.push(r.b.code); });
      });
    });
    return Object.keys(cnt).map(function (k) { return cnt[k]; }).sort(function (a, b) { return b.br.length - a.br.length; });
  }
  function topFailsCard(list, title) {
    return '<div class="card"><h2 class="h2">' + esc(title) + '</h2>' + (list.length ? '<div style="margin-top:6px">' + list.slice(0, 6).map(function (t) {
      return '<div style="padding:8px 0;border-top:1px solid #ECEEF1"><div class="row between" style="align-items:flex-start"><span class="small" style="flex:1"><span class="chip" style="margin-right:6px">' + t.p + '</span>' + esc(t.t) +
        (t.must ? ' <span class="chip orange">ข้อหลัก</span>' : '') + '</span><b class="small bad" style="flex:none">' + t.br.length + ' สาขา</b></div>' +
        '<div class="tiny muted" style="margin-top:2px">สาขา ' + t.br.join(', ') + '</div></div>';
    }).join('') + '</div>' : '<p class="small muted" style="margin:8px 0 0">ยังไม่มีข้อที่ไม่ผ่าน</p>') + '</div>';
  }
  function shortDay(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }); }
  function shortName(b) { return esc(b.name.replace(/^Studio ?7-?/, '')); }
  function tlHead() {
    return '<div class="tl-head"><span style="flex:1">สาขา</span><span>Store</span><span>Staff</span><span>BM</span></div>';
  }
  function loadZone(month) {
    return Promise.all([
      api({ action: 'audits', limit: 2000 }),
      api({ action: 'evals', limit: 300 }).catch(function () { return { evals: [] }; })
    ]).then(function (r) { return { audits: r[0].audits || [], evals: r[1].evals || [] }; });
  }

  /* ---------------- AM home ---------------- */
  function viewBranchList() {
    var u = user();
    app.innerHTML = '<div class="wrap">' + header('ASM · ' + u.branchName, 'สาขาทั้งหมด') +
      '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    var month = 'all'; // ผลล่าสุดของแต่ละสาขา ไม่แยกเดือน
    loadZone().then(function (d) {
      var rows = zoneStatus(d.audits, d.evals, month);
      var auditedN = rows.filter(function (r) { return r.a; }).length;
      var tops = topFails(rows);
      $('#body').innerHTML =
        '<div class="card"><div class="row between"><h2 class="h2">สถานะโซน · ผลล่าสุด</h2><span class="small muted">ประเมินหน้าร้าน ' + auditedN + '/17</span></div>' +
        '<div class="tl-grid">' + PARTS.map(function (p) { return '<span class="small" style="font-weight:600">' + p[1] + '</span>' + tlBar(tlCount(rows, p[0])); }).join('') + '</div>' +
        (tops.length ? '<div class="small muted" style="margin-top:10px;padding-top:8px;border-top:1px solid #ECEEF1">ปัญหาที่เจอบ่อยสุด · <b class="bad">' + tops[0].p + ': ' + esc(tops[0].t) + ' (' + tops[0].br.length + ' สาขา)</b></div>' : '') +
        '</div>' +
        '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">ทุกสาขา</h2><span class="small muted">แดงเยอะสุดขึ้นก่อน</span></div>' +
        '<div class="list tl-list">' + tlHead() + rows.map(function (r) {
          var href = r.a ? '#/audit/' + esc(r.a.audit_id) : '#/branch/' + r.b.code;
          return '<a href="' + href + '">' +
            '<span style="flex:1;min-width:0"><span class="ellipsis" style="display:block;font-weight:600"><span class="tl-code">' + r.b.code + '</span> ' + shortName(r.b) + '</span>' +
            '<span class="small" style="display:block">' + needText(r) + '</span></span>' +
            partCell(r, 'store') + partCell(r, 'staff') + partCell(r, 'bm') + '</a>';
        }).join('') + '</div>' + tlLegend();
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  // งานที่ต้องทำ (ระบบคิดจากผลประเมิน) · ติ๊กแล้วจำไว้ในเครื่องเฉพาะเดือนนี้
  function amTodos(d, rows) {
    var mk = monthKey(new Date()), out = [];
    rows.filter(function (r) { return r.reds; }).slice(0, 2).forEach(function (r) {
      var red = PARTS.filter(function (p) { return r[p[0]].lv === 'r'; }).map(function (p) { return p[1]; });
      var f = (r.staff.fails[0] || r.store.fails[0] || (r.bm.weak[0] ? { t: r.bm.weak[0].name } : null));
      out.push({ id: 'red-' + r.b.code, href: '#/branch/' + r.b.code, t: 'เยี่ยมสาขา ' + r.b.code, s: red.join(' · ') + ' แดง', sub: f ? 'ไม่ผ่าน: ' + (f.t.length > 60 ? f.t.slice(0, 58) + '…' : f.t) : '' });
    });
    var evM = {}; d.evals.forEach(function (e) { if (String(e.period) === mk) evM[e.branch_code] = 1; });
    var noEval = BRANCHES.filter(function (b) { return !evM[b.code]; }).map(function (b) { return b.code; });
    if (noEval.length) out.push({ id: 'bm-' + mk, href: '#/bmeval/new', t: 'ประเมิน BM ' + noEval.length + ' สาขา', s: 'ยังไม่ประเมินเดือนนี้', sub: noEval.slice(0, 8).join(' ') + (noEval.length > 8 ? ' …' : '') });
    var seen = {}, prevMk = monthKey(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1));
    d.evals.forEach(function (e) {
      if (seen[e.branch_code]) return; seen[e.branch_code] = 1;
      var pk = String(e.period);
      if ((pk === mk || pk === prevMk) && String(e.agreements || '').trim() && out.filter(function (x) { return x.fu; }).length < 2)
        out.push({ id: 'fu-' + e.eval_id, fu: 1, href: '#/bmeval/' + e.eval_id, t: 'Follow-up BM ' + e.branch_code, s: 'ข้อตกลง ' + shortDay(e.saved_at), sub: String(e.agreements).replace(/\s+/g, ' ').slice(0, 70) });
    });
    var visited = {}; d.audits.forEach(function (a) { if (monthKey(a.saved_at) === mk) visited[a.branch_code] = 1; });
    var notV = BRANCHES.filter(function (b) { return !visited[b.code]; }).map(function (b) { return b.code; });
    if (notV.length) out.push({ id: 'visit-' + mk, href: '#/audit/new', t: notV.length + ' สาขายังไม่เยี่ยม', s: 'เดือนนี้', sub: notV.slice(0, 8).join(' ') + (notV.length > 8 ? ' …' : '') });
    return out;
  }
  function viewAmHome() {
    var u = user(), mk = monthKey(new Date()), tdKey = 'mp_todo_' + mk;
    app.innerHTML = '<div class="wrap">' + header('ASM · ' + monthLabel(mk), 'สวัสดี คุณ' + u.name.split(' ')[0]) +
      '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    loadZone().then(function (d) {
      var rows = zoneStatus(d.audits, d.evals, 'all');
      var done = store(tdKey) || {};
      var todos = amTodos(d, rows).sort(function (a, b) { return (done[a.id] ? 1 : 0) - (done[b.id] ? 1 : 0); });
      var openN = todos.filter(function (t) { return !done[t.id]; }).length;
      var cnt = function (p) { var c = tlCount(rows, p); return '<span class="cnt3">' + ['g', 'y', 'r'].map(function (k) { return '<i class="' + k + '" title="' + TL_NAME[k] + ' ' + c[k] + ' สาขา">' + c[k] + '</i>'; }).join('') + '</span>'; };
      var visitedN = {}; d.audits.forEach(function (a) { if (monthKey(a.saved_at) === mk) visitedN[a.branch_code] = 1; });
      var dot = function (lv, name) { return '<span class="dot ' + (lv || 'n') + '" title="' + name + ': ' + (TL_NAME[lv] || 'ยังไม่ประเมิน') + '"></span>'; };
      $('#body').innerHTML =
        '<div class="row between sec-h"><h2 class="h2">งานที่ต้องทำ</h2><span class="small muted">' + openN + ' เรื่อง</span></div>' +
        '<div class="card todo-list">' + (todos.length ? todos.map(function (t) {
          var ok = !!done[t.id];
          return '<div class="todo' + (ok ? ' done' : '') + '"><button class="cb" data-todo="' + esc(t.id) + '" aria-pressed="' + ok + '" aria-label="ทำแล้ว: ' + esc(t.t) + '">' + (ok ? ICON_CHECK : '') + '</button>' +
            '<a href="' + t.href + '" class="grow"><b>' + esc(t.t) + '</b> <span class="small">· ' + esc(t.s) + '</span>' + (t.sub ? '<span class="tiny muted" style="display:block">' + esc(t.sub) + '</span>' : '') + '</a></div>';
        }).join('') : '<p class="small muted" style="margin:4px 0">ไม่มีงานค้าง · ทุกสาขาเรียบร้อย</p>') + '</div>' +
        '<div class="row between sec-h"><h2 class="h2">ภาพรวมโซน</h2><span class="small muted">เขียว · เหลือง · แดง</span></div>' +
        '<a class="card zone4" href="#/results"><div><span class="tiny muted">Store</span>' + cnt('store') + '</div><div><span class="tiny muted">Staff</span>' + cnt('staff') + '</div><div><span class="tiny muted">BM</span>' + cnt('bm') + '</div>' +
        '<div><span class="tiny muted">เยี่ยมแล้ว</span><b>' + Object.keys(visitedN).length + '/' + BRANCHES.length + '</b></div></a>' +
        '<div class="row between sec-h"><h2 class="h2">สาขา · แดงเยอะสุดขึ้นก่อน</h2><a class="small" href="#/branches">ทั้งหมด ›</a></div>' +
        '<div class="card dot-list">' + rows.slice(0, 6).map(function (r) {
          return '<a href="#/branch/' + r.b.code + '"><span class="ellipsis grow"><span class="tl-code">' + r.b.code + '</span> ' + shortName(r.b) + '</span>' +
            '<span class="dots">' + dot(r.store.lv, 'Store') + dot(r.staff.lv, 'Staff') + dot(r.bm.lv, 'BM') + '</span></a>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin:6px 4px 0">จุด 3 สี = Store · Staff · BM · สีเทา = ยังไม่ประเมิน</p>';
      app.querySelectorAll('[data-todo]').forEach(function (el) {
        el.onclick = function () { var k = el.getAttribute('data-todo'), dn = store(tdKey) || {}; if (dn[k]) delete dn[k]; else dn[k] = 1; store(tdKey, dn); viewAmHome(); };
      });
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  /* ---------------- + ประเมิน · รวมทุกการประเมินไว้ที่เดียว ---------------- */
  function viewEvalMenu() {
    var u = user(), isAm = u.role === 'ASM', dr = store('mp_draft');
    var items = isAm ? [
      ['#/audit/new', 'blue', 'branch', 'ประเมินหน้าร้าน', 'Store · Merchandise · Staff'],
      ['#/bmeval/new', 'ink', 'star', 'ประเมิน BM', 'รายเดือน · อัปโหลด PDF ยอดขายได้'],
      ['staff', 'green', 'team', 'ประเมินพนักงาน', 'ขายหน้าร้าน · PIA 5 อุปกรณ์ · ภาษาอังกฤษ'],
      ['#/am/roleplay', 'amber', 'play', 'Role-play', 'ฝึกตอบข้อโต้แย้งกับพนักงาน']
    ] : [
      ['#/bm/score', 'green', 'team', 'ประเมินพนักงาน', 'ขายหน้าร้าน · PIA 5 อุปกรณ์ · ภาษาอังกฤษ'],
      ['#/bm/roleplay', 'amber', 'play', 'Role-play', 'สุ่มโจทย์ตามอุปกรณ์ · จับเวลา 10 นาที'],
      ['#/bm/objection', 'ink', 'card', 'การ์ดข้อโต้แย้ง', 'ฝึกตอบใน 1 ประโยค'],
      ['#/bm/democards', 'ink', 'card', 'การ์ดคำถาม Demo', 'คำถามลูกค้าระหว่าง Demo']
    ];
    var ic = { branch: TAB_ICON.branch, team: TAB_ICON.team, star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.4 7.2 19l1-5.4-4-3.8 5.4-.7z"/></svg>', play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>', card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M8 14h5"/></svg>' };
    var draftN = dr && dr.branch ? Object.keys(dr.marks || {}).length : 0;
    app.innerHTML = '<div class="wrap">' + header('ประเมิน', 'วันนี้จะประเมินอะไร') +
      items.map(function (x) {
        var body = '<span class="ic ' + x[1] + '">' + ic[x[2]] + '</span><span class="grow"><b>' + esc(x[3]) + '</b><span class="small muted" style="display:block">' + esc(x[4]) + '</span></span>';
        if (x[0] === 'staff') return '<div class="card big-item">' + body + '</div><div class="field" style="margin:-4px 0 10px"><select id="stBr" class="input" aria-label="เลือกสาขาที่จะประเมินพนักงาน"><option value="">— เลือกสาขาเพื่อประเมินพนักงาน —</option>' +
          BRANCHES.map(function (b) { return '<option value="' + b.code + '">' + b.code + ' · ' + esc(b.name.replace(/^Studio ?7-?/, '')) + '</option>'; }).join('') + '</select></div>';
        return '<a class="card big-item" href="' + x[0] + '">' + body + '<span class="muted" aria-hidden="true">›</span></a>';
      }).join('') +
      (isAm && draftN ? '<a class="card dark" href="#/audit/new" style="display:block;color:#fff;margin-top:6px"><span class="tiny" style="color:var(--blue-on-dark)">ทางลัด</span><div>ประเมินหน้าร้านต่อจากที่ค้างไว้ · สาขา ' + esc(dr.branch) + ' (ตอบแล้ว ' + draftN + ' ข้อ)</div></a>' : '') +
      (isAm ? '<a class="btn ghost" href="#/bmeval" style="margin-top:12px">ดูผลประเมิน BM ทั้งหมด</a>' : '') +
      '</div>';
    wireHeader();
    var sb = $('#stBr'); if (sb) sb.onchange = function () { if (sb.value) go('#/am/score/' + sb.value); };
  }

  /* ---------------- branch view (AM drill-down + BM home) ---------------- */
  function viewBranch(code, isHome) {
    var u = user();
    if (u.role !== 'ASM' && String(code) !== String(u.branch)) code = u.branch;
    var b = branch(code) || { code: code, name: u.branchName || '' };
    var title = isHome ? 'สวัสดี คุณ' + u.name.split(' ')[0] : b.name;
    var eyebrow = isHome ? 'สาขา ' + b.code + ' · ' + b.name : 'สาขา ' + b.code + (b.prov ? ' · ' + b.prov : '');
    app.innerHTML = '<div class="wrap">' + header(eyebrow, title, !isHome) +
      (isHome ? '<div class="row" style="margin:-6px 0 14px"><span class="chip blue">' + esc(u.position) + ' · รหัส ' + esc(u.id) + '</span></div>' : '') +
      '<div id="fu"></div><div class="row between sec-h"><h2 class="h2">ประเมินหน้าร้าน</h2></div><div id="body">' + loading() + '</div><div id="tline"></div></div>';
    wireHeader();
    followUpCard(b.code, $('#fu'), $('#tline'));
    api({ action: 'audits', branch: b.code, limit: 50 }).then(function (j) {
      var list = j.audits || [];
      if (!list.length) {
        $('#body').innerHTML = '<div class="card"><h2 class="h2">ยังไม่มีผลประเมินหน้าร้าน</h2><p class="muted" style="margin:6px 0 0">เมื่อ AM ประเมินสาขานี้แล้ว ผลจะแสดงที่นี่</p></div>';
        if (u.role === 'ASM') { var bx = document.createElement('div'); bx.style.marginTop = '12px'; $('#body').appendChild(bx); bmActivityCard(b.code, bx); }
        return;
      }
      var a = list[0];
      var fails = String(a.failed_items || '').split(' | ').filter(Boolean);
      $('#body').innerHTML =
        '<div class="card dark"><div class="row between"><span class="muted small">ผลประเมินล่าสุด · ' + fmtDate(a.saved_at) + '</span></div>' +
        '<div class="row" style="align-items:baseline;gap:12px;margin-top:4px"><span style="font-size:40px;font-weight:700;color:' + (Number(a.total_pct) >= PASS_LINE ? '#8FB2FF' : '#FF9B5C') + '">' + a.total_pct + '%</span>' +
        '<span class="small muted">ผ่าน ' + a.pass_count + ' · ไม่ผ่าน ' + a.fail_count + ' ข้อ</span></div>' +
        sectionBars(a, true) + '</div>' +
        '<div class="grid-ipad-2" style="margin-top:12px">' +
        '<div class="card"><h2 class="h2">ต้องแก้ไข (' + fails.length + ')</h2>' +
        (fails.length ? '<ul style="margin:8px 0 0;padding-left:20px">' + fails.map(function (f) { return '<li class="small" style="margin:4px 0">' + esc(f) + '</li>'; }).join('') + '</ul>' : '<p class="small good" style="margin:8px 0 0">ผ่านทุกข้อ</p>') + '</div>' +
        '<div class="card"><h2 class="h2">โน้ตจาก AM</h2><p class="small" style="margin:8px 0 0;white-space:pre-wrap">' + (a.note ? esc(a.note) : '<span class="muted">–</span>') + '</p>' +
        (a.staff_name ? '<p class="small muted" style="margin:10px 0 0">ประเมินพนักงาน: ' + esc(a.staff_name) + ' · ' + esc(a.staff_position) + ' (' + (a.staff_pct === '' ? '–' : a.staff_pct + '%') + ')</p>' : '') + '</div></div>' +
        '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">ประวัติการประเมิน</h2><span class="small muted">' + list.length + ' ครั้ง</span></div>' +
        '<div class="list">' + list.map(function (x) {
          return '<a href="#/audit/' + esc(x.audit_id) + '"><span style="flex:1;min-width:0"><span style="display:block;font-weight:600">' + fmtDate(x.saved_at) + '</span>' +
            '<span class="small muted ellipsis" style="display:block">โดย ASM' + (scopeLabel(x) ? ' · ' + scopeLabel(x) : '') + (x.staff_name ? ' · Staff: ' + esc(x.staff_name) : '') + '</span></span>' +
            '<span class="score ' + pctColor(x.total_pct) + '">' + x.total_pct + '%</span></a>';
        }).join('') + '</div>';
      store('mp_audits_' + b.code, list);
      if (u.role === 'ASM') { var box = document.createElement('div'); box.style.marginTop = '12px'; $('#body').appendChild(box); bmActivityCard(b.code, box); }
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  // ระบุหมวดที่ประเมิน ถ้าบันทึกไม่ครบ 3 หมวด
  function scopeLabel(a) {
    var on = [['Store', a.store_pct], ['Merchandise', a.merch_pct], ['Staff', a.staff_pct]].filter(function (x) { return x[1] !== '' && x[1] != null; }).map(function (x) { return x[0]; });
    return on.length && on.length < 3 ? 'เฉพาะ ' + on.join(' + ') : '';
  }
  function sectionBars(a, dark) {
    var rows = [['Store', a.store_pct], ['Merchandise', a.merch_pct], ['Staff', a.staff_pct]];
    return '<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px">' + rows.map(function (r) {
      var p = r[1] === '' || r[1] == null ? null : Number(r[1]);
      return '<div class="row"><span class="small" style="width:96px">' + r[0] + '</span><div class="bar"' + (dark ? ' style="background:#333844"' : '') + '><i class="' + (p != null && p < PASS_LINE ? 'low' : '') + '" style="width:' + (p || 0) + '%"></i></div>' +
        '<span class="small" style="width:44px;text-align:right;font-weight:700">' + (p == null ? '–' : p + '%') + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---------------- audit detail (แบ่ง Store · Staff · BM) ---------------- */
  function viewAuditDetail(id) {
    app.innerHTML = '<div class="wrap">' + header('ผลประเมินหน้าร้าน', 'รายละเอียด', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    var u = user();
    var params = { action: 'audits', limit: 500 };
    if (u.role !== 'ASM') params.branch = u.branch;
    api(params).then(function (j) {
      var all = j.audits || [];
      var a = all.filter(function (x) { return String(x.audit_id) === String(id); })[0];
      if (!a) { $('#body').innerHTML = '<div class="alert">ไม่พบผลประเมินนี้</div>'; return; }
      return api({ action: 'evals', branch: a.branch_code, limit: 24 }).catch(function () { return { evals: [] }; }).then(function (ej) {
        var mk = monthKey(a.saved_at);
        // ใช้ผลประเมิน BM เดือนเดียวกันก่อน ถ้าไม่มีใช้ครั้งล่าสุดก่อนหน้านั้น
        var EV = ej.evals || [];
        var e = EV.filter(function (x) { return String(x.period) === mk; })[0] || EV.filter(function (x) { return String(x.period) <= mk; })[0] || null;
        render_(a, all.filter(function (x) { return String(x.branch_code) === String(a.branch_code); }), e);
      });
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });

    function render_(a, hist, e) {
      var b = branch(a.branch_code) || { code: a.branch_code, name: a.branch_name || '' };
      var top = app.querySelector('.top');
      if (top) { top.querySelector('.eyebrow').textContent = 'สาขา ' + b.code + ' · ประเมิน ' + fmtDate(a.audit_time || a.saved_at) + ' โดย ASM'; top.querySelector('.h1').textContent = b.name.replace(/^Studio ?7-?/, ''); }
      var P = { store: auditPart(a, 'store'), staff: auditPart(a, 'staff'), bm: evalPart(e) };
      var photos = []; try { photos = JSON.parse(a.photos_json || '[]') || []; } catch (er) {}
      var used = {};

      // กล่องสี 3 ส่วน
      var html = '<div class="grid3">' + PARTS.map(function (p) {
        var x = P[p[0]];
        return '<div class="tl-box ' + (x.lv || 'n') + '"><span class="small">' + p[1] + '</span><b>' + (x.pct == null ? '–' : p[0] === 'bm' ? esc(x.grade) : x.pct + '%') + '</b>' +
          '<span class="tiny">' + (x.lv ? TL_NAME[x.lv] + (p[0] === 'bm' ? ' · ' + x.pct : '') : 'ยังไม่ประเมิน') + '</span></div>';
      }).join('') + '</div>';

      // สิ่งที่ต้องปรับก่อน: ข้อหลักที่ไม่ผ่าน → ข้ออื่นในส่วนที่แดง → หมวด BM ที่ยังไม่ผ่าน (ไม่เกิน 3)
      var todo = [];
      ['staff', 'store'].forEach(function (p) { P[p].fails.forEach(function (f) { if (f.must) todo.push((p === 'store' ? 'Store' : 'Staff') + ' · ' + f.t); }); });
      ['staff', 'store'].forEach(function (p) { if (P[p].lv === 'r') P[p].fails.forEach(function (f) { if (!f.must) todo.push((p === 'store' ? 'Store' : 'Staff') + ' · ' + f.t); }); });
      if (P.bm.lv && P.bm.lv !== 'g') P.bm.weak.forEach(function (w) { todo.push('BM · ' + w.name + ' (ผ่าน ' + w.p + '/' + w.n + ')'); });
      todo = todo.filter(function (t, i) { return todo.indexOf(t) === i; }).slice(0, 3);
      html += todo.length ?
        '<div class="card tl-todo" style="margin-top:12px"><h2 class="h2">สิ่งที่สาขานี้ต้องปรับก่อน</h2><ol class="small" style="margin:8px 0 0;padding-left:20px">' + todo.map(function (t) { return '<li style="margin:4px 0">' + esc(t) + '</li>'; }).join('') + '</ol></div>' :
        '<div class="card" style="margin-top:12px"><h2 class="h2 good">ผ่านทุกส่วนที่ประเมิน</h2><p class="small muted" style="margin:6px 0 0">รักษามาตรฐานนี้ไว้</p></div>';

      // Store · Staff
      ['store', 'staff'].forEach(function (p) {
        var x = P[p], name = p === 'store' ? 'Store' : 'Staff';
        html += '<div class="card" style="margin-top:12px"><div class="row between"><h2 class="h2">' + name + '</h2>' +
          (x.lv ? tl(x.lv, x.pct + '% · ไม่ผ่าน ' + x.fails.length + '/' + (x.fails.length + x.pass.length), 'wide') : '') + '</div>';
        if (!x.lv) { html += '<p class="small muted" style="margin:6px 0 0">ไม่ได้ประเมินส่วนนี้ในครั้งนี้</p></div>'; return; }
        html += '<div class="tiny muted" style="margin-top:2px">' + (p === 'store' ?
          PART_SECS.store.map(function (sid) { var q = x.per[sid] || { p: 0, n: 0 }; return (sid === 'store' ? 'ร้าน ' : 'สินค้า ') + (q.n ? q.p + '/' + q.n : '–'); }).join(' · ') :
          (a.staff_name ? 'ประเมิน: ' + esc(a.staff_name) + ' · ' + esc(a.staff_position) : '')) + '</div>';
        x.fails.forEach(function (f) {
          var pics = photos.filter(function (ph, i) { var hit = ph.caption === f.sec + ': ' + f.t; if (hit) used[i] = 1; return hit; });
          html += '<div class="tl-item"><span class="x" aria-hidden="true">✕</span><span style="flex:1;min-width:0">' + esc(f.t) +
            (f.must ? ' <span class="chip orange">ข้อหลัก</span>' : '') + (p === 'store' ? ' <span class="tiny muted">· ' + esc(f.sec) + '</span>' : '') +
            (f.note ? '<div class="small muted" style="margin-top:2px">หมายเหตุ: ' + esc(f.note) + '</div>' : '') +
            (pics.length ? '<div class="thumbs view" style="margin-top:6px">' + pics.map(function (ph) { return '<a class="thumb" href="' + esc(String(ph.url).replace('sz=w1600', 'sz=w2400')) + '" target="_blank" rel="noopener"><img src="' + esc(ph.url) + '" alt="' + esc(ph.caption) + '" loading="lazy"></a>'; }).join('') + '</div>' : '') +
            '</span></div>';
        });
        if (x.pass.length) html += '<details class="tl-pass"><summary class="small">ดูข้อที่ผ่าน ' + x.pass.length + ' ข้อ</summary>' +
          x.pass.map(function (f) { return '<div class="tl-item"><span class="ok" aria-hidden="true">✓</span><span style="flex:1">' + esc(f.t) + (f.note ? '<div class="small muted">หมายเหตุ: ' + esc(f.note) + '</div>' : '') + '</span></div>'; }).join('') + '</details>';
        html += '</div>';
      });

      // BM
      html += '<div class="card" style="margin-top:12px"><div class="row between"><h2 class="h2">BM</h2>' + (P.bm.lv ? tl(P.bm.lv, 'เกรด ' + esc(P.bm.grade) + ' · ' + P.bm.pct, 'wide') : '') + '</div>';
      if (!e) {
        html += '<p class="small muted" style="margin:6px 0 0">ยังไม่มีผลประเมิน BM ของสาขานี้</p>' +
          (u.role === 'ASM' ? '<a class="btn ghost small" style="margin-top:10px" href="#/bmeval/new">ประเมิน BM</a>' : '');
      } else {
        html += '<div class="tiny muted" style="margin-top:2px">จากผลประเมิน BM ' + esc(monthLabel(String(e.period))) + (e.bm_name ? ' · ' + esc(e.bm_name) : '') + '</div>' +
          P.bm.weak.map(function (w) { return '<div class="tl-item"><span class="x" aria-hidden="true">✕</span><span style="flex:1">' + esc(w.name) + '</span><span class="small muted">ผ่าน ' + w.p + '/' + w.n + '</span></div>'; }).join('') +
          P.bm.strong.map(function (w) { return '<div class="tl-item"><span class="ok" aria-hidden="true">✓</span><span style="flex:1">' + esc(w.name) + '</span><span class="small muted">ผ่าน ' + w.p + '/' + w.n + '</span></div>'; }).join('') +
          '<a class="small" style="display:block;margin-top:10px" href="#/bmeval/' + esc(e.eval_id) + '">เปิดผลประเมิน BM เต็ม ›</a>';
      }
      html += '</div>';

      if (canEdit(monthKey(a.saved_at))) html += '<a class="btn ghost" style="margin-top:12px" href="#/audit/edit/' + esc(a.audit_id) + '">แก้ไขผลประเมินนี้</a>';
      else if (u.role === 'ASM') html += '<p class="tiny muted" style="margin:10px 4px 0">ผลประเมินเดือนที่ผ่านมาแล้วแก้ไขไม่ได้</p>';
      if (a.edited_at) html += '<p class="tiny muted" style="margin:6px 4px 0">แก้ไขล่าสุด ' + esc(fmtDate(a.edited_at)) + '</p>';
      if (a.note) html += '<div class="card" style="margin-top:12px"><h2 class="h2">โน้ตจาก AM</h2><p class="small" style="margin:8px 0 0;white-space:pre-wrap">' + esc(a.note) + '</p></div>';
      var rest = photos.filter(function (ph, i) { return !used[i]; });
      if (rest.length) html += photosView(JSON.stringify(rest));
      html += sketchView(a.sketch_url);

      // ประวัติการประเมินของสาขานี้
      if (hist.length > 1) {
        html += '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">ประวัติการประเมิน</h2><span class="small muted">' + hist.length + ' ครั้ง · Store / Staff</span></div>' +
          '<div class="list">' + hist.map(function (x) {
            var s = auditPart(x, 'store'), f = auditPart(x, 'staff'), cur = String(x.audit_id) === String(a.audit_id);
            return '<a href="#/audit/' + esc(x.audit_id) + '"' + (cur ? ' style="background:var(--blue-soft)"' : '') + '><span style="flex:1;min-width:0;font-weight:600">' + fmtDate(x.saved_at) + (cur ? ' <span class="tiny muted">· กำลังดู</span>' : '') + '</span>' +
              tl(s.lv, s.pct == null ? '–' : s.pct) + tl(f.lv, f.pct == null ? '–' : f.pct) + '</a>';
          }).join('') + '</div>';
      }
      $('#body').innerHTML = html;
    }
  }

  /* ---------------- audit form (ASM) ---------------- */
  function viewAuditForm(editId) {
    var u = user();
    var draft = editId ? {} : (store('mp_draft') || {});
    var ed = editId ? { id: editId, loaded: false, err: '', a: null, photoN: 0 } : null;
    var sk = { url: '', strokes: [] }, ph = { list: [], busy: 0 };
    var st = { branch: draft.branch || '', sec: 0, marks: draft.marks || {}, notes: draft.notes || {}, position: draft.position || '', staffId: draft.staffId || '', note: draft.note || '', staff: [], startedAt: draft.startedAt || new Date().toISOString(), saving: false };
    function saveDraft() { if (ed) return; store('mp_draft', { branch: st.branch, marks: st.marks, notes: st.notes, position: st.position, staffId: st.staffId, note: st.note, startedAt: st.startedAt }); }

    function stats() {
      var per = SECTIONS.map(function (s, si) {
        var p = 0, f = 0;
        s.items.forEach(function (t, i) { if (t == null) return; var v = st.marks[si + '-' + i]; if (v === 'pass') p++; else if (v === 'fail') f++; });
        return { p: p, f: f, done: p + f, n: liveCount(s), pct: p + f ? Math.round(p / (p + f) * 100) : null };
      });
      var P = per.reduce(function (a, s) { return a + s.p; }, 0), F = per.reduce(function (a, s) { return a + s.f; }, 0);
      return { per: per, P: P, F: F, total: P + F ? Math.round(P / (P + F) * 100) : null, all: per.every(function (s) { return s.done === s.n; }) };
    }

    function loadStaff() {
      st.staff = [];
      if (!st.branch) return;
      st.staffErr = ''; st.staffLoading = true;
      api({ action: 'staff', branch: st.branch }).then(function (j) { st.staff = j.staff || []; st.staffLoading = false; if (ed || SECTIONS[st.sec].id === 'staff') { var y = window.scrollY; draw(); window.scrollTo(0, y); } })
        .catch(function (e) { st.staffLoading = false; st.staffErr = (e && e.message) || 'ไม่ทราบสาเหตุ'; toast('โหลดรายชื่อพนักงานไม่ได้: ' + st.staffErr); if (SECTIONS[st.sec].id === 'staff') draw(); });
    }

    function draw() {
      var S = stats(), sec = SECTIONS[st.sec], last = st.sec === SECTIONS.length - 1;
      var b = branch(st.branch);
      var staffOpts = st.staff.filter(function (m) { return m.position === st.position; });
      var who = staffOpts.filter(function (m) { return m.id === st.staffId; })[0];
      var whoOk = !!who;
      if (ed && !ed.loaded) {
        app.innerHTML = '<div class="wrap">' + header('ASM · ' + u.name, 'แก้ไขผลประเมินหน้าร้าน', true) + (ed.err ? '<div class="alert">' + esc(ed.err) + '</div>' : loading()) + '</div>';
        wireHeader(); return;
      }
      var html = '<div class="wrap">' + header('ASM · ' + u.name, ed ? 'แก้ไขผลประเมินหน้าร้าน' : 'แบบประเมินหน้าร้าน', true) +
        (ed ? '<div class="alert" style="background:var(--blue-soft);color:var(--blue-text);margin-bottom:10px">กำลังแก้ไขผลประเมินวันที่ ' + esc(fmtDate(ed.a.audit_time || ed.a.saved_at)) + ' · รูปเดิม ' + ed.photoN + ' รูปจะเก็บไว้ เพิ่มรูปใหม่ได้ · ถ้าวาดภาพใหม่จะแทนภาพเดิม</div>' : '') +
        '<div class="field"><label for="br">สาขา</label><select id="br" class="input"' + (ed ? ' disabled' : '') + '><option value="">— เลือกสาขา —</option>' +
        BRANCHES.map(function (x) { return '<option value="' + x.code + '"' + (x.code === st.branch ? ' selected' : '') + '>ID' + x.code + ' : ' + esc(x.name) + '</option>'; }).join('') + '</select>' +
        (b ? '<div class="row" style="gap:6px"><span class="chip blue">Channel ' + esc(b.channel) + '</span><span class="chip">จังหวัด' + esc(b.prov) + '</span></div>' : '') + '</div>' +
        '<div class="card dark row between" style="margin-top:10px;padding:10px 14px"><span class="small muted">วันที่ประเมิน</span><span id="clock" style="font-weight:600;font-variant-numeric:tabular-nums"></span></div>' +
        '<div class="tabs" style="margin-top:12px">' + SECTIONS.map(function (s, i) {
          var cls = i === st.sec ? 'on' : (S.per[i].done === S.per[i].n ? 'done' : '');
          return '<button class="tab ' + cls + '" data-tab="' + i + '" aria-pressed="' + (i === st.sec) + '"><b>' + s.name + '</b><span>' + S.per[i].done + '/' + S.per[i].n + ' ข้อ</span></button>';
        }).join('') + '</div>';

      if (sec.id === 'staff') {
        html += '<div class="card" style="margin-top:12px;border:2px solid ' + (whoOk ? '#1E5BD8' : '#F0A066') + '"><div class="label-strong" style="margin-bottom:8px">พนักงานที่ประเมิน</div>' +
          '<div class="choices">' + POSITIONS.map(function (p) { return '<button class="choice' + (p === st.position ? ' on' : '') + '" data-pos="' + esc(p) + '" aria-pressed="' + (p === st.position) + '">' + esc(p) + '</button>'; }).join('') + '</div>' +
          '<div class="field" style="margin-top:10px"><label for="emp">ชื่อพนักงาน</label><select id="emp" class="input">' +
          '<option value="">' + (!st.branch ? '— เลือกสาขาด้านบนก่อน —' : st.staffLoading ? 'กำลังโหลดรายชื่อ…' : st.staffErr ? '— โหลดรายชื่อไม่ได้ —' : !st.position ? '— เลือกตำแหน่งก่อน —' : staffOpts.length ? '— เลือกชื่อ (' + staffOpts.length + ' คน) —' : '— สาขานี้ไม่มีตำแหน่งนี้ —') + '</option>' +
          staffOpts.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === st.staffId ? ' selected' : '') + '>' + esc(m.id) + ' · ' + esc(m.name) + '</option>'; }).join('') + '</select></div>' +
          (st.staffErr ? '<div class="alert" style="margin-top:8px">โหลดรายชื่อไม่ได้: ' + esc(st.staffErr) + '</div><button class="btn ghost small" id="retryStaff" style="margin-top:8px">ลองโหลดใหม่</button>' : '') +
          '<div class="small ' + (whoOk ? 'good' : 'bad') + '" style="margin-top:6px">' + (whoOk ? 'ประเมิน: ' + esc(who.name) + ' · ' + esc(st.position) : 'เลือกตำแหน่งและชื่อพนักงานก่อนประเมินหมวดนี้') + '</div></div>';
      }

      html += '<p class="small muted" style="margin:12px 4px 8px">' + esc(sec.hint) + '</p>';
      var no = 0;
      sec.items.forEach(function (t, i) {
        if (t == null) return;
        no++;
        var k = st.sec + '-' + i, v = st.marks[k];
        html += '<div class="item ' + (v || '') + '"><div class="q"><span class="n">' + no + '</span><span>' + esc(t) + '</span></div>' +
          '<div class="pf"><button data-mark="' + k + '" data-v="pass" class="' + (v === 'pass' ? 'on-pass' : '') + '" aria-pressed="' + (v === 'pass') + '">ผ่าน</button>' +
          '<button data-mark="' + k + '" data-v="fail" class="' + (v === 'fail' ? 'on-fail' : '') + '" aria-pressed="' + (v === 'fail') + '">ไม่ผ่าน</button></div>' +
          (v === 'fail' ? '<input class="input note" data-note="' + k + '" placeholder="พบอะไร (ไม่บังคับ)" aria-label="หมายเหตุข้อ ' + no + '" value="' + esc(st.notes[k] || '') + '">' + itemPhotoBtn(ph, sec.name + ': ' + t) : '') + '</div>';
      });
      html += '<button class="btn ghost" id="allpass" style="margin-top:10px;border-style:dashed;font-size:14px">ติ๊ก "ผ่าน" ข้อที่เหลือในหมวดนี้ทั้งหมด</button>';

      html += '<div class="card" style="margin-top:14px"><div class="row between"><b>คะแนนรวม</b><span style="font-size:28px;font-weight:700" class="' + pctColor(S.total) + '">' + (S.total == null ? '–' : S.total + '%') + '</span></div>' +
        sectionBars({ store_pct: S.per[0].pct == null ? '' : S.per[0].pct, merch_pct: S.per[1].pct == null ? '' : S.per[1].pct, staff_pct: S.per[2].pct == null ? '' : S.per[2].pct }) +
        '<p class="tiny muted" style="margin:8px 0 0">คิดจากข้อที่ผ่าน ÷ ข้อที่ประเมิน · เกณฑ์ผ่าน ' + PASS_LINE + '%</p></div>';
      html += '<div class="field" style="margin-top:12px"><label for="note">โน้ตเพิ่มเติม</label><textarea id="note" class="input" placeholder="เช่น สิ่งที่ทำได้ดี สิ่งที่ต้องแก้ หรือสิ่งที่ตกลงกับ BM">' + esc(st.note) + '</textarea><span class="tiny muted">ไม่บังคับ · BM เห็นในหน้าสาขา · เขียนด้วย Pencil ลงช่องนี้ได้เลย (Scribble)</span></div>' +
        '<div class="field" style="margin-top:12px"><label>รูปภาพ (ไม่บังคับ)</label>' + photoBlock(ph) + '<span class="tiny muted">ถ่ายรูปหรือเลือกจากคลังภาพ ได้สูงสุด ' + MAX_PHOTOS + ' รูป · รูปที่แนบในข้อที่ไม่ผ่านจะรวมอยู่ที่นี่ด้วย</span></div>' +
        '<div class="field" style="margin-top:12px"><label>ภาพเขียนด้วยมือ (ไม่บังคับ)</label>' + sketchBlock(sk) + '</div>';

      var remain = S.per.reduce(function (a, s) { return a + s.n - s.done; }, 0);
      // บันทึกได้ทุกแท็บ: ต้องมีอย่างน้อย 1 หมวดที่ทำครบ และหมวดที่เริ่มทำแล้วต้องทำให้ครบ
      var doneSecs = S.per.map(function (x, i) { return x.done === x.n ? SECTIONS[i].name : null; }).filter(Boolean);
      var partial = S.per.map(function (x, i) { return x.done > 0 && x.done < x.n ? SECTIONS[i].name + ' (เหลือ ' + (x.n - x.done) + ' ข้อ)' : null; }).filter(Boolean);
      var staffDone = S.per[2].done === S.per[2].n;
      var label, ready = false;
      if (!st.branch) label = 'เลือกสาขาก่อนบันทึก';
      else if (!doneSecs.length) label = 'ทำให้ครบอย่างน้อย 1 หมวดก่อนบันทึก';
      else if (partial.length) label = 'ทำให้ครบ: ' + partial.join(', ');
      else if (staffDone && !whoOk) label = 'เลือกพนักงานในหมวด Staff ก่อน';
      else { label = 'บันทึก' + (doneSecs.length === SECTIONS.length ? 'ผลประเมิน' : ' ' + doneSecs.join(' + ')) + (ph.list.length ? ' + รูป ' + ph.list.length : ''); ready = true; }
      html += '</div><div class="bottombar"><div class="inner">' +
        (!last ? '<button class="btn ghost" id="next" style="flex:0 0 auto;width:auto;padding:0 14px">ต่อไป ›</button>' : '') +
        '<button class="btn" id="save"' + (ready && !st.saving ? '' : ' disabled') + ' style="flex:1">' + (st.saving ? 'กำลังบันทึก…' : esc(label)) + '</button></div></div>';
      app.innerHTML = html;
      wireHeader();
      tick();

      $('#br').onchange = function (e) { st.branch = e.target.value; st.staffId = ''; saveDraft(); loadStaff(); draw(); };
      app.querySelectorAll('[data-tab]').forEach(function (el) { el.onclick = function () { st.sec = Number(el.getAttribute('data-tab')); draw(); window.scrollTo(0, 0); }; });
      app.querySelectorAll('[data-pos]').forEach(function (el) { el.onclick = function () { st.position = el.getAttribute('data-pos'); st.staffId = ''; saveDraft(); draw(); }; });
      var rs = $('#retryStaff'); if (rs) rs.onclick = function () { loadStaff(); draw(); };
      var emp = $('#emp'); if (emp) emp.onchange = function (e) { st.staffId = e.target.value; saveDraft(); draw(); };
      app.querySelectorAll('[data-mark]').forEach(function (el) {
        el.onclick = function () {
          var k = el.getAttribute('data-mark'), v = el.getAttribute('data-v');
          st.marks[k] = st.marks[k] === v ? undefined : v; saveDraft();
          var y = window.scrollY; draw(); window.scrollTo(0, y);
        };
      });
      app.querySelectorAll('[data-note]').forEach(function (el) { el.oninput = function () { st.notes[el.getAttribute('data-note')] = el.value; saveDraft(); }; });
      $('#note').oninput = function (e) { st.note = e.target.value; saveDraft(); };
      wireSketch(sk, function () { var y = window.scrollY; draw(); window.scrollTo(0, y); });
      wirePhotos(ph, function () { var y = window.scrollY; draw(); window.scrollTo(0, y); });
      $('#allpass').onclick = function () { sec.items.forEach(function (t, i) { if (t == null) return; var k = st.sec + '-' + i; if (!st.marks[k]) st.marks[k] = 'pass'; }); saveDraft(); var y = window.scrollY; draw(); window.scrollTo(0, y); };
      var nx = $('#next'); if (nx) nx.onclick = function () { st.sec++; draw(); window.scrollTo(0, 0); };
      $('#save').onclick = function () {
        if (!ready || st.saving) return;
        if (ph.busy) { toast('รอเตรียมรูปสักครู่'); return; }
        submit(S, staffDone ? who : null);
      };
    }

    function tick() {
      var c = document.getElementById('clock'); if (!c) return;
      if (ed) { if (ed.a) c.textContent = fmtDate(ed.a.audit_time || ed.a.saved_at); return; }
      var n = nowParts(); c.textContent = n.date + ' · ' + n.time;
    }
    timers.push(setInterval(tick, 1000));

    function submit(S, who) {
      st.saving = true; draw();
      var answers = {}, failed = [];
      SECTIONS.forEach(function (s, si) {
        s.items.forEach(function (t, i) {
          if (t == null) return;
          var k = si + '-' + i, v = st.marks[k];
          if (v) answers[s.id + '-' + i] = { v: v, note: st.notes[k] || '' };
          if (v === 'fail') failed.push(s.name + ': ' + t + (st.notes[k] ? ' (' + st.notes[k] + ')' : ''));
        });
      });
      var audit = {
        id: ed ? ed.id : undefined,
        branch: st.branch, auditTime: ed ? (ed.a.audit_time || '') : new Date().toISOString(), auditorId: u.id, auditorName: u.name,
        staffPosition: who ? st.position : '', staffId: who ? who.id : '', staffName: who ? who.name : '',
        storePct: S.per[0].pct == null ? '' : S.per[0].pct, merchPct: S.per[1].pct == null ? '' : S.per[1].pct, staffPct: S.per[2].pct == null ? '' : S.per[2].pct, totalPct: S.total,
        passCount: S.P, failCount: S.F, failedItems: failed, note: st.note, answers: answers, sketch: sk.url, photos: photosPayload(ph)
      };
      api({ action: ed ? 'updateAudit' : 'saveAudit', audit: audit }, true).then(function () {
        if (ed) { toast('แก้ไขผลประเมินแล้ว'); go('#/audit/' + ed.id); return; }
        store('mp_draft', null); toast('บันทึกผลประเมินแล้ว'); go('#/branch/' + st.branch);
      }).catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
    }

    if (ed) {
      draw();
      api({ action: 'audits', limit: 500 }).then(function (j) {
        var a = (j.audits || []).filter(function (x) { return String(x.audit_id) === String(ed.id); })[0];
        if (!a) { ed.err = 'ไม่พบผลประเมินนี้'; draw(); return; }
        if (!canEdit(monthKey(a.saved_at))) { ed.err = 'แก้ไขได้เฉพาะผลประเมินของเดือนปัจจุบัน'; draw(); return; }
        var ans = {}; try { ans = JSON.parse(a.answers_json || '{}'); } catch (er) {}
        SECTIONS.forEach(function (sx, si) { sx.items.forEach(function (t, i) { var r = ans[sx.id + '-' + i]; if (t != null && r && r.v) { st.marks[si + '-' + i] = r.v; if (r.note) st.notes[si + '-' + i] = r.note; } }); });
        try { ed.photoN = (JSON.parse(a.photos_json || '[]') || []).length; } catch (er) {}
        st.branch = String(a.branch_code); st.position = a.staff_position || ''; st.staffId = String(a.staff_id || ''); st.note = a.note || '';
        ed.a = a; ed.loaded = true;
        loadStaff(); draw();
      }).catch(function (e) { ed.err = 'โหลดข้อมูลไม่ได้: ' + e.message; draw(); });
      return;
    }
    loadStaff();
    draw();
  }

  /* =====================================================================
     v2 · ผลประเมินหน้าร้าน (AM) + เครื่องมือ BM
     ===================================================================== */
  var C = window.MP_CONTENT || {};
  var LOG_TYPES = { score: 'ประเมินพนักงาน', spot: 'Spot-check', demo: 'Demo Product', roleplay: 'Role-play' };

  function monthKey(d) { d = new Date(d); return isNaN(d) ? '' : d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function monthLabel(k) { if (k === 'all') return 'ทั้งหมด'; var p = k.split('-'); return new Date(Number(p[0]), Number(p[1]) - 1, 1).toLocaleDateString('th-TH', { month: 'long', year: 'numeric' }); }
  function isToday(d) { d = new Date(d); var n = new Date(); return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate(); }
  function avgOf(arr) { var v = arr.filter(function (x) { return x !== '' && x != null && !isNaN(Number(x)); }).map(Number); return v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : null; }
  function pctTxt(p) { return p == null ? '–' : p + '%'; }
  function firstName(n) { return String(n || '').split(' ')[0]; }

  var teamCache = {};
  function loadTeam(code) {
    if (teamCache[code]) return Promise.resolve(teamCache[code]);
    return api({ action: 'staff', branch: code, scope: 'team' }).then(function (j) { teamCache[code] = j.staff || []; return teamCache[code]; });
  }
  function saveLog(log) {
    var u = user();
    log.bmId = u.id; log.bmName = u.role === 'ASM' ? 'ASM' : u.name; log.branch = log.branch || u.branch;
    return api({ action: 'saveLog', log: log }, true);
  }

  function bar(p, dark) {
    return '<div class="bar"' + (dark ? ' style="background:#333844"' : '') + '><i class="' + (p != null && p < PASS_LINE ? 'low' : '') + '" style="width:' + (p || 0) + '%"></i></div>';
  }
  function staffSelect(id, team, sel, filterFn, placeholder) {
    var list = filterFn ? team.filter(filterFn) : team;
    return '<select id="' + id + '" class="input"><option value="">' + esc(placeholder || '— เลือกพนักงาน (' + list.length + ' คน) —') + '</option>' +
      list.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === sel ? ' selected' : '') + '>' + esc(m.name) + ' · ' + esc(m.position) + '</option>'; }).join('') + '</select>';
  }

  /* ---------------- AM · รายงาน Store · Staff · BM ---------------- */
  function viewResults() {
    var st = { month: 'all', tab: 'all', open: '', audits: null, evals: null, logs: null, view: store('mp_rep_view') || 'branch' }, RV = [['branch', 'สาขา'], ['skill', 'Skill'], ['coach', 'Coaching'], ['level', 'Level Up']];
    app.innerHTML = '<div class="wrap">' + header('ASM · 17 สาขา', 'รายงาน') + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadZone(), api({ action: 'logs', limit: 3000 }).catch(function () { return { logs: [] }; })])
      .then(function (r) { st.audits = r[0].audits; st.evals = r[0].evals; st.logs = r[1].logs || []; draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });

    function pickView(v) { st.view = v; store('mp_rep_view', v); draw(); }
    function draw() {
      if (st.view !== 'branch') {
        if (!st.groups) st.groups = zoneGroups(st.logs);
        $('#body').innerHTML = repSeg(st.view, RV) + repBody(st.view, st.logs, st.groups, false) + (st.view === 'level' ? repBmZone(st.evals, st.groups, st.logs) : '');
        wireRep(pickView); return;
      }
      var months = {}; months[monthKey(new Date())] = 1;
      st.audits.forEach(function (a) { months[monthKey(a.saved_at)] = 1; });
      st.evals.forEach(function (e) { if (/^\d{4}-\d{2}$/.test(String(e.period))) months[e.period] = 1; });
      var mlist = Object.keys(months).filter(Boolean).sort().reverse();
      var rows = zoneStatus(st.audits, st.evals, st.month);
      var auditedN = rows.filter(function (r) { return r.a; }).length, evalN = rows.filter(function (r) { return r.e; }).length;

      var html = repSeg(st.view, RV) +
        '<p class="small muted" style="margin:10px 4px 0">Store · Staff · BM · ผลประเมินล่าสุดของแต่ละสาขา</p>' +
        '<div class="seg tl-tabs" style="margin-top:10px">' + [['all', 'ภาพรวม']].concat(PARTS).map(function (t) {
          return '<button class="choice' + (st.tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '" aria-pressed="' + (st.tab === t[0]) + '">' + t[1] + '</button>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin:8px 4px 0">ประเมินหน้าร้านแล้ว ' + auditedN + '/17 สาขา · ประเมิน BM แล้ว ' + evalN + '/17 สาขา</p>';

      if (st.tab === 'all') {
        html += '<div class="grid3" style="margin-top:10px">' + PARTS.map(function (p) {
          var c = tlCount(rows, p[0]);
          return '<button class="card tl-card" data-tab="' + p[0] + '"><b>' + p[1] + '</b><span class="tiny muted">' + p[2] + '</span>' +
            '<span class="row" style="gap:4px;margin-top:6px">' + tl('g', c.g, 'sm') + tl('y', c.y, 'sm') + tl('r', c.r, 'sm') + '</span></button>';
        }).join('') + '</div>' + tlLegend() +
          '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">รายสาขา</h2><span class="small muted">แตะเพื่อดูว่าต้องปรับเรื่องไหน</span></div>' +
          '<div class="list tl-list">' + tlHead() + rows.map(rowHtml).join('') + '</div>' +
          '<div style="margin-top:14px">' + topFailsCard(topFails(rows), 'ข้อที่ไม่ผ่านบ่อยที่สุด') + '</div>';
      } else {
        var p = st.tab, pn = PARTS.filter(function (x) { return x[0] === p; })[0];
        var groups = { r: [], y: [], g: [], n: [] };
        rows.forEach(function (r) { groups[r[p].lv || 'n'].push(r); });
        ['r', 'y', 'g'].forEach(function (k) { groups[k].sort(function (a, b) { return a[p].pct - b[p].pct; }); });
        html += '<div class="tl-piles" style="margin-top:10px">' + ['r', 'y', 'g'].map(function (k) {
          return '<div class="tl-pile ' + k + '"><b>' + TL_NAME[k] + ' · ' + groups[k].length + ' สาขา</b>' +
            (groups[k].length ? groups[k].map(function (r) {
              return '<a href="' + (r.a || r.e ? '#' : '#/branch/' + r.b.code) + '" data-open="' + r.b.code + '"><span>' + r.b.code + ' ' + shortName(r.b) + '</span><b>' + (p === 'bm' ? esc(r.bm.grade) + ' · ' : '') + r[p].pct + (p === 'bm' ? '' : '%') + '</b></a>';
            }).join('') : '<span class="tiny" style="opacity:.7">–</span>') + '</div>';
        }).join('') + '</div>' +
          (groups.n.length ? '<p class="tiny muted" style="margin:8px 4px 0">ยังไม่ประเมิน ' + pn[1] + ': ' + groups.n.map(function (r) { return r.b.code; }).join(', ') + '</p>' : '') +
          tlLegend() +
          '<div style="margin-top:14px">' + topFailsCard(topFails(rows, p), p === 'bm' ? 'หมวดที่ BM ยังไม่ผ่านบ่อยที่สุด' : 'ข้อ ' + pn[1] + ' ที่ไม่ผ่านบ่อยที่สุด') + '</div>';
        if (p !== 'bm') html += '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">รายสาขา</h2><span class="small muted">แตะเพื่อดูข้อที่ต้องปรับ</span></div>' +
          '<div class="list tl-list">' + tlHead() + rows.filter(function (r) { return r[p].lv; }).map(rowHtml).join('') + '</div>';
        if (p === 'bm') html += bmActivityTable() +
          '<div class="grid2" style="margin-top:12px"><a class="btn ghost" href="#/bmeval">ผลประเมิน BM ทั้งหมด</a><a class="btn dark" href="#/bmeval/new">ประเมิน BM</a></div>';
      }
      $('#body').innerHTML = html;
      wireRep(pickView);
      app.querySelectorAll('[data-tab]').forEach(function (el) { el.onclick = function () { st.tab = el.getAttribute('data-tab'); st.open = ''; draw(); }; });
      app.querySelectorAll('[data-open]').forEach(function (el) {
        el.onclick = function (ev) {
          var c = el.getAttribute('data-open'), r = rows.filter(function (x) { return x.b.code === c; })[0];
          if (!r || !r.done) return;
          ev.preventDefault();
          if (st.tab !== 'all' && el.closest('.tl-pile')) { st.tab = 'all'; st.open = c; draw(); var t = app.querySelector('[data-open="' + c + '"]'); if (t) t.scrollIntoView({ block: 'center' }); return; }
          var y = window.scrollY; st.open = st.open === c ? '' : c; draw(); window.scrollTo(0, y);
        };
      });

      function rowHtml(r) {
        var on = st.open === r.b.code;
        return '<a href="' + (r.done ? '#' : '#/branch/' + r.b.code) + '" data-open="' + r.b.code + '" class="' + (on ? 'on' : '') + '">' +
          '<span style="flex:1;min-width:0"><span class="ellipsis" style="display:block;font-weight:600"><span class="tl-code">' + r.b.code + '</span> ' + shortName(r.b) + (r.done ? ' <span class="tiny muted">' + (on ? '▲' : '▼') + '</span>' : '') + '</span>' +
          '<span class="small" style="display:block">' + needText(r) + '</span></span>' +
          partCell(r, 'store') + partCell(r, 'staff') + partCell(r, 'bm') + '</a>' + (on ? '<div class="tl-detail">' + detailHtml(r) + '</div>' : '');
      }
      function detailHtml(r) {
        var h = '';
        ['store', 'staff'].forEach(function (p) {
          var x = r[p]; if (!x.lv || !x.fails.length) return;
          h += '<div class="tl-sec ' + x.lv + '"><div class="small" style="font-weight:700">' + (p === 'store' ? 'Store' : 'Staff') + ' · ' + TL_NAME[x.lv] + ' ' + x.pct + '%' +
            (p === 'staff' && x.a && x.a.staff_name ? ' <span class="muted" style="font-weight:400">· ประเมิน: ' + esc(firstName(x.a.staff_name)) + ' (' + esc(x.a.staff_position) + ')</span>' : '') + '</div>' +
            x.fails.slice(0, 5).map(function (f) { return '<div class="small tl-li"><span>' + esc(f.t) + (f.note ? ' <span class="muted">(' + esc(f.note) + ')</span>' : '') + '</span>' + (f.must ? '<span class="chip orange">ข้อหลัก</span>' : '') + '</div>'; }).join('') +
            (x.fails.length > 5 ? '<div class="tiny muted">+ อีก ' + (x.fails.length - 5) + ' ข้อ</div>' : '') + '</div>';
        });
        if (r.bm.lv && r.bm.weak.length) {
          h += '<div class="tl-sec ' + r.bm.lv + '"><div class="small" style="font-weight:700">BM · ' + TL_NAME[r.bm.lv] + ' เกรด ' + esc(r.bm.grade) + ' (' + r.bm.pct + ')' +
            (r.e && r.e.bm_name ? ' <span class="muted" style="font-weight:400">· ' + esc(firstName(r.e.bm_name)) + '</span>' : '') + '</div>' +
            r.bm.weak.map(function (w) { return '<div class="small tl-li"><span>' + esc(w.name) + '</span><span class="muted">ผ่าน ' + w.p + '/' + w.n + '</span></div>'; }).join('') + '</div>';
        }
        if (!h) h = '<p class="small good" style="margin:0">ไม่มีข้อที่ไม่ผ่านในส่วนที่ประเมิน</p>';
        var miss = PARTS.filter(function (p) { return !r[p[0]].lv; }).map(function (p) { return p[1]; });
        if (miss.length) h += '<p class="tiny muted" style="margin:8px 0 0">ยังไม่เคยประเมิน ' + miss.join(', ') + '</p>';
        h += '<div class="grid2" style="margin-top:10px">' +
          (r.a ? '<a class="btn ghost small" style="width:100%" href="#/audit/' + esc(r.a.audit_id) + '">ดูผลประเมินเต็ม</a>' : '<a class="btn ghost small" style="width:100%" href="#/branch/' + r.b.code + '">หน้าสาขา</a>') +
          (r.e ? '<a class="btn ghost small" style="width:100%" href="#/bmeval/' + esc(r.e.eval_id) + '">ผลประเมิน BM</a>' : '<a class="btn ghost small" style="width:100%" href="#/bmeval/new">ประเมิน BM</a>') + '</div>';
        return h;
      }
      // กิจกรรมโค้ชของ BM ต่อสาขา (ย้ายมาจากหน้าผลประเมินเดิม)
      function bmActivityTable() {
        var cm = monthKey(new Date()), inM = function (d) { return monthKey(d) === cm; };
        var act = {};
        BRANCHES.forEach(function (b) { act[b.code] = { score: [], demo: 0 }; });
        st.logs.filter(function (l) { return inM(l.saved_at); }).forEach(function (l) {
          var a = act[l.branch_code]; if (!a) return;
          if (l.type === 'score' && l.bm_name !== 'ASM') a.score.push(l);
          if (l.type === 'demo' && Number(l.pct) === 100) a.demo++;
        });
        return '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">กิจกรรมโค้ชของ BM</h2><span class="small muted">' + esc(monthLabel(cm)) + '</span></div>' +
          '<div class="card" style="padding:0;overflow-x:auto"><table class="tbl"><thead><tr><th>สาขา</th><th>ประเมินพนักงาน</th><th>เฉลี่ย</th><th>Role-play</th><th>Demo ผ่าน</th></tr></thead><tbody>' +
          BRANCHES.map(function (b) {
            var a = act[b.code], sAvg = avgOf(a.score.map(function (l) { return l.pct; }));
            var people = {}; a.score.forEach(function (l) { people[l.staff_id] = 1; });
            var rp = a.score.filter(function (l) { return /^Role-play/.test(l.topic || ''); }).length;
            return '<tr><td><a href="#/branch/' + b.code + '"><b>' + b.code + '</b> <span class="muted">' + shortName(b) + '</span></a></td>' +
              (!a.score.length && !a.demo ? '<td colspan="4" class="small bad">ยังไม่มีบันทึก</td>' :
                '<td class="num">' + Object.keys(people).length + ' คน</td><td class="num ' + pctColor(sAvg) + '">' + pctTxt(sAvg) + '</td>' +
                '<td class="num">' + rp + ' ครั้ง</td><td class="num">' + a.demo + '</td>') + '</tr>';
          }).join('') + '</tbody></table></div>';
      }
    }
  }

  /* ---------------- AM · กิจกรรม BM ในหน้าสาขา ---------------- */
  function bmActivityCard(code, el) {
    api({ action: 'logs', branch: code, limit: 300 }).then(function (j) {
      var mk = monthKey(new Date());
      var logs = (j.logs || []).filter(function (l) { return monthKey(l.saved_at) === mk; });
      var sc = logs.filter(function (l) { return l.type === 'score' && l.bm_name !== 'ASM'; }), dm = logs.filter(function (l) { return l.type === 'demo'; });
      el.innerHTML = '<div class="card"><div class="row between"><h2 class="h2">กิจกรรมโค้ชของ BM เดือนนี้</h2><a class="small" href="#/history/' + code + '">ประวัติการฝึกรายคน ›</a></div>' +
        '<div class="grid3" style="margin-top:10px">' +
        '<div class="stat"><div class="label">ประเมินพนักงาน</div><div class="value" style="font-size:20px">' + sc.length + ' <span class="small muted">ครั้ง · ' + pctTxt(avgOf(sc.map(function (l) { return l.pct; }))) + '</span></div></div>' +
        '<div class="stat"><div class="label">Role-play</div><div class="value" style="font-size:20px">' + sc.filter(function (l) { return /^Role-play/.test(l.topic || ''); }).length + ' <span class="small muted">ครั้ง</span></div></div>' +
        '<div class="stat"><div class="label">Demo Product</div><div class="value" style="font-size:20px">' + dm.filter(function (l) { return Number(l.pct) === 100; }).length + ' <span class="small muted">ผ่าน</span></div></div></div>' +
        (logs.length ? '<div class="list" style="margin-top:10px;border:1px solid #ECEEF1">' + logs.slice(0, 6).map(logRow).join('') + '</div>' : '<p class="small bad" style="margin:10px 0 0">BM ยังไม่มีบันทึกเดือนนี้</p>') + '</div>';
    }).catch(function () { el.innerHTML = ''; });
  }

  function logRow(l) {
    var p = l.pct === '' || l.pct == null ? null : Number(l.pct);
    return '<div><span style="flex:1;min-width:0"><span class="ellipsis" style="display:block;font-weight:600">' + esc(LOG_TYPES[l.type] || l.type) + (l.topic ? ' · ' + esc(l.topic) : '') + '</span>' +
      '<span class="small muted ellipsis" style="display:block">' + (l.staff_name ? esc(l.staff_name) + ' · ' : '') + fmtDate(l.saved_at) + '</span></span>' +
      '<span class="score ' + pctColor(p) + '">' + (l.type === 'spot' || l.type === 'demo' ? l.score + '/' + l.max_score : pctTxt(p)) + '</span></div>';
  }

  /* ---------------- Skill · Level Up · Talent Profile ---------------- */
  var LEVELS = [
    { n: 4, name: 'Expert', min: 90, cls: 'l4' },
    { n: 3, name: 'Ready', min: 80, cls: 'l3' },
    { n: 2, name: 'Developing', min: 60, cls: 'l2' },
    { n: 1, name: 'Starter', min: 0, cls: 'l1' }
  ];
  function skillCats() { return (C.scoreCats || [{ id: 'sale', name: 'การขายหน้าร้าน' }]).filter(function (c) { return !c.hidden; }); }
  function skillName(c) { return c.id === 'sale' ? 'การขายหน้าร้าน' : c.name; }
  function topicIs(c, t) { return !!t && (t === c.topic || (c.alias || []).indexOf(t) >= 0); }
  // หมวดทักษะของบันทึก 1 ครั้ง (ไม่นับ Demo / Spot-check / หมวดที่ซ่อน)
  function catOfLog(l) {
    if (l.type !== 'score') return null;
    var all = C.scoreCats || [];
    for (var i = 0; i < all.length; i++) { var c = all[i]; if (c.id !== 'sale' && topicIs(c, l.topic)) return c.hidden ? null : c.id; }
    return 'sale';
  }
  // ผลล่าสุดของแต่ละหมวด (before = นับเฉพาะก่อนวันนั้น)
  function skillMap(logs, staffId, before) {
    var m = {};
    logs.filter(function (l) { return String(l.staff_id) === String(staffId) && (!before || new Date(l.saved_at) < before); })
      .sort(function (a, b) { return new Date(b.saved_at) - new Date(a.saved_at); })
      .forEach(function (l) { var c = catOfLog(l); if (c && !m[c] && l.pct !== '' && l.pct != null) m[c] = l; });
    return m;
  }
  function levelOf(m) {
    var ks = Object.keys(m); if (!ks.length) return null;
    var avg = Math.round(ks.reduce(function (t, k) { return t + Number(m[k].pct); }, 0) / ks.length);
    var lv = LEVELS.filter(function (x) { return avg >= x.min; })[0];
    return { n: lv.n, name: lv.name, cls: lv.cls, avg: avg, cats: ks.length };
  }
  function lvBadge(lv, big) { return lv ? '<span class="lv ' + lv.cls + (big ? ' big' : '') + '" title="Lv' + lv.n + ' ' + lv.name + ' · เฉลี่ย ' + lv.avg + '">' + lv.n + '</span>' : '<span class="lv l0' + (big ? ' big' : '') + '" title="ยังไม่ประเมิน">–</span>'; }
  function monthStart() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); }
  function lvMove(now, prev) {
    if (!now || !prev || now.n === prev.n) return '';
    return now.n > prev.n ? '<span class="chip green">↑ Lv' + prev.n + '→' + now.n + '</span>' : '<span class="chip orange">↓ Lv' + prev.n + '→' + now.n + '</span>';
  }
  function skillCls(p) { return p >= 80 ? 'g' : p >= 60 ? 'y' : 'r'; }
  // เลเวลตั้งต้นของเดือน: แต่ละหมวดใช้คะแนนล่าสุดก่อนวันที่ 1 · หมวดที่เริ่มประเมินเดือนนี้ใช้ครั้งแรกของเดือน
  // ประเมินหมวดเดิมซ้ำแล้วคะแนนดีขึ้น → เทียบกับตั้งต้นนี้ จึงเห็น ↑ ทันที
  function baseSkill(logs, id) {
    var ms = monthStart(), m = {}, first = {};
    logs.filter(function (l) { return String(l.staff_id) === String(id); }).sort(function (a, b) { return new Date(a.saved_at) - new Date(b.saved_at); }).forEach(function (l) {
      var c = catOfLog(l); if (!c || l.pct === '' || l.pct == null) return;
      if (new Date(l.saved_at) < ms) m[c] = l; else if (!first[c]) first[c] = l;
    });
    Object.keys(first).forEach(function (c) { if (!m[c]) m[c] = first[c]; });
    return m;
  }
  function teamLevels(team, logs) {
    var ms = monthStart();
    return team.map(function (m) {
      var sk = skillMap(logs, m.id), lv = levelOf(sk), prev = levelOf(baseSkill(logs, m.id));
      var weak = Object.keys(sk).map(function (k) { return { k: k, p: Number(sk[k].pct) }; }).sort(function (a, b) { return a.p - b.p; })[0];
      return { m: m, sk: sk, lv: lv, prev: prev, weak: weak };
    });
  }
  function teamRows(rows, code) {
    var cats = skillCats(), nm = {}; cats.forEach(function (c) { nm[c.id] = skillName(c); });
    return rows.map(function (x) {
      var tail = lvMove(x.lv, x.prev) || (x.weak && x.weak.p < 80 ? '<span class="tiny ' + (x.weak.p < 60 ? 'bad' : 'muted') + '">' + esc(nm[x.weak.k] || '') + ' ' + x.weak.p + '</span>' : (x.lv ? '<span class="tiny muted">เฉลี่ย ' + x.lv.avg + '</span>' : '<span class="tiny muted">ยังไม่ประเมิน</span>'));
      return '<a href="#/staff/' + esc(code) + '/' + esc(x.m.id) + '">' + lvBadge(x.lv) + '<span class="grow ellipsis"><b>' + esc(x.m.name) + '</b> <span class="tiny muted">' + esc(x.m.position || '') + '</span></span><span style="flex:none">' + tail + '</span></a>';
    }).join('');
  }

  // ปุ่มเล็ก "เกณฑ์ Level" · เปิดหน้าต่างอธิบายวิธีให้คะแนน (ใช้ได้ทั้ง ASM และ BM)
  function lvHelpBtn(kind) { return '<button class="lv-help" data-lvhelp="' + (kind || 'staff') + '" aria-label="ดูเกณฑ์การให้ Level">เกณฑ์ <span aria-hidden="true">ⓘ</span></button>'; }
  function bmHelpHtml() {
    return '<p class="small" style="margin:6px 0 10px"><b>BM</b> · คิดจาก 3 ส่วน รวมเต็ม 100 แล้วเทียบเกณฑ์เกรด BM</p>' +
      '<div class="lvh-tbl">' + BM_LEVELS.map(function (L, i) {
        var max = i ? BM_LEVELS[i - 1].min - 1 : 100;
        return '<div>' + lvBadge({ n: L.n, name: L.name, cls: L.cls, avg: '' }) + '<b>Lv' + L.n + ' ' + L.name + '</b><span>' + (L.min ? L.min + (max === 100 ? ' ขึ้นไป' : '–' + max) : 'ต่ำกว่า ' + BM_LEVELS[i - 1].min) + ' · เกรด ' + L.g + '</span></div>';
      }).join('') + '<div><span class="lv l0">–</span><b>ยังไม่มีเลเวล</b><span>ASM ยังไม่ประเมิน BM</span></div></div>' +
      '<div class="small lvh-note"><b>ส่วนที่นับ</b><br>1. ผลประเมิน BM จาก ASM (ครั้งล่าสุด) · <b>60%</b><br>2. ระดับทีม · คะแนน Skill เฉลี่ยของพนักงานในทีม · <b>20%</b><br>3. การโค้ชเดือนนี้ · % พนักงานที่ BM ประเมิน / โค้ชแล้วในเดือนนี้ · <b>20%</b></div>' +
      '<div class="small lvh-note"><b>ตัวอย่าง</b> · ประเมินจาก ASM 67 · ทีม 64 · โค้ชแล้ว 5% → (67 × 0.6) + (64 × 0.2) + (5 × 0.2) = 40.2 + 12.8 + 1 = <b>54 · Lv1 Starter</b> · ถ้าโค้ชครบทุกคน (100%) จะได้ 73 = <b>Lv2 Developing</b></div>' +
      '<div class="small lvh-note"><b>อัปเดตเมื่อไร</b> · ส่วนทีมและการโค้ชเปลี่ยนทันทีที่ BM ประเมินพนักงาน · ส่วนผลประเมินเปลี่ยนเมื่อ ASM ประเมิน BM ครั้งใหม่</div>';
  }
  function openLvHelp(kind) {
    var old = document.getElementById('lvHelp'); if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'lvHelp'; el.className = 'lvh-back';
    el.innerHTML = '<div class="lvh" role="dialog" aria-modal="true" aria-labelledby="lvhT">' +
      '<div class="row between"><h2 class="h2" id="lvhT">' + (kind === 'bm' ? 'เกณฑ์ Level ของ BM' : 'เกณฑ์ Level ของพนักงาน') + '</h2><button class="icon-btn" data-lvclose aria-label="ปิด">✕</button></div>' +
      (kind === 'bm' ? bmHelpHtml() : '<p class="small" style="margin:6px 0 10px"><b>พนักงาน</b> · เอา<b>คะแนนล่าสุด</b>ของแต่ละหมวดที่ประเมินแล้วมา<b>เฉลี่ย</b> แล้วดูว่าตกช่วงไหน</p>' +
      '<div class="lvh-tbl">' + LEVELS.map(function (L, i) {
        var max = i ? LEVELS[i - 1].min - 1 : 100;
        return '<div>' + lvBadge({ n: L.n, name: L.name, cls: L.cls, avg: '' }) + '<b>Lv' + L.n + ' ' + L.name + '</b><span>' + (L.min ? L.min + (max === 100 ? ' ขึ้นไป' : '–' + max) : 'ต่ำกว่า ' + LEVELS[i - 1].min) + '</span></div>';
      }).join('') + '<div><span class="lv l0">–</span><b>ยังไม่ประเมิน</b><span>ไม่มีคะแนน</span></div></div>' +
      '<div class="small lvh-note"><b>หมวดที่นับ</b> · ' + skillCats().map(function (c) { return esc(skillName(c)); }).join(' · ') + ' <span class="muted">(นับเฉพาะหมวดที่เคยประเมินแล้ว)</span></div>' +
      '<div class="small lvh-note"><b>ตัวอย่าง</b> · การขาย 83, iPhone 88, Apple Watch 58, ภาษาอังกฤษ 55 → เฉลี่ย 71 = <b>Lv2 Developing</b></div>' +
      '<div class="small lvh-note"><span class="chip green">↑ Lv2→3</span> <span class="chip orange">↓ Lv3→2</span> เทียบกับเลเวลก่อนประเมินซ้ำในเดือนนี้ · ประเมินหมวดเดิมซ้ำแล้วดีขึ้นจนข้ามเกณฑ์ = ขึ้นทันที</div>' +
      '<div class="small lvh-note"><b>Level Up</b> · หมวดที่ต่ำกว่าเป้าจะขึ้นเป็นสีส้ม (เป้า = 80 หรือเกณฑ์ของเลเวลถัดไป ถ้าสูงกว่า)</div>' +
      '<div class="small lvh-note"><b>สีคะแนนรายหมวด</b> · <span class="hm-dot g"></span>≥ 80 <span class="hm-dot y"></span>60–79 <span class="hm-dot r"></span>&lt; 60</div>' ) +
      '<button class="btn" data-lvclose style="margin-top:12px">เข้าใจแล้ว</button></div>';
    document.body.appendChild(el);
    var close = function () { el.remove(); document.removeEventListener('keydown', esc1); };
    var esc1 = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc1);
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('[data-lvclose]')) close(); });
    var b = el.querySelector('[data-lvclose]'); if (b) b.focus();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-lvhelp]'); if (b) { e.preventDefault(); e.stopPropagation(); openLvHelp(b.getAttribute('data-lvhelp')); } }, true);

  /* ---------------- ตรวจสุขภาพทีม · แยกกลุ่มรายคน (แดง เร่งด่วน · เหลือง ติดตาม · เขียว พร้อม · เทา ยังไม่มีข้อมูล) ---------------- */
  var HEALTH = [
    { k: 'r', name: 'เร่งด่วน · แก้ก่อน', when: 'ภายใน 7 วัน', icon: 'alert' },
    { k: 'y', name: 'ติดตาม', when: 'ภายในเดือนนี้', icon: 'eye' },
    { k: 'g', name: 'พร้อม · ปั้นต่อ', when: 'ให้เป็นพี่เลี้ยง', icon: 'star' },
    { k: 'n', name: 'ยังไม่มีข้อมูล', when: 'ประเมินก่อน', icon: 'dash' }
  ];
  var MUST_SALE = ['ค้นหาความต้องการ', 'เสนอคู่ Accessory'];
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.toISOString(); }
  function healthOf(x, logs) {
    var cats = skillCats(), nm = {}; cats.forEach(function (c) { nm[c.id] = skillName(c); });
    if (!x.lv) return { g: 'n', issue: 'ยังไม่เคยถูกประเมิน', act: 'ประเมินการขายหน้าร้านก่อน' };
    var keys = Object.keys(x.sk), low = keys.map(function (k) { return { k: k, p: Number(x.sk[k].pct) }; }).sort(function (a, b) { return a.p - b.p; });
    var w = low[0];
    var sale = x.sk.sale, mustFail = '';
    if (sale) String(sale.failed_items || '').split(' | ').forEach(function (f) { if (!mustFail && MUST_SALE.some(function (m) { return f.indexOf(m) >= 0; })) mustFail = f.replace(/^[^:]{2,40}:\s*/, ''); });
    var last = logs.filter(function (l) { return String(l.staff_id) === String(x.m.id) && l.type === 'score'; }).sort(byDateDesc)[0];
    var days = last ? Math.floor((Date.now() - new Date(last.saved_at)) / 864e5) : 999;
    var drop = x.prev && x.lv.n < x.prev.n;
    var failOf = function (k) { var f = String((x.sk[k] || {}).failed_items || '').split(' | ').filter(Boolean)[0]; return f ? f.replace(/^[^:]{2,40}:\s*/, '').replace(/\s*\(\d\/\d\)$/, '') : ''; };
    var short = function (s) { return s.length > 46 ? s.slice(0, 44) + '…' : s; };
    var g = x.lv.n === 1 || w.p < 60 || drop || mustFail ? 'r' : x.lv.n === 2 || w.p < 80 || days > 30 ? 'y' : 'g';
    var issue, act;
    if (g === 'r' && mustFail && !(w.p < 60)) { issue = 'การขายหน้าร้าน · ไม่ผ่านข้อหลัก "' + short(mustFail) + '"'; act = 'Role-play ข้อนี้ภายใน ' + shortDay(addDays(7)); }
    else if (g === 'g') { issue = 'ทุกหมวด ≥ 80 · เฉลี่ย ' + x.lv.avg; act = 'ให้เป็นพี่เลี้ยงเพื่อนในทีม'; }
    else {
      var fi = failOf(w.k);
      issue = (nm[w.k] || w.k) + ' ' + w.p + (fi ? ' · ' + short(fi) : '') + (days > 30 ? ' · ประเมินล่าสุด ' + days + ' วันก่อน' : '');
      act = g === 'r' ? 'โค้ช ' + (nm[w.k] || w.k) + ' ภายใน ' + shortDay(addDays(7)) : (w.p < 80 ? 'Role-play ' + (nm[w.k] || w.k) + ' แล้วประเมินซ้ำเดือนนี้' : 'ประเมินซ้ำเดือนนี้');
    }
    return { g: g, issue: issue, act: act, drop: drop, must: !!mustFail };
  }
  function healthCount(rows, logs) { var c = { r: 0, y: 0, g: 0, n: 0 }; rows.forEach(function (x) { c[healthOf(x, logs).g]++; }); return c; }
  function greenPct(c) { var t = c.r + c.y + c.g; return t ? Math.round(c.g / t * 100) : null; }
  function pctTone(p) { return p == null ? '' : p >= 70 ? 'g' : p >= 40 ? 'y' : 'r'; }
  var H_ICON = { alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 3 20h18L12 4zM12 10v4M12 17v.5"/></svg>', eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>', star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.4 7.2 19l1-5.4-4-3.8 5.4-.7z"/></svg>', dash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10"/></svg>' };
  function healthHtml(rows, logs, code, isAm) {
    var list = rows.map(function (x) { return { x: x, h: healthOf(x, logs) }; });
    var c = { r: 0, y: 0, g: 0, n: 0 }; list.forEach(function (o) { c[o.h.g]++; });
    var gp = greenPct(c);
    var scoreHref = function (x) { return isAm ? '#/am/score/' + code + '/' + x.m.id : '#/bm/score/' + x.m.id; };
    var h = '<div class="card hc-sum"><div class="row between"><b style="font-size:16px">สุขภาพทีม · สาขา ' + esc(code) + '</b>' +
      (gp == null ? '' : '<span class="hc-chip ' + pctTone(gp) + '">' + gp + '% เขียว</span>') + '</div>' +
      '<div class="hc-grid">' + HEALTH.map(function (H) { return '<div class="hc-box ' + H.k + '"><span>' + H.name + '</span><b>' + c[H.k] + ' คน</b></div>'; }).join('') + '</div>' +
      '<div class="row between" style="margin-top:8px"><span class="tiny muted">เลขในกรอบ = Level ของพนักงาน</span>' + lvHelpBtn() + '</div></div>';
    HEALTH.forEach(function (H) {
      var g = list.filter(function (o) { return o.h.g === H.k; });
      if (!g.length) return;
      g.sort(function (a, b) { return (a.x.lv ? a.x.lv.avg : 0) - (b.x.lv ? b.x.lv.avg : 0); });
      h += '<div class="row between sec-h hc-h ' + H.k + '"><h2 class="h2">' + H_ICON[H.icon] + H.name + '</h2><span class="small muted">' + H.when + '</span></div>' +
        g.map(function (o) {
          var x = o.x;
          return '<div class="hc-card ' + H.k + '"><a class="row" href="#/staff/' + esc(code) + '/' + esc(x.m.id) + '" style="gap:8px;color:inherit">' + lvBadge(x.lv) + '<b class="grow ellipsis">' + esc(x.m.name) + '</b>' +
            (o.h.drop ? lvMove(x.lv, x.prev) : o.h.must ? '<span class="chip orange">ข้อหลัก</span>' : (x.lv && H.k === 'g' ? '<span class="small muted">เฉลี่ย ' + x.lv.avg + '</span>' : '')) + '</a>' +
            (H.k === 'g' ? '' : '<div class="small muted" style="margin-top:4px">ต้องแก้: ' + esc(o.h.issue) + '</div>') +
            '<div class="row" style="margin-top:6px;gap:8px"><span class="small grow">→ ' + esc(o.h.act) + '</span>' +
            (H.k === 'g' ? '' : '<a class="btn ghost small hc-btn" href="' + scoreHref(x) + '">ประเมินเลย</a>') + '</div></div>';
        }).join('');
    });
    h += '<p class="tiny muted" style="margin:10px 4px 0">แดง = Lv1 · มีหมวด &lt; 60 · เลเวลตก · หรือไม่ผ่านข้อหลักการขาย (ค้นหาความต้องการ / เสนอคู่ Accessory + Cover+) · เหลือง = Lv2 · มีหมวด 60–79 · หรือไม่ได้ประเมินเกิน 30 วัน · เขียว = Lv3–4 และทุกหมวด ≥ 80</p>';
    return h;
  }
  function zoneHealthHtml(logs) {
    var gs = zoneGroups(logs).map(function (g) {
      var bl = logs.filter(function (l) { return String(l.branch_code) === String(g.code); });
      var c = healthCount(g.rows, bl); return { g: g, c: c, p: greenPct(c) };
    }).sort(function (a, b) { return (a.p == null ? 999 : a.p) - (b.p == null ? 999 : b.p); });
    var tot = { r: 0, y: 0, g: 0, n: 0 }; gs.forEach(function (x) { ['r', 'y', 'g', 'n'].forEach(function (k) { tot[k] += x.c[k]; }); });
    return '<div class="card hc-sum"><div class="row between"><b style="font-size:16px">สุขภาพทั้งโซน</b>' + (greenPct(tot) == null ? '' : '<span class="hc-chip ' + pctTone(greenPct(tot)) + '">' + greenPct(tot) + '% เขียว</span>') + '</div>' +
      '<div class="hc-grid">' + HEALTH.map(function (H) { return '<div class="hc-box ' + H.k + '"><span>' + H.name + '</span><b>' + tot[H.k] + ' คน</b></div>'; }).join('') + '</div></div>' +
      '<div class="row between sec-h"><h2 class="h2">สุขภาพสาขา</h2><span class="small muted">ควรไปก่อนขึ้นบนสุด</span></div>' +
      '<div class="card dot-list">' + gs.map(function (x) {
        var n = x.c.r + x.c.y + x.c.g;
        return '<a href="#/team/' + esc(x.g.code) + '"><span class="ellipsis" style="width:36%;flex:none"><span class="tl-code">' + esc(x.g.code) + '</span> ' + esc(x.g.name) + '</span>' +
          (n ? '<span class="hbar grow">' + ['r', 'y', 'g'].map(function (k) { return x.c[k] ? '<i class="' + k + '" style="flex:' + x.c[k] + '" title="' + x.c[k] + ' คน">' + x.c[k] + '</i>' : ''; }).join('') + '</span>' : '<span class="grow tiny muted">ยังไม่มีข้อมูล</span>') +
          '<b class="small hc-pct ' + pctTone(x.p) + '">' + (x.p == null ? '–' : x.p + '%') + '</b></a>';
      }).join('') + '</div><p class="tiny muted" style="margin:6px 4px 0">แถบ = จำนวนคน แดง · เหลือง · เขียว · % = สัดส่วนพนักงานสีเขียว · นับเฉพาะคนที่มีผลประเมิน · แตะสาขาเพื่อดูรายคน</p>';
  }

  function viewTeam(code) {
    var u = user(), isAm = u.role === 'ASM';
    if (!isAm) code = u.branch;
    code = code || '';
    app.innerHTML = '<div class="wrap">' + header(isAm ? (code ? 'สาขา ' + code + ' · ตรวจสุขภาพทีม' : 'ทั้งโซน · ตรวจสุขภาพทีม') : 'สาขา ' + u.branch + ' · ตรวจสุขภาพทีม', isAm && !code ? 'สุขภาพทุกสาขา' : isAm ? ((branch(code) || {}).name || 'สาขา ' + code).replace(/^Studio ?7-?/, '') : 'ทีมของฉัน') +
      (isAm ? '<div class="field"><label for="br">ดู</label><select id="br" class="input"><option value="">ทั้งโซน · 17 สาขา</option>' + BRANCHES.map(function (b) { return '<option value="' + b.code + '"' + (b.code === code ? ' selected' : '') + '>' + b.code + ' · ' + esc(b.name.replace(/^Studio ?7-?/, '')) + '</option>'; }).join('') + '</select></div>' : '') +
      '<div id="body">' + loading() + '</div>' +
      (code ? '<a class="btn ghost" href="' + (isAm ? '#/history/' + code : '#/bm/history') + '" style="margin-top:12px">ตารางประวัติการฝึกทีม</a>' : '<a class="btn ghost" href="#/history" style="margin-top:14px">รายงานการฝึกของ BM ทั้ง 17 สาขา</a>') + '</div>';
    wireHeader();
    var sel = $('#br'); if (sel) sel.onchange = function () { location.replace('#/team' + (sel.value ? '/' + sel.value : '')); };
    if (!code) {
      api({ action: 'logs', limit: 3000 }).then(function (j) { $('#body').innerHTML = zoneHealthHtml(j.logs || []); })
        .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
      return;
    }
    Promise.all([loadTeam(code), api({ action: 'logs', branch: code, limit: 3000 })]).then(function (r) {
      var logs = r[1].logs || [], team = r[0].filter(function (m) { return String(m.id) !== String(u.id) && !/^(BM|Branch (Sales )?Manager)$/i.test(String(m.position || '')); });
      $('#body').innerHTML = healthHtml(teamLevels(team, logs), logs, code, isAm);
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  function viewTalent(code, id) {
    var u = user(), isAm = u.role === 'ASM';
    if (!isAm) code = u.branch;
    app.innerHTML = '<div class="wrap">' + header('Talent Profile · สาขา ' + code, 'พนักงาน', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadTeam(code), api({ action: 'logs', branch: code, limit: 3000 })]).then(function (r) {
      var logs = r[1].logs || [];
      var m = r[0].filter(function (x) { return String(x.id) === String(id); })[0];
      var mine = logs.filter(function (l) { return String(l.staff_id) === String(id); }).sort(function (a, b) { return new Date(b.saved_at) - new Date(a.saved_at); });
      if (!m && mine[0]) m = { id: id, name: mine[0].staff_name, position: mine[0].staff_position };
      if (!m) { $('#body').innerHTML = '<div class="alert">ไม่พบพนักงานรหัส ' + esc(id) + '</div>'; return; }
      app.querySelector('.top h1').textContent = m.name;
      var cats = skillCats(), sk = skillMap(logs, id), lv = levelOf(sk), prev = levelOf(baseSkill(logs, id));
      var scored = mine.filter(function (l) { return l.type === 'score'; });
      var done = cats.filter(function (c) { return sk[c.id]; }), todo = cats.filter(function (c) { return !sk[c.id]; });
      var next = lv && lv.n < 4 ? LEVELS.filter(function (L) { return L.n === lv.n + 1; })[0] : null;
      var target = next ? Math.max(next.min, 80) : 80;
      var low = done.filter(function (c) { return Number(sk[c.id].pct) < target; }).sort(function (a, b) { return sk[a.id].pct - sk[b.id].pct; });
      var fails = [], learn = [];
      done.forEach(function (c) {
        var l = sk[c.id];
        String(l.failed_items || '').split(' | ').filter(Boolean).forEach(function (f) { f = f.replace(/^[^:]{2,40}:\s*/, ''); if (fails.indexOf(f) < 0) fails.push(f); });
        var a = {}; try { a = JSON.parse(l.answers_json || '{}'); } catch (e) {}
        (a.learn || []).forEach(function (x) { if (learn.indexOf(x) < 0) learn.push(x); });
      });
      var scoreHref = isAm ? '#/am/score/' + code + '/' + id : '#/bm/score/' + id;
      $('#body').innerHTML =
        '<div class="card dark tp-head">' + lvBadge(lv, true) + '<div class="grow"><div style="font-weight:700">' + (lv ? 'Lv' + lv.n + ' ' + lv.name + ' · เฉลี่ย ' + lv.avg : 'ยังไม่มีเลเวล') + '</div>' +
          '<div class="small" style="color:var(--muted-on-dark)">' + esc(m.position || '') + ' · ประเมิน ' + scored.length + ' ครั้ง' + (scored[0] ? ' · ล่าสุด ' + esc(shortDay(scored[0].saved_at)) : '') + '</div></div>' + lvMove(lv, prev) + '</div>' +
        '<div class="row between sec-h"><h2 class="h2">Skill · คะแนนล่าสุด</h2><span class="small muted">' + done.length + '/' + cats.length + ' หมวด</span></div>' +
        '<div class="card skill-list">' + done.map(function (c) {
          var p = Number(sk[c.id].pct);
          return '<div><div class="row between"><span>' + esc(skillName(c)) + '</span><b class="' + (p < 60 ? 'bad' : '') + '">' + p + '</b></div><div class="sbar"><i class="' + skillCls(p) + '" style="width:' + Math.max(3, Math.min(100, p)) + '%"></i></div>' +
            '<div class="tiny muted">' + esc(shortDay(sk[c.id].saved_at)) + ' · โดย ' + (sk[c.id].bm_name === 'ASM' ? 'ASM' : esc(firstName(sk[c.id].bm_name) || 'BM')) + '</div></div>';
        }).join('') + (todo.length ? '<div class="row between"><span class="small muted">' + todo.map(skillName).map(esc).join(' · ') + '</span><span class="small muted" style="flex:none">ยังไม่ประเมิน</span></div>' : '') + '</div>' +
        '<div class="row between sec-h"><h2 class="h2">Level Up' + (next ? ' · ไป Lv' + next.n + ' ' + next.name : '') + '</h2>' + lvHelpBtn() + '</div>' +
        '<div class="card">' +
          (lv ? (next ? '<p class="small" style="margin:0 0 8px">ต้องได้เฉลี่ย ≥ ' + next.min + ' (ตอนนี้ ' + lv.avg + ')</p>' : '<p class="small" style="margin:0 0 8px">ถึงเลเวลสูงสุดแล้ว · รักษาทุกหมวดให้ ≥ 90</p>') : '<p class="small" style="margin:0 0 8px">ยังไม่มีผลประเมิน · เริ่มจากประเมินการขายหน้าร้านก่อน</p>') +
          '<div class="chips">' + low.map(function (c) { return '<span class="chip orange">' + esc(skillName(c)) + ' ' + sk[c.id].pct + ' → ' + target + '</span>'; }).join('') +
          todo.map(function (c) { return '<span class="chip">ประเมิน ' + esc(skillName(c)) + '</span>'; }).join('') + '</div>' +
          (fails.length ? '<div class="small" style="margin-top:10px"><b>ต้องพัฒนา</b></div><div class="chips">' + fails.slice(0, 6).map(function (f) { return '<span class="chip orange">' + esc(f.length > 50 ? f.slice(0, 48) + '…' : f) + '</span>'; }).join('') + '</div>' : '') +
          (learn.length ? '<div class="tiny muted" style="margin-top:8px">อยากเรียนรู้เพิ่ม: ' + learn.map(esc).join(' · ') + '</div>' : '') +
        '</div>' +
        '<div class="row between sec-h"><h2 class="h2">Coaching</h2><span class="small muted">' + scored.length + ' ครั้ง</span></div>' +
        '<div class="card">' + (scored.length ? '<div class="tline">' + scored.slice(0, 10).map(function (l) {
          var c = catOfLog(l), cn = c ? skillName(cats.filter(function (x) { return x.id === c; })[0] || { id: c, name: l.topic }) : (l.topic || 'ประเมิน');
          return '<div><b>' + esc(shortDay(l.saved_at)) + '</b> · ' + (l.bm_name === 'ASM' ? 'ASM' : 'BM ' + esc(firstName(l.bm_name))) + ' · ' + esc(rpInfo(l) ? 'Role-play' : cn) + ' <b class="' + pctColor(l.pct) + '">' + l.pct + '%</b>' +
            (l.note ? '<div class="tiny muted">"' + esc(String(l.note).slice(0, 90)) + '"</div>' : '') + '</div>';
        }).join('') + '</div>' : '<p class="small muted" style="margin:0">ยังไม่มีบันทึกการโค้ช</p>') + '</div>' +
        '<a class="btn" href="' + scoreHref + '" style="margin-top:14px">ประเมิน ' + esc(firstName(m.name)) + '</a>';
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  /* ---------------- Follow-up · ข้อตกลง + ยอดขาย + ไทม์ไลน์ ต่อสาขา ---------------- */
  function byDateDesc(a, b) { return new Date(b.saved_at) - new Date(a.saved_at); }
  function b3Vals(e) { var s = {}; try { s = JSON.parse(e.sections_json || '{}'); } catch (er) {} return (s.b3 && s.b3.vals) || {}; }
  function numOrNull(v) { return v === '' || v == null || isNaN(Number(v)) ? null : Number(v); }
  function diffChip(now, prev, unit) {
    now = numOrNull(now); prev = numOrNull(prev);
    if (now == null || prev == null) return '';
    var d = Math.round((now - prev) * 10) / 10;
    if (!d) return '<span class="tiny muted">เท่าครั้งก่อน</span>';
    return '<span class="chip ' + (d > 0 ? 'green' : 'orange') + '">' + (d > 0 ? '↑ +' : '↓ ') + d + (unit || '') + '</span>';
  }
  function fuStat(label, now, prev, unit) {
    var n = numOrNull(now), cls = n == null ? 'muted' : unit === '%' ? (n >= 100 ? 'good' : n >= 90 ? '' : 'bad') : pctColor(n);
    return '<div><span class="tiny muted">' + esc(label) + '</span><b class="' + cls + '">' + (n == null ? '–' : n + (unit || '')) + '</b>' + diffChip(now, prev, unit) + '</div>';
  }
  function catNameOfLog(l) {
    var c = catOfLog(l), cat = c ? skillCats().filter(function (x) { return x.id === c; })[0] : null;
    return cat ? skillName(cat) : (l.topic || 'ประเมิน');
  }
  function followUpCard(code, fuEl, tlEl) {
    var u = user();
    Promise.all([
      api({ action: 'evals', branch: code, limit: 20 }).catch(function () { return { evals: [] }; }),
      api({ action: 'audits', branch: code, limit: 20 }).catch(function () { return { audits: [] }; }),
      api({ action: 'logs', branch: code, limit: 3000 }).catch(function () { return { logs: [] }; }),
      loadTeam(code).catch(function () { return []; })
    ]).then(function (r) {
      var ev = (r[0].evals || []).slice().sort(byDateDesc), au = (r[1].audits || []).slice().sort(byDateDesc);
      var logs = (r[2].logs || []).filter(function (l) { return l.type === 'score' || l.type === 'demo'; }).sort(byDateDesc);
      var e = ev[0], p = ev[1], since = e ? new Date(e.saved_at) : null;
      var allLogs = r[2].logs || [], tm = (r[3] || []).filter(function (m) { return !e || String(m.id) !== String(e.bm_id); });
      var bmRes = bmLevelCalc(e, teamLevels(tm, allLogs), allLogs);
      var h = '<div class="row between sec-h" style="margin-top:4px"><h2 class="h2">Follow-up</h2>' + (e ? '<a class="small" href="#/bmeval/' + esc(e.eval_id) + '">ผลประเมิน BM ›</a>' : '') + '</div>';
      if (!e) {
        h += '<div class="card"><b>ยังไม่มีผลประเมิน BM</b><p class="small muted" style="margin:4px 0 0">เมื่อ ASM ประเมิน BM แล้ว ข้อตกลงและยอดขายจะแสดงที่นี่</p>' +
          (u.role === 'ASM' ? '<a class="btn dark small" href="#/bmeval/new" style="margin-top:10px">ประเมิน BM</a>' : '') + '</div>';
      } else {
        var v = b3Vals(e), pv = p ? b3Vals(p) : {};
        var after = logs.filter(function (l) { return new Date(l.saved_at) > since && l.bm_name !== 'ASM' && l.type === 'score'; });
        var people = {}; after.forEach(function (l) { people[l.staff_id] = 1; });
        var auAfter = au.filter(function (a) { return new Date(a.saved_at) > since; })[0];
        h += '<div class="card fu-card">' +
          '<div class="row between"><span class="small muted">' + (e.bm_name ? 'BM ' + esc(firstName(e.bm_name)) + ' · ' : '') + esc(monthLabel(String(e.period))) + ' · ' + esc(shortDay(e.saved_at)) + '</span><b class="' + gradeCls(e.grade) + '">เกรด ' + esc(e.grade) + '</b></div>' +
          bmLevelLine(bmRes) +
          '<div class="fu-stats">' + fuStat('คะแนน BM', e.total_score, p ? p.total_score : null, '') + fuStat('%Ach ยอดขาย', v.ach, pv.ach, '%') + fuStat('Special Focus', v.focus, pv.focus, '%') + '</div>' +
          (p ? '<p class="tiny muted" style="margin:4px 0 0">ลูกศรเทียบกับครั้งก่อน (' + esc(monthLabel(String(p.period))) + ')</p>' : '') +
          (String(e.agreements || '').trim() ? '<div class="fu-agree"><b class="small">ข้อตกลง</b><div style="white-space:pre-wrap">' + esc(e.agreements) + '</div></div>' : '<p class="small muted" style="margin:8px 0 0">ครั้งนี้ไม่มีข้อตกลง</p>') +
          (e.bm_plan ? '<div class="small" style="margin-top:8px"><span class="muted">แผนของ BM:</span> ' + esc(e.bm_plan) + '</div>' : '') +
          '<div class="small fu-since">หลังตกลง · BM โค้ชพนักงาน <b>' + after.length + '</b> ครั้ง (' + Object.keys(people).length + ' คน)' +
          (auAfter ? ' · ASM เยี่ยมซ้ำแล้ว <b class="' + pctColor(auAfter.total_pct) + '">' + auAfter.total_pct + '%</b>' : ' · ASM ยังไม่ได้เยี่ยมซ้ำ') + '</div></div>';
      }
      fuEl.innerHTML = h;
      var tl = [];
      ev.slice(0, 6).forEach(function (x) { tl.push({ d: x.saved_at, k: 'bm', t: 'ASM ประเมิน BM', s: 'เกรด ' + x.grade + ' · ' + x.total_score, href: '#/bmeval/' + x.eval_id }); });
      au.slice(0, 6).forEach(function (a) { tl.push({ d: a.saved_at, k: 'store', t: 'ASM ประเมินหน้าร้าน', s: a.total_pct + '%' + (Number(a.fail_count) ? ' · ไม่ผ่าน ' + a.fail_count + ' ข้อ' : ''), href: '#/audit/' + a.audit_id }); });
      logs.slice(0, 14).forEach(function (l) {
        var who = l.bm_name === 'ASM' ? 'ASM' : 'BM', what = l.type === 'demo' ? 'Demo' : rpInfo(l) ? 'Role-play' : 'ประเมิน';
        tl.push({ d: l.saved_at, k: l.bm_name === 'ASM' ? 'asm' : 'coach', t: who + ' ' + what + ' ' + firstName(l.staff_name || ''),
          s: l.type === 'demo' ? (l.topic || '') + ' ' + l.score + '/' + l.max_score : (rpInfo(l) ? '' : catNameOfLog(l) + ' ') + pctTxt(numOrNull(l.pct)),
          href: l.staff_id ? '#/staff/' + code + '/' + l.staff_id : '' });
      });
      tl.sort(function (a, b) { return new Date(b.d) - new Date(a.d); });
      tlEl.innerHTML = '<div class="row between sec-h"><h2 class="h2">Timeline</h2><span class="small muted">ล่าสุด ' + Math.min(tl.length, 12) + ' รายการ</span></div>' +
        '<div class="card">' + (tl.length ? '<div class="tline">' + tl.slice(0, 12).map(function (x) {
          var inner = '<b>' + esc(shortDay(x.d)) + '</b> · ' + esc(x.t) + ' <span class="muted">' + esc(x.s) + '</span>';
          return '<div class="k-' + x.k + '">' + (x.href ? '<a href="' + esc(x.href) + '" style="color:inherit">' + inner + '</a>' : inner) + '</div>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin:10px 0 0"><span class="kd k-bm"></span>ประเมิน BM <span class="kd k-store"></span>หน้าร้าน <span class="kd k-coach"></span>BM โค้ช <span class="kd k-asm"></span>ASM โค้ช</p>' :
        '<p class="small muted" style="margin:0">ยังไม่มีกิจกรรม</p>') + '</div>';
    }).catch(function () { fuEl.innerHTML = ''; tlEl.innerHTML = ''; });
  }

  /* ---------------- Level ของ BM · ผลประเมินจาก ASM 60% + ระดับทีม 20% + การโค้ช 20% ---------------- */
  // เกณฑ์ Level BM ใช้ช่วงเดียวกับเกรดประเมิน BM (A 90+ · B 80–89 · C 70–79 · D < 70) ไม่ใช่เกณฑ์ของพนักงาน
  var BM_LEVELS = [
    { n: 4, name: 'Expert', min: 90, cls: 'l4', g: 'A' },
    { n: 3, name: 'Ready', min: 80, cls: 'l3', g: 'B' },
    { n: 2, name: 'Developing', min: 70, cls: 'l2', g: 'C' },
    { n: 1, name: 'Starter', min: 0, cls: 'l1', g: 'D' }
  ];
  function bmLevelCalc(ev, rows, logs) {
    var mk = monthKey(new Date());
    var evS = ev ? numOrNull(ev.total_score) : null;
    var teamAvg = rows.length ? (avgOf(rows.map(function (x) { return x.lv ? x.lv.avg : null; })) || 0) : null;
    var coached = {}; logs.forEach(function (l) { if (l.type === 'score' && l.bm_name !== 'ASM' && monthKey(l.saved_at) === mk) coached[l.staff_id] = 1; });
    var n = rows.filter(function (x) { return coached[x.m.id]; }).length;
    var coach = rows.length ? Math.round(n / rows.length * 100) : null;
    var parts = [
      { k: 'eval', name: 'ผลประเมินจาก ASM', w: 60, v: evS, sub: ev ? 'เกรด ' + ev.grade + ' · ' + monthLabel(String(ev.period)) : 'ยังไม่มีผลประเมิน BM' },
      { k: 'team', name: 'ระดับทีม', w: 20, v: teamAvg, sub: 'คะแนน Skill เฉลี่ยของทีม' },
      { k: 'coach', name: 'การโค้ชเดือนนี้', w: 20, v: coach, sub: 'โค้ชแล้ว ' + n + '/' + rows.length + ' คน' }
    ];
    parts.forEach(function (p) { p.pts = p.v == null ? 0 : Math.round(p.v * p.w) / 100; });
    if (evS == null) return { parts: parts, lv: null, score: null };
    var score = Math.round(parts.reduce(function (t, p) { return t + p.pts; }, 0));
    var L = BM_LEVELS.filter(function (x) { return score >= x.min; })[0];
    return { parts: parts, score: score, lv: { n: L.n, name: L.name, cls: L.cls, avg: score } };
  }
  function pickBmEval(evals, bmId) {
    var s = (evals || []).slice().sort(byDateDesc);
    return s.filter(function (e) { return bmId && String(e.bm_id) === String(bmId); })[0] || s[0] || null;
  }
  function bmLevelCard(res, title) {
    var next = res.lv && res.lv.n < 4 ? BM_LEVELS.filter(function (L) { return L.n === res.lv.n + 1; })[0] : null;
    var tip = '';
    if (next) {
      var gap = next.min - res.score;
      var best = res.parts.filter(function (p) { return p.v != null; }).map(function (p) { return { p: p, room: Math.round((100 - p.v) * p.w) / 100 }; }).sort(function (a, b) { return b.room - a.room; })[0];
      tip = '<p class="small" style="margin:10px 0 0">ขาดอีก <b>' + gap + '</b> คะแนนถึง <b>Lv' + next.n + ' ' + next.name + '</b>' +
        (best && best.room > 0 ? ' · ดันได้มากสุดที่ <b>' + esc(best.p.name) + '</b> (เพิ่มได้อีก ' + best.room + ')' : '') + '</p>';
    } else if (res.lv) tip = '<p class="small" style="margin:10px 0 0">ถึงเลเวลสูงสุดแล้ว · รักษาทั้ง 3 ส่วนให้ ≥ 90</p>';
    return '<div class="card bmlv">' +
      '<div class="row between"><span class="small muted">' + esc(title) + '</span>' + lvHelpBtn('bm') + '</div>' +
      '<div class="row" style="gap:12px;margin-top:6px">' + lvBadge(res.lv, true) + '<div class="grow"><div style="font-weight:700;font-size:18px">' + (res.lv ? 'Lv' + res.lv.n + ' ' + res.lv.name : 'ยังไม่มีเลเวล') + '</div>' +
      '<div class="small muted">' + (res.lv ? 'คะแนนรวม ' + res.score + '/100' : 'รอผลประเมิน BM จาก ASM') + '</div></div></div>' +
      '<div class="skill-list" style="margin-top:10px">' + res.parts.map(function (p) {
        return '<div><div class="row between"><span>' + esc(p.name) + ' <span class="tiny muted">' + p.w + '%</span></span><b>' + (p.v == null ? '–' : p.v) + '</b></div>' +
          '<div class="sbar"><i class="' + (p.v == null ? '' : skillCls(p.v)) + '" style="width:' + (p.v == null ? 0 : Math.max(3, Math.min(100, p.v))) + '%"></i></div>' +
          '<div class="tiny muted">' + esc(p.sub) + (p.v == null ? '' : ' · ได้ ' + p.pts + '/' + p.w + ' คะแนน') + '</div></div>';
      }).join('') + '</div>' + tip + '</div>';
  }
  function bmLevelLine(res) {
    return '<div class="row bmlv-line">' + lvBadge(res.lv) + '<span class="grow small"><b>Level BM</b> · ' + (res.lv ? 'Lv' + res.lv.n + ' ' + res.lv.name + ' (' + res.score + ')' : 'รอผลประเมิน') +
      '<span class="tiny muted" style="display:block">' + res.parts.map(function (p) { return p.name.replace('ผลประเมินจาก ', 'ประเมิน ').replace('การโค้ชเดือนนี้', 'โค้ช') + ' ' + (p.v == null ? '–' : p.v); }).join(' · ') + '</span></span>' + lvHelpBtn('bm') + '</div>';
  }
  // Level BM ทุกสาขา (รายงาน ASM)
  function repBmZone(evals, groups, logs) {
    var list = groups.map(function (g) {
      var ev = pickBmEval((evals || []).filter(function (e) { return String(e.branch_code) === String(g.code); }));
      var rows = g.rows.filter(function (x) { return !ev || String(x.m.id) !== String(ev.bm_id); });
      return { g: g, ev: ev, res: bmLevelCalc(ev, rows, logs.filter(function (l) { return String(l.branch_code) === String(g.code); })) };
    }).sort(function (a, b) { return (a.res.score == null ? 999 : a.res.score) - (b.res.score == null ? 999 : b.res.score); });
    return '<div class="row between sec-h"><h2 class="h2">Level BM · รายสาขา</h2>' + lvHelpBtn('bm') + '</div>' +
      '<div class="card dot-list team-list">' + list.map(function (x) {
        return '<a href="#/branch/' + esc(x.g.code) + '">' + lvBadge(x.res.lv) + '<span class="grow ellipsis"><b><span class="tl-code">' + esc(x.g.code) + '</span> ' + esc(x.ev && x.ev.bm_name ? firstName(x.ev.bm_name) : x.g.name) + '</b>' +
          '<span class="tiny muted" style="display:block">' + x.res.parts.map(function (p) { return (p.k === 'eval' ? 'ประเมิน' : p.k === 'team' ? 'ทีม' : 'โค้ช') + ' ' + (p.v == null ? '–' : p.v); }).join(' · ') + '</span></span>' +
          '<b class="small" style="flex:none">' + (x.res.score == null ? '<span class="muted">–</span>' : x.res.score) + '</b></a>';
      }).join('') + '</div><p class="tiny muted" style="margin:6px 4px 0">Level BM = ผลประเมินจาก ASM 60% + ระดับทีม 20% + การโค้ชเดือนนี้ 20% · Lv4 ≥ 90 · Lv3 80–89 · Lv2 70–79 · Lv1 &lt; 70 · น้อยสุดขึ้นก่อน</p>';
  }

  /* ---------------- รายงาน · Skill · Coaching · Level Up ---------------- */
  function catShort(c) { return c.id === 'sale' ? 'ขาย' : c.id === 'lang' ? 'อังกฤษ' : c.name.replace(/^PIA · /, '').replace('Apple Watch', 'Watch'); }
  function repSeg(cur, views) {
    return '<div class="seg rep-tabs">' + views.map(function (v) {
      return '<button class="choice' + (cur === v[0] ? ' on' : '') + '" data-rv="' + v[0] + '" aria-pressed="' + (cur === v[0]) + '">' + v[1] + '</button>';
    }).join('') + '</div>';
  }
  function wireRep(onPick) { app.querySelectorAll('[data-rv]').forEach(function (el) { el.onclick = function () { onPick(el.getAttribute('data-rv')); }; }); }
  // รายชื่อพนักงานจากบันทึกการประเมิน (สาขาล่าสุดของแต่ละคน)
  function staffFromLogs(logs) {
    var m = {}, out = [];
    logs.slice().sort(byDateDesc).forEach(function (l) {
      if (l.type !== 'score' || !l.staff_id || m[l.staff_id]) return;
      m[l.staff_id] = 1; out.push({ id: l.staff_id, name: l.staff_name, position: l.staff_position, branch: l.branch_code });
    });
    return out;
  }
  function hmCell(p) { return p == null ? '<td class="num hm">–</td>' : '<td class="num hm ' + skillCls(p) + '">' + p + '</td>'; }
  // groups = [{ code, name, href, rows: teamLevels(...) }] · byStaff = แสดงรายคน (BM) แทนรายสาขา (ASM)
  function repBody(view, logs, groups, byStaff) {
    var cats = skillCats(), all = [];
    groups.forEach(function (g) { all = all.concat(g.rows); });
    var mk = monthKey(new Date()), unit = byStaff ? 'ทีม' : 'โซน';
    var catAvg = function (rows, c) { return avgOf(rows.map(function (x) { return x.sk[c.id] ? x.sk[c.id].pct : null; })); };
    var h = '';
    if (view === 'skill') {
      var avgs = cats.map(function (c) { return { c: c, p: catAvg(all, c), n: all.filter(function (x) { return x.sk[c.id]; }).length }; });
      var weak = avgs.filter(function (a) { return a.p != null; }).sort(function (a, b) { return a.p - b.p; })[0];
      h += '<div class="row between sec-h"><h2 class="h2">Skill · เฉลี่ยทั้ง' + unit + '</h2><span class="small muted">คะแนนล่าสุดของแต่ละคน</span></div>' +
        '<div class="card skill-list">' + avgs.map(function (a) {
          return '<div><div class="row between"><span>' + esc(skillName(a.c)) + '</span><b class="' + (a.p != null && a.p < 60 ? 'bad' : '') + '">' + (a.p == null ? '–' : a.p) + '</b></div>' +
            '<div class="sbar"><i class="' + (a.p == null ? '' : skillCls(a.p)) + '" style="width:' + (a.p == null ? 0 : Math.max(3, Math.min(100, a.p))) + '%"></i></div><div class="tiny muted">ประเมินแล้ว ' + a.n + ' คน</div></div>';
        }).join('') + '</div>' +
        (weak ? '<p class="small" style="margin:8px 4px 0">หมวดที่ต้องเร่ง · <b class="bad">' + esc(skillName(weak.c)) + ' เฉลี่ย ' + weak.p + '</b></p>' : '') +
        '<div class="row between sec-h"><h2 class="h2">' + (byStaff ? 'รายคน' : 'รายสาขา') + '</h2><span class="small muted">เขียว ≥ 80 · เหลือง 60–79 · แดง &lt; 60</span></div>' +
        '<div class="card" style="padding:0;overflow-x:auto"><table class="tbl hm-tbl"><thead><tr><th>' + (byStaff ? 'พนักงาน' : 'สาขา') + '</th>' + cats.map(function (c) { return '<th class="num">' + esc(catShort(c)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        (byStaff ? groups[0].rows.map(function (x) {
          return '<tr><td><a href="#/staff/' + esc(groups[0].code) + '/' + esc(x.m.id) + '"><b>' + esc(firstName(x.m.name)) + '</b></a></td>' + cats.map(function (c) { return hmCell(x.sk[c.id] ? Number(x.sk[c.id].pct) : null); }).join('') + '</tr>';
        }) : groups.map(function (g) {
          return '<tr><td><a href="' + g.href + '"><b>' + esc(g.code) + '</b> <span class="muted">' + esc(g.name) + '</span></a></td>' + (g.rows.length ? cats.map(function (c) { return hmCell(catAvg(g.rows, c)); }).join('') : '<td colspan="' + cats.length + '" class="small muted">ยังไม่มีผลประเมิน</td>') + '</tr>';
        })).join('') + '</tbody></table></div>';
    } else if (view === 'coach') {
      var inM = function (l) { return l.type === 'score' && monthKey(l.saved_at) === mk; };
      var mLogs = logs.filter(inM), bmL = mLogs.filter(function (l) { return l.bm_name !== 'ASM'; }), asmL = mLogs.filter(function (l) { return l.bm_name === 'ASM'; });
      var ids = {}, ppl = {}; all.forEach(function (x) { ids[x.m.id] = 1; }); mLogs.forEach(function (l) { if (ids[l.staff_id]) ppl[l.staff_id] = 1; });
      var months = [2, 1, 0].map(function (k) { var d = new Date(); return monthKey(new Date(d.getFullYear(), d.getMonth() - k, 1)); });
      var perM = months.map(function (m) { return logs.filter(function (l) { return l.type === 'score' && l.bm_name !== 'ASM' && monthKey(l.saved_at) === m; }).length; });
      var mx = Math.max.apply(null, perM.concat([1]));
      h += '<div class="row between sec-h"><h2 class="h2">Coaching · ' + esc(monthLabel(mk)) + '</h2></div>' +
        '<div class="card fu-stats four">' +
          '<div><span class="tiny muted">BM โค้ช</span><b>' + bmL.length + '</b><span class="tiny muted">ครั้ง</span></div>' +
          '<div><span class="tiny muted">ASM โค้ช</span><b>' + asmL.length + '</b><span class="tiny muted">ครั้ง</span></div>' +
          '<div><span class="tiny muted">ได้รับการโค้ช</span><b>' + Object.keys(ppl).length + '/' + all.length + '</b><span class="tiny muted">คน</span></div>' +
          '<div><span class="tiny muted">เฉลี่ย</span><b class="' + pctColor(avgOf(mLogs.map(function (l) { return l.pct; }))) + '">' + pctTxt(avgOf(mLogs.map(function (l) { return l.pct; }))) + '</b><span class="tiny muted">คะแนน</span></div></div>' +
        '<div class="card" style="margin-top:10px"><div class="small" style="font-weight:600">BM โค้ช 3 เดือนล่าสุด</div><div class="mbars">' + months.map(function (m, i) {
          return '<div><span class="tiny muted">' + esc(monthLabel(m).split(' ')[0]) + '</span><span class="mbar"><i style="width:' + Math.round(perM[i] / mx * 100) + '%"></i></span><b class="small">' + perM[i] + '</b></div>';
        }).join('') + '</div></div>';
      if (byStaff) {
        var rows = groups[0].rows.map(function (x) {
          var mine = logs.filter(function (l) { return String(l.staff_id) === String(x.m.id) && l.type === 'score'; }).sort(byDateDesc);
          return { x: x, n: mine.filter(inM).length, last: mine[0] };
        }).sort(function (a, b) { return a.n - b.n; });
        h += '<div class="row between sec-h"><h2 class="h2">รายคน · เดือนนี้</h2><span class="small muted">ยังไม่ได้โค้ชขึ้นก่อน</span></div>' +
          '<div class="card dot-list team-list">' + rows.map(function (r) {
            return '<a href="#/staff/' + esc(groups[0].code) + '/' + esc(r.x.m.id) + '">' + lvBadge(r.x.lv) + '<span class="grow ellipsis"><b>' + esc(r.x.m.name) + '</b> <span class="tiny muted">' + (r.last ? 'ล่าสุด ' + esc(shortDay(r.last.saved_at)) : 'ยังไม่เคยประเมิน') + '</span></span>' +
              (r.n ? '<span class="chip blue">' + r.n + ' ครั้ง</span>' : '<span class="chip orange">ยังไม่ได้โค้ช</span>') + '</a>';
          }).join('') + '</div>';
      } else {
        var brs = groups.map(function (g) {
          var gl = mLogs.filter(function (l) { return String(l.branch_code) === String(g.code); });
          var bm = gl.filter(function (l) { return l.bm_name !== 'ASM'; }), pp = {}; gl.forEach(function (l) { pp[l.staff_id] = 1; });
          var last = logs.filter(function (l) { return String(l.branch_code) === String(g.code) && l.type === 'score' && l.bm_name !== 'ASM'; }).sort(byDateDesc)[0];
          return { g: g, bm: bm.length, asm: gl.length - bm.length, pp: Object.keys(pp).length, avg: avgOf(gl.map(function (l) { return l.pct; })), last: last };
        }).sort(function (a, b) { return a.bm - b.bm; });
        h += '<div class="row between sec-h"><h2 class="h2">รายสาขา · เดือนนี้</h2><span class="small muted">BM โค้ชน้อยสุดขึ้นก่อน</span></div>' +
          '<div class="card" style="padding:0;overflow-x:auto"><table class="tbl hm-tbl"><thead><tr><th>สาขา</th><th class="num">BM</th><th class="num">ASM</th><th class="num">คน</th><th class="num">เฉลี่ย</th><th class="num">ล่าสุด</th></tr></thead><tbody>' +
          brs.map(function (r) {
            return '<tr><td><a href="#/branch/' + esc(r.g.code) + '"><b>' + esc(r.g.code) + '</b> <span class="muted">' + esc(r.g.name) + '</span></a></td>' +
              '<td class="num ' + (r.bm ? '' : 'bad') + '">' + r.bm + '</td><td class="num">' + r.asm + '</td><td class="num">' + r.pp + '</td>' +
              '<td class="num ' + pctColor(r.avg) + '">' + pctTxt(r.avg) + '</td><td class="num small">' + (r.last ? esc(shortDay(r.last.saved_at)) : '<span class="bad">–</span>') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
    } else if (view === 'level') {
      var cnt = { 4: 0, 3: 0, 2: 0, 1: 0, 0: 0 }; all.forEach(function (x) { cnt[x.lv ? x.lv.n : 0]++; });
      var ups = all.filter(function (x) { return x.lv && x.prev && x.lv.n > x.prev.n; }), downs = all.filter(function (x) { return x.lv && x.prev && x.lv.n < x.prev.n; });
      var low = all.filter(function (x) { return x.lv && x.lv.n === 1; }).sort(function (a, b) { return a.lv.avg - b.lv.avg; });
      var codeOf = function (x) { return byStaff ? groups[0].code : x.m.branch; };
      var person = function (x, tail) { return '<a href="#/staff/' + esc(codeOf(x)) + '/' + esc(x.m.id) + '">' + lvBadge(x.lv) + '<span class="grow ellipsis"><b>' + esc(x.m.name) + '</b>' + (byStaff ? '' : ' <span class="tiny muted">' + esc(codeOf(x)) + '</span>') + '</span><span style="flex:none">' + tail + '</span></a>'; };
      h += '<div class="row between sec-h"><h2 class="h2">Level Up · ทั้ง' + unit + ' <span class="small muted" style="font-weight:400">' + all.length + ' คน</span></h2>' + lvHelpBtn() + '</div>' +
        '<div class="card lv-sum" style="margin-top:0">' + LEVELS.map(function (L) { return '<div>' + lvBadge(L) + '<b>' + cnt[L.n] + '</b><span class="tiny muted">' + L.name + '</span></div>'; }).join('') +
        '<div><span class="lv l0">–</span><b>' + cnt[0] + '</b><span class="tiny muted">ยังไม่ประเมิน</span></div></div>' +
        '<p class="small" style="margin:8px 4px 0"><span class="chip green">↑ เลื่อนขึ้นเดือนนี้ ' + ups.length + ' คน</span> ' + (downs.length ? '<span class="chip orange">↓ ลดลง ' + downs.length + ' คน</span>' : '') + '</p>';
      if (!byStaff) {
        h += '<div class="row between sec-h"><h2 class="h2">รายสาขา</h2><span class="small muted">สัดส่วนเลเวลของทีม</span></div>' +
          '<div class="card dot-list">' + groups.map(function (g) {
            var c = { 4: 0, 3: 0, 2: 0, 1: 0 }, n = 0; g.rows.forEach(function (x) { if (x.lv) { c[x.lv.n]++; n++; } });
            var avg = avgOf(g.rows.map(function (x) { return x.lv ? x.lv.avg : null; }));
            return '<a href="' + g.href + '"><span class="ellipsis" style="width:38%;flex:none"><span class="tl-code">' + esc(g.code) + '</span> ' + esc(g.name) + '</span>' +
              (n ? '<span class="lvbar grow">' + [4, 3, 2, 1].map(function (k) { return c[k] ? '<i class="l' + k + '" style="flex:' + c[k] + '" title="Lv' + k + ' ' + c[k] + ' คน">' + c[k] + '</i>' : ''; }).join('') + '</span>' : '<span class="grow tiny muted">ยังไม่ประเมิน</span>') +
              '<span class="tiny muted" style="width:34px;text-align:right;flex:none">' + (avg == null ? '' : avg) + '</span></a>';
          }).join('') + '</div><p class="tiny muted" style="margin:6px 4px 0">แถบสี = จำนวนคนแต่ละเลเวล · ตัวเลขท้าย = คะแนนเฉลี่ยทีม</p>';
      }
      h += '<div class="row between sec-h"><h2 class="h2">เลื่อนเลเวลเดือนนี้</h2><span class="small muted">' + ups.length + ' คน</span></div>' +
        '<div class="card dot-list team-list">' + (ups.length ? ups.map(function (x) { return person(x, lvMove(x.lv, x.prev)); }).join('') : '<p class="small muted" style="margin:0;padding:12px 4px">ยังไม่มีคนเลื่อนเลเวลเดือนนี้</p>') + '</div>' +
        '<div class="row between sec-h"><h2 class="h2">ต้องดูแล · Lv1 Starter</h2><span class="small muted">' + low.length + ' คน</span></div>' +
        '<div class="card dot-list team-list">' + (low.length ? low.slice(0, 15).map(function (x) {
          var w = x.weak ? skillName(cats.filter(function (c) { return c.id === x.weak.k; })[0] || { id: x.weak.k, name: x.weak.k }) + ' ' + x.weak.p : '';
          return person(x, '<span class="tiny bad">' + esc(w) + '</span>');
        }).join('') : '<p class="small muted" style="margin:0;padding:12px 4px">ไม่มีพนักงาน Lv1</p>') + '</div>';
    }
    if (!byStaff) h += '<p class="tiny muted" style="margin:10px 4px 0">นับเฉพาะพนักงานที่มีผลประเมินในระบบ · แตะสาขาเพื่อดูทีม</p>';
    return h;
  }
  function zoneGroups(logs) {
    var staff = staffFromLogs(logs);
    return BRANCHES.map(function (b) {
      var mem = staff.filter(function (s) { return String(s.branch) === String(b.code); });
      return { code: b.code, name: b.name.replace(/^Studio ?7-?/, ''), href: '#/team/' + b.code, rows: teamLevels(mem, logs.filter(function (l) { return String(l.branch_code) === String(b.code); })) };
    });
  }
  function viewBmReport() {
    var u = user(), code = u.branch, views = [['skill', 'Skill'], ['coach', 'Coaching'], ['level', 'Level Up']], cur = store('mp_rep_bm') || 'skill';
    app.innerHTML = '<div class="wrap">' + header('สาขา ' + code + ' · รายงานทีม', 'รายงาน') + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadTeam(code), api({ action: 'logs', branch: code, limit: 3000 })]).then(function (r) {
      var logs = r[1].logs || [], team = r[0].filter(function (m) { return String(m.id) !== String(u.id); });
      var rows = teamLevels(team, logs).sort(function (a, b) { return (a.lv ? a.lv.n : 9) - (b.lv ? b.lv.n : 9) || (a.lv ? a.lv.avg : 0) - (b.lv ? b.lv.avg : 0); });
      var groups = [{ code: code, name: '', href: '#/team', rows: rows }];
      var draw = function () {
        $('#body').innerHTML = repSeg(cur, views) + repBody(cur, logs, groups, true);
        wireRep(function (v) { cur = v; store('mp_rep_bm', v); draw(); });
      };
      draw();
    }).catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  /* ---------------- BM · หน้าแรก ---------------- */
  var BM_TOOLS = [
    ['score', 'ประเมินพนักงาน', 'การขายหน้าร้าน · PIA Mac / iPad / iPhone / Watch / AirPods · ภาษาอังกฤษ'],
    ['roleplay', 'Role-play', 'สุ่มโจทย์ตามอุปกรณ์ · จับเวลา 10 นาที'],
    ['history', 'ประวัติการฝึกทีม', 'ใครฝึกเรื่องอะไรไปแล้วบ้าง'],
    ['objection', 'การ์ดข้อโต้แย้ง', 'ฝึกตอบใน 1 ประโยค'],
    ['democards', 'การ์ดคำถาม Demo', 'คำถามลูกค้าระหว่าง Demo']
  ];

  function viewBmHome() {
    var u = user(), b = branch(u.branch) || { code: u.branch, name: u.branchName || '' }, mk = monthKey(new Date()), tdKey = 'mp_todo_bm_' + b.code + '_' + mk;
    app.innerHTML = '<div class="wrap">' + header((u.position || 'BM') + ' สาขา ' + b.code + ' · ' + monthLabel(mk), 'สวัสดี คุณ' + firstName(u.name)) +
      '<div id="mylv"></div><div id="todo">' + loading() + '</div>' +
      '<div class="row between sec-h"><h2 class="h2">ทีมของฉัน · Level Up</h2><span class="row" style="gap:10px">' + lvHelpBtn() + '<a class="small" href="#/team">ทั้งหมด ›</a></span></div><div id="team">' + loading() + '</div>' +
      '<div class="row between sec-h"><h2 class="h2">ผลประเมินจาก ASM</h2></div><div id="audit">' + loading() + '</div><div id="bmeval" style="margin-top:12px"></div></div>';
    wireHeader();
    bmEvalCard($('#bmeval'));
    var evP = api({ action: 'evals', branch: b.code, limit: 20 }).catch(function () { return { evals: [] }; });
    api({ action: 'audits', branch: b.code, limit: 1 }).then(function (j) {
      var a = (j.audits || [])[0];
      $('#audit').innerHTML = a ?
        '<a class="card dark" href="#/branch/' + b.code + '" style="display:block;color:#fff"><div class="row between"><span class="small muted">ผลประเมินหน้าร้านจาก ASM · ' + fmtDate(a.saved_at) + '</span><span class="small" style="color:#8FB2FF">ดูรายละเอียด ›</span></div>' +
        '<div class="row" style="align-items:baseline;gap:12px;margin-top:4px"><span style="font-size:36px;font-weight:700;color:' + (Number(a.total_pct) >= PASS_LINE ? '#8FB2FF' : '#FF9B5C') + '">' + a.total_pct + '%</span>' +
        '<span class="small muted">ต้องแก้ ' + a.fail_count + ' ข้อ</span></div>' + sectionBars(a, true) + '</a>' :
        '<div class="card"><b>ยังไม่มีผลประเมินหน้าร้าน</b><p class="small muted" style="margin:4px 0 0">เมื่อ ASM ประเมินสาขานี้แล้ว ผลจะแสดงที่นี่</p></div>';
    }).catch(function (e) { $('#audit').innerHTML = '<div class="alert">โหลดผลประเมินไม่ได้: ' + esc(e.message) + '</div>'; });

    Promise.all([loadTeam(b.code), api({ action: 'logs', branch: b.code, limit: 3000 }), evP]).then(function (r) {
      var team = r[0].filter(function (m) { return String(m.id) !== String(u.id); }), logs = r[1].logs || [], ev = (r[2].evals || []).slice().sort(byDateDesc)[0];
      var myEv = (r[2].evals || []).filter(function (e) { return String(e.bm_id) === String(u.id); }).sort(byDateDesc)[0] || null;
      var lvRows = teamLevels(team, logs);
      $('#mylv').innerHTML = bmLevelCard(bmLevelCalc(myEv, lvRows, logs), 'Level ของฉัน · ' + (u.position || 'BM'));
      var month = logs.filter(function (l) { return monthKey(l.saved_at) === mk && l.type === 'score' && l.bm_name !== 'ASM'; });
      var scored = {}; month.forEach(function (l) { scored[l.staff_id] = 1; });
      var notYet = team.filter(function (m) { return !scored[m.id]; });
      var rows = teamLevels(team, logs);
      var todos = [];
      var reds = rows.filter(function (x) { return healthOf(x, logs).g === 'r'; });
      if (reds.length) todos.push({ id: 'health-' + reds.map(function (x) { return x.m.id; }).join('-'), href: '#/team', t: 'เร่งด่วน ' + reds.length + ' คน', s: 'ตรวจสุขภาพทีม', sub: reds.slice(0, 6).map(function (x) { return firstName(x.m.name) + ' (' + healthOf(x, logs).issue.replace(/^PIA · /, '').split(' · ')[0] + ')'; }).join(' · ') });
      if (notYet.length) todos.push({ id: 'eval', href: '#/bm/score/' + notYet[0].id, t: 'ประเมินพนักงาน ' + notYet.length + ' คน', s: 'ยังไม่ประเมินเดือนนี้', sub: notYet.slice(0, 6).map(function (m) { return firstName(m.name); }).join(' · ') + (notYet.length > 6 ? ' …' : '') });
      if (ev && String(ev.agreements || '').trim()) todos.push({ id: 'fu-' + ev.eval_id, href: '#/bmeval/' + ev.eval_id, t: 'Follow-up กับ ASM', s: 'ข้อตกลง ' + shortDay(ev.saved_at), sub: String(ev.agreements).replace(/\s+/g, ' ').slice(0, 80) });
      var cats = skillCats(), weakCats = cats.map(function (c) { return { c: c, n: rows.filter(function (x) { return x.sk[c.id] && Number(x.sk[c.id].pct) < 60; }) }; }).filter(function (x) { return x.n.length >= 2; }).sort(function (a, b) { return b.n.length - a.n.length; });
      weakCats.slice(0, 2).forEach(function (x) { todos.push({ id: 'weak-' + x.c.id, href: '#/team', t: skillName(x.c) + ' ต่ำ ' + x.n.length + ' คน', s: 'คะแนน < 60', sub: x.n.map(function (y) { return firstName(y.m.name); }).join(' · ') }); });
      var done = store(tdKey) || {};
      todos.sort(function (p, q) { return (done[p.id] ? 1 : 0) - (done[q.id] ? 1 : 0); });
      $('#todo').innerHTML = '<div class="row between sec-h" style="margin-top:4px"><h2 class="h2">งานที่ต้องทำ</h2><span class="small muted">' + todos.filter(function (t) { return !done[t.id]; }).length + ' เรื่อง</span></div>' +
        '<div class="card todo-list">' + (todos.length ? todos.map(function (t) {
          var ok = !!done[t.id];
          return '<div class="todo' + (ok ? ' done' : '') + '"><button class="cb" data-todo="' + esc(t.id) + '" aria-pressed="' + ok + '" aria-label="ทำแล้ว: ' + esc(t.t) + '">' + (ok ? ICON_CHECK : '') + '</button>' +
            '<a href="' + t.href + '" class="grow"><b>' + esc(t.t) + '</b> <span class="small">· ' + esc(t.s) + '</span>' + (t.sub ? '<span class="tiny muted" style="display:block">' + esc(t.sub) + '</span>' : '') + '</a></div>';
        }).join('') : '<p class="small muted" style="margin:4px 0">ไม่มีงานค้าง · ทีมประเมินครบแล้วเดือนนี้</p>') + '</div>';
      app.querySelectorAll('[data-todo]').forEach(function (el) {
        el.onclick = function () { var k = el.getAttribute('data-todo'), dn = store(tdKey) || {}; if (dn[k]) delete dn[k]; else dn[k] = 1; store(tdKey, dn); viewBmHome(); };
      });
      rows.sort(function (a, b) { var mv = function (x) { return x.lv && x.prev && x.lv.n !== x.prev.n ? 0 : 1; }; return mv(a) - mv(b) || (a.lv ? a.lv.n : 9) - (b.lv ? b.lv.n : 9); });
      $('#team').innerHTML = '<div class="card dot-list team-list">' + (rows.length ? teamRows(rows.slice(0, 6), b.code) : '<p class="small muted">ไม่พบรายชื่อพนักงาน</p>') + '</div>';
    }).catch(function (e) { $('#todo').innerHTML = ''; $('#team').innerHTML = '<div class="alert">โหลดข้อมูลทีมไม่ได้: ' + esc(e.message) + '</div>'; });
  }

  /* ---------------- BM · ประเมินพนักงาน 10 ข้อ ---------------- */
  function viewBmScore(preId, branchCode) {
    var u = user(), items = C.scoreItems || [], code = branchCode || u.branch, isAm = u.role === 'ASM';
    var rp = store('mp_rp'); store('mp_rp', null);
    var ALLCATS = C.scoreCats || [{ id: 'sale', name: 'การขายหน้าร้าน' }];
    var CATS = ALLCATS.filter(function (c) { return !c.hidden; });
    var st = { team: null, staffId: preId || (rp && rp.staffId) || '', cat: 'sale', marks: {}, nums: {}, sel: {}, other: {}, guide: {}, note: '', topic: rp ? 'Role-play · ' + rp.who : '', saving: false, hist: [] };
    // หมวดให้คะแนน 1–5 (เช่น ความรู้ Mac) · รายการข้อแบบแบน
    function isTopic(c, t) { return !!t && (t === c.topic || (c.alias || []).indexOf(t) >= 0); }
    function catOf(id) { return CATS.filter(function (c) { return c.id === id; })[0] || CATS[0]; }
    function flat(c) { var out = []; (c.groups || []).forEach(function (g, gi) { g.items.forEach(function (it, ii) { out.push({ k: gi + '-' + ii, t: it.t, g: g.name, w: it.w || 0 }); }); }); return out; }
    app.innerHTML = '<div class="wrap">' + header('สาขา ' + code + ' · ' + (isAm ? 'ASM' : u.name), 'ประเมินพนักงาน', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadTeam(code), api({ action: 'logs', branch: code, type: 'score', limit: 300 }).catch(function () { return { logs: [] }; })])
      .then(function (r) { st.team = r[0]; st.hist = r[1].logs || []; draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดรายชื่อไม่ได้: ' + esc(e.message) + '</div>'; });

    function catTabs() {
      return CATS.length < 2 ? '' : '<div class="field" style="margin-top:12px"><label>หมวดที่ประเมิน</label><div class="seg cat-tabs" style="margin-top:6px">' + CATS.map(function (c) {
        return '<button class="choice' + (st.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (st.cat === c.id) + '">' + esc(c.name) + '</button>';
      }).join('') + '</div>' + (catOf(st.cat).sub ? '<p class="tiny muted" style="margin:6px 4px 0">' + esc(catOf(st.cat).sub) + '</p>' : '') + '</div>';
    }
    function draw() {
      if (catOf(st.cat).scale) return drawScale();
      if (catOf(st.cat).check) return drawCheck();
      var who = st.team.filter(function (m) { return m.id === st.staffId; })[0];
      var p = 0, f = 0; items.forEach(function (t, i) { if (st.marks[i] === 'pass') p++; else if (st.marks[i] === 'fail') f++; });
      var all = p + f === items.length, pct = p + f ? Math.round(p / (p + f) * 100) : null;
      var grade = !all ? 'ให้คะแนนให้ครบ ' + items.length + ' ข้อ' : pct === 100 ? 'เกรด A · พร้อมขายจริง' : pct >= 80 ? 'เกรด B · ใกล้แล้ว' : pct >= 60 ? 'เกรด C · ฝึกซ้ำสัปดาห์นี้' : 'เกรด D · โค้ชตัวต่อตัว';
      var prev = who ? st.hist.filter(function (l) { return l.staff_id === who.id && !ALLCATS.some(function (c) { return isTopic(c, l.topic); }); }).slice(0, 3) : [];
      var html =
        '<div class="field"><label for="emp">พนักงาน</label>' + staffSelect('emp', st.team, st.staffId) + '</div>' + catTabs() +
        (st.topic ? '<div class="row" style="margin-top:8px"><span class="chip blue">' + esc(st.topic) + '</span></div>' : '') +
        (prev.length ? '<p class="small muted" style="margin:8px 4px 0">ครั้งก่อน: ' + prev.map(function (l) { return fmtDate(l.saved_at).split(' ').slice(0, 2).join(' ') + ' <b class="' + pctColor(l.pct) + '">' + l.pct + '%</b>'; }).join(' · ') + '</p>' : '') +
        '<div style="margin-top:12px">' + items.map(function (t, i) {
          var v = st.marks[i];
          return '<div class="item ' + (v || '') + '"><div class="q"><span class="n">' + (i + 1) + '</span><span>' + esc(t) + '</span></div>' +
            '<div class="pf"><button data-i="' + i + '" data-v="pass" class="' + (v === 'pass' ? 'on-pass' : '') + '" aria-pressed="' + (v === 'pass') + '">ผ่าน</button>' +
            '<button data-i="' + i + '" data-v="fail" class="' + (v === 'fail' ? 'on-fail' : '') + '" aria-pressed="' + (v === 'fail') + '">ไม่ผ่าน</button></div></div>';
        }).join('') + '</div>' +
        '<div class="card dark" style="margin-top:12px"><div class="row between"><span class="small muted">คะแนน</span><span style="font-size:28px;font-weight:700;color:' + (pct != null && pct < PASS_LINE ? '#FF9B5C' : '#8FB2FF') + '">' + p + '/' + items.length + '</span></div><div class="small" style="margin-top:2px">' + esc(grade) + '</div></div>' +
        '<div class="field" style="margin-top:12px"><label for="note">โน้ตโค้ช</label><textarea id="note" class="input" placeholder="เช่น จุดที่ทำได้ดี และสิ่งที่จะฝึกต่อ">' + esc(st.note) + '</textarea></div>';
      var ready = who && all && !st.saving;
      html += '</div><div class="bottombar"><div class="inner"><button class="btn" id="save"' + (ready ? '' : ' disabled') + '>' + (st.saving ? 'กำลังบันทึก…' : !who ? 'เลือกพนักงานก่อน' : !all ? 'ยังเหลือ ' + (items.length - p - f) + ' ข้อ' : 'บันทึกผล') + '</button></div></div>';
      $('#body').innerHTML = html;
      wireCommon();
      app.querySelectorAll('[data-i]').forEach(function (el) {
        el.onclick = function () { var i = el.getAttribute('data-i'), v = el.getAttribute('data-v'); st.marks[i] = st.marks[i] === v ? undefined : v; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      $('#note').oninput = function (e) { st.note = e.target.value; };
      $('#save').onclick = function () {
        if (!ready) return;
        st.saving = true; draw();
        var answers = {}, failed = [];
        items.forEach(function (t, i) { answers[i] = st.marks[i]; if (st.marks[i] === 'fail') failed.push(t); });
        saveLog({ type: 'score', branch: code, staffId: who.id, staffName: who.name, staffPosition: who.position, topic: st.topic, score: p, maxScore: items.length, pct: pct, failedItems: failed, note: st.note, answers: answers })
          .then(function () { toast('บันทึกผลของ ' + firstName(who.name) + ' แล้ว'); go(isAm ? '#/history/' + code : st.topic ? '#/bm/history' : '#/'); })
          .catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
      };
    }
    function wireCommon() {
      $('#emp').onchange = function (e) { st.staffId = e.target.value; draw(); };
      app.querySelectorAll('[data-cat]').forEach(function (el) { el.onclick = function () { st.cat = el.getAttribute('data-cat'); var y = window.scrollY; draw(); window.scrollTo(0, y); }; });
    }
    // เช็กลิสต์ Demo (ติ๊กได้หลายตัวเลือก)
    function drawCheck() {
      var c = catOf(st.cat), G = c.groups || [];
      var who = st.team.filter(function (m) { return m.id === st.staffId; })[0];
      var picked = function (gi) { var o = st.sel[gi] || {}; return Object.keys(o).filter(function (k) { return o[k]; }).length + (String(st.other[gi] || '').trim() ? 1 : 0); };
      var max = 0, sum = 0;
      G.forEach(function (g, gi) { if (g.mode !== 'score') return; max += g.options.length; var o = st.sel[gi] || {}; g.options.forEach(function (x, oi) { if (o[oi]) sum++; }); });
      var left = G.filter(function (g, gi) { return !picked(gi); }).length, all = !left;
      var pct = max ? Math.round(sum / max * 100) : null;
      var grade = pct >= 90 ? 'เกรด A · พร้อมขายจริง' : pct >= 80 ? 'เกรด B · ใกล้แล้ว' : pct >= 60 ? 'เกรด C · ฝึกซ้ำสัปดาห์นี้' : 'เกรด D · ต้องโค้ชใหม่';
      var prev = who ? st.hist.filter(function (l) { return l.staff_id === who.id && isTopic(c, l.topic); }).slice(0, 3) : [];
      var html =
        '<div class="field"><label for="emp">พนักงาน</label>' + staffSelect('emp', st.team, st.staffId) + '</div>' + catTabs() +
        (prev.length ? '<p class="small muted" style="margin:8px 4px 0">' + esc(c.name) + ' ครั้งก่อน: ' + prev.map(function (l) { return fmtDate(l.saved_at).split(' ').slice(0, 2).join(' ') + ' <b class="' + pctColor(l.pct) + '">' + l.pct + '%</b>'; }).join(' · ') + '</p>' : '');
      G.forEach(function (g, gi) {
        var o = st.sel[gi] || {};
        html += '<div class="card" style="margin-top:12px"><div class="row between" style="align-items:flex-start;gap:8px"><b style="flex:1">' + (gi + 1) + '. ' + esc(g.name) + '</b>' +
          (g.mode === 'score' ? '<span class="chip blue" style="flex:none">นับคะแนน</span>' : '<span class="chip" style="flex:none">ข้อมูลลูกค้า</span>') + '</div>' +
          '<div class="ck">' + g.options.map(function (x, oi) {
            return '<label class="' + (o[oi] ? 'on' : '') + '"><input type="checkbox" data-g="' + gi + '" data-o="' + oi + '"' + (o[oi] ? ' checked' : '') + '><span>' + esc(x) + '</span></label>';
          }).join('') +
          '<input class="input" data-oth="' + gi + '" placeholder="อื่น ๆ (ถ้ามี)" value="' + esc(st.other[gi] || '') + '" style="margin-top:6px"></div></div>';
      });
      html += '<div class="card dark" style="margin-top:12px"><div class="row between"><span class="small muted">ถามความต้องการ + ทำไมต้องใช้ Apple Watch</span><span style="font-size:28px;font-weight:700;color:' + (pct != null && pct < PASS_LINE ? '#FF9B5C' : '#8FB2FF') + '">' + sum + '/' + max + '</span></div><div class="small" style="margin-top:4px">' + pct + '% · ' + grade + '</div></div>' +
        '<div class="field" style="margin-top:12px"><label for="note">โน้ตโค้ช</label><textarea id="note" class="input" placeholder="เช่น ยังไม่พูดเรื่องความปลอดภัย / SOS · ให้ฝึก Demo ตรวจจับการล้ม">' + esc(st.note) + '</textarea></div>';
      var ready = who && all && !st.saving;
      html += '<div class="bottombar"><div class="inner"><button class="btn" id="save"' + (ready ? '' : ' disabled') + '>' + (st.saving ? 'กำลังบันทึก…' : !who ? 'เลือกพนักงานก่อน' : !all ? 'ยังเหลือ ' + left + ' ข้อที่ยังไม่ได้ติ๊ก' : 'บันทึกผล ' + esc(c.name)) + '</button></div></div>';
      $('#body').innerHTML = html;
      wireCommon();
      app.querySelectorAll('[data-g]').forEach(function (el) {
        el.onchange = function () { var gi = el.getAttribute('data-g'); st.sel[gi] = st.sel[gi] || {}; st.sel[gi][el.getAttribute('data-o')] = el.checked; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      app.querySelectorAll('[data-oth]').forEach(function (el) {
        el.oninput = function () { st.other[el.getAttribute('data-oth')] = el.value; };
        el.onchange = function () { var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      $('#note').oninput = function (e) { st.note = e.target.value; };
      $('#save').onclick = function () {
        if (!ready) return;
        st.saving = true; draw();
        var answers = { cat: c.id }, failed = [];
        G.forEach(function (g, gi) {
          var o = st.sel[gi] || {};
          answers[gi] = { q: g.name, picked: g.options.filter(function (x, oi) { return o[oi]; }), other: String(st.other[gi] || '').trim() };
          if (g.mode === 'score') g.options.forEach(function (x, oi) { if (!o[oi]) failed.push(c.name + ': ไม่ได้' + (gi === 1 ? 'ถาม ' : 'พูดเรื่อง ') + x); });
        });
        saveLog({ type: 'score', branch: code, staffId: who.id, staffName: who.name, staffPosition: who.position, topic: c.topic || c.name, score: sum, maxScore: max, pct: pct, failedItems: failed, note: st.note, answers: answers })
          .then(function () { toast('บันทึกผล ' + c.name + ' ของ ' + firstName(who.name) + ' แล้ว'); go(isAm ? '#/history/' + code : '#/bm/history'); })
          .catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
      };
    }
    // หมวดให้คะแนน 1–5
    function drawScale() {
      var c = catOf(st.cat), F = flat(c), max = c.weighted ? 100 : F.length * c.scale;
      var who = st.team.filter(function (m) { return m.id === st.staffId; })[0];
      var ptsOf = function (x) { var v = st.nums[x.k] || 0; return c.weighted ? x.w * v / c.scale : v; };
      var done = F.filter(function (x) { return st.nums[x.k]; }).length, sum = Math.round(F.reduce(function (t, x) { return t + ptsOf(x); }, 0) * 10) / 10;
      var all = done === F.length, pct = done ? Math.round(sum / max * 100) : null;
      var GL = c.grades || ['เกรด A · พร้อมขายจริง', 'เกรด B · ใกล้แล้ว', 'เกรด C · ฝึกซ้ำสัปดาห์นี้', 'เกรด D · ต้องโค้ชใหม่'];
      var grade = !all ? 'ให้คะแนนให้ครบ ' + F.length + ' ข้อ' : pct >= 90 ? GL[0] : pct >= 80 ? GL[1] : pct >= 60 ? GL[2] : GL[3];
      var prev = who ? st.hist.filter(function (l) { return l.staff_id === who.id && isTopic(c, l.topic); }).slice(0, 3) : [];
      var html =
        '<div class="field"><label for="emp">พนักงาน</label>' + staffSelect('emp', st.team, st.staffId) + '</div>' + catTabs() +
        (prev.length ? '<p class="small muted" style="margin:8px 4px 0">' + esc(c.name) + ' ครั้งก่อน: ' + prev.map(function (l) { return fmtDate(l.saved_at).split(' ').slice(0, 2).join(' ') + ' <b class="' + pctColor(l.pct) + '">' + l.pct + '%</b>'; }).join(' · ') + '</p>' : '');
      var n = 0;
      (c.groups || []).forEach(function (g, gi) {
        var gPts = g.items.reduce(function (t, it, ii) { var v = st.nums[gi + '-' + ii] || 0; return t + (c.weighted ? (it.w || 0) * v / c.scale : v); }, 0);
        var gMax = c.weighted ? g.items.reduce(function (t, it) { return t + (it.w || 0); }, 0) : g.items.length * c.scale;
        html += '<div class="row between" style="margin:18px 4px 6px"><h2 class="h2">' + esc(g.name) + '</h2><span class="small muted">' + (Math.round(gPts * 10) / 10) + '/' + gMax + '</span></div>';
        if (g.rubric) html += '<details class="small muted" style="margin:0 4px 8px"><summary style="cursor:pointer;color:var(--blue-text)">เกณฑ์ให้คะแนน 1–5</summary><ol style="margin:6px 0 0;padding-left:20px">' + g.rubric.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></details>';
        g.items.forEach(function (it, ii) {
          var k = gi + '-' + ii, v = st.nums[k]; n++;
          html += '<div class="item ' + (v ? (v >= 4 ? 'pass' : v <= 2 ? 'fail' : '') : '') + '"><div class="q"><span class="n">' + n + '</span><span>' + esc(it.t) + (it.hint ? '<span class="small muted" style="display:block">' + esc(it.hint) + '</span>' : '') + (it.w ? '<span class="tiny muted" style="display:block;margin-top:2px">น้ำหนัก ' + it.w + '%</span>' : '') + '</span></div>' +
            (it.guide ? '<button type="button" class="guide-btn" data-guide="' + k + '" aria-expanded="' + (!!st.guide[k]) + '">' + (st.guide[k] ? 'ซ่อนแนวทาง' : 'แนวทางการแนะนำ') + '</button><div class="guide" id="g-' + k + '"' + (st.guide[k] ? '' : ' hidden') + '>' + esc(it.guide) + '</div>' : '') +
            (it.rubric ? '<details class="small muted" style="margin-top:6px"><summary style="cursor:pointer;color:var(--blue-text)">เกณฑ์ให้คะแนนข้อนี้</summary><ol style="margin:6px 0 0;padding-left:20px">' + it.rubric.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></details>' : '') +
            '<div class="sc5" role="group" aria-label="คะแนน 1 ถึง 5">' + [1, 2, 3, 4, 5].map(function (x) { return '<button data-k="' + k + '" data-n="' + x + '" class="' + (v === x ? 'on' : '') + '" aria-pressed="' + (v === x) + '">' + x + '</button>'; }).join('') + '</div></div>';
        });
      });
      if (c.extra) {
        var X = c.extra, xs = st.sel.x3 || {};
        html += '<div class="card" style="margin-top:16px"><b>' + esc(X.q) + '</b><div class="tiny muted">ไม่บังคับ · ติ๊กภาษาที่พูดได้ แล้วเลือกระดับ</div>' +
          (X.guide ? '<button type="button" class="guide-btn" data-guide="x3" aria-expanded="' + (!!st.guide.x3) + '">' + (st.guide.x3 ? 'ซ่อนแนวทาง' : 'แนวทางการแนะนำ') + '</button><div class="guide" id="g-x3"' + (st.guide.x3 ? '' : ' hidden') + '>' + esc(X.guide) + '</div>' : '') +
          '<div class="ck">' + X.langs.concat(['อื่น ๆ']).map(function (L, li) {
            var on = !!xs[li];
            return '<label class="' + (on ? 'on' : '') + '"><input type="checkbox" data-x3="' + li + '"' + (on ? ' checked' : '') + '><span>' + esc(L) + '</span></label>' +
              (on ? (li === X.langs.length ? '<input class="input" id="x3Other" placeholder="ภาษาอะไร" value="' + esc(st.other.x3 || '') + '">' : '') +
                '<div class="sc5" style="margin:0 0 6px">' + X.levels.map(function (t, i) { return '<button type="button" class="' + ((st.nums['x3-' + li] || 0) === i + 1 ? 'on' : '') + '" data-x3l="' + li + '" data-n="' + (i + 1) + '" title="' + esc(t) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
                '<div class="tiny muted" style="margin:-2px 2px 6px">' + (st.nums['x3-' + li] ? 'ระดับ ' + st.nums['x3-' + li] + ' · ' + esc(X.levels[st.nums['x3-' + li] - 1]) : X.levels.map(function (t, i) { return (i + 1) + ' = ' + t; }).join(' · ')) + '</div>' : '');
          }).join('') + '</div></div>';
      }
      if (c.learn) {
        var lo = st.sel.learn || {};
        html += '<div class="card" style="margin-top:16px"><b>' + esc(c.learn.q) + '</b><div class="tiny muted">ไม่บังคับ · ติ๊กได้หลายข้อ</div><div class="ck">' + c.learn.options.map(function (x, oi) {
          return '<label class="' + (lo[oi] ? 'on' : '') + '"><input type="checkbox" data-learn="' + oi + '"' + (lo[oi] ? ' checked' : '') + '><span>' + esc(x) + '</span></label>';
        }).join('') + '<input class="input" id="learnOther" placeholder="อื่น ๆ (ถ้ามี)" value="' + esc(st.other.learn || '') + '" style="margin-top:6px"></div></div>';
      }
      html += '<div class="card dark" style="margin-top:12px"><div class="row between"><span class="small muted">คะแนน ' + esc(c.name) + '</span><span style="font-size:28px;font-weight:700;color:' + (pct != null && pct < PASS_LINE ? '#FF9B5C' : '#8FB2FF') + '">' + sum + '/' + max + '</span></div><div class="small" style="margin-top:4px">' + (pct == null ? '' : pct + '% · ') + grade + '</div></div>' +
        '<div class="field" style="margin-top:12px"><label for="note">สิ่งที่ต้องพัฒนา / โน้ตโค้ช</label><textarea id="note" class="input" placeholder="เช่น ยังเปรียบเทียบ macOS กับ Windows ไม่ได้ · นัดฝึกวันพฤหัส">' + esc(st.note) + '</textarea></div>';
      var ready = who && all && !st.saving;
      html += '<div class="bottombar"><div class="inner"><button class="btn" id="save"' + (ready ? '' : ' disabled') + '>' + (st.saving ? 'กำลังบันทึก…' : !who ? 'เลือกพนักงานก่อน' : !all ? 'ยังเหลือ ' + (F.length - done) + ' ข้อ' : 'บันทึกผล ' + esc(c.name)) + '</button></div></div>';
      $('#body').innerHTML = html;
      wireCommon();
      app.querySelectorAll('[data-k]').forEach(function (el) {
        el.onclick = function () { var k = el.getAttribute('data-k'), x = Number(el.getAttribute('data-n')); st.nums[k] = st.nums[k] === x ? 0 : x; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      app.querySelectorAll('[data-guide]').forEach(function (el) {
        el.onclick = function () { var k = el.getAttribute('data-guide'), on = !st.guide[k]; st.guide[k] = on; var box = document.getElementById('g-' + k); if (box) box.hidden = !on; el.textContent = on ? 'ซ่อนแนวทาง' : 'แนวทางการแนะนำ'; el.setAttribute('aria-expanded', on); };
      });
      app.querySelectorAll('[data-learn]').forEach(function (el) {
        el.onchange = function () { st.sel.learn = st.sel.learn || {}; st.sel.learn[el.getAttribute('data-learn')] = el.checked; el.parentNode.className = el.checked ? 'on' : ''; };
      });
      if ($('#learnOther')) $('#learnOther').oninput = function (e) { st.other.learn = e.target.value; };
      app.querySelectorAll('[data-x3]').forEach(function (el) {
        el.onchange = function () { st.sel.x3 = st.sel.x3 || {}; st.sel.x3[el.getAttribute('data-x3')] = el.checked; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      app.querySelectorAll('[data-x3l]').forEach(function (el) {
        el.onclick = function () { var k = 'x3-' + el.getAttribute('data-x3l'), x = Number(el.getAttribute('data-n')); st.nums[k] = st.nums[k] === x ? 0 : x; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      if ($('#x3Other')) $('#x3Other').oninput = function (e) { st.other.x3 = e.target.value; };
      $('#note').oninput = function (e) { st.note = e.target.value; };
      $('#save').onclick = function () {
        if (!ready) return;
        st.saving = true; draw();
        var answers = { cat: c.id }, failed = [];
        F.forEach(function (x) { answers[x.k] = st.nums[x.k]; if (st.nums[x.k] <= 2) failed.push(c.name + ': ' + x.t + ' (' + st.nums[x.k] + '/' + c.scale + ')'); });
        var want = [];
        if (c.learn) { var lo = st.sel.learn || {}; c.learn.options.forEach(function (x, oi) { if (lo[oi]) want.push(x); }); if (String(st.other.learn || '').trim()) want.push(String(st.other.learn).trim()); answers.learn = want; }
        var x3 = [];
        if (c.extra) { var xs = st.sel.x3 || {}; c.extra.langs.concat(['อื่น ๆ']).forEach(function (L, li) { if (!xs[li]) return; var nm = li === c.extra.langs.length ? (String(st.other.x3 || '').trim() || 'อื่น ๆ') : L, lv = st.nums['x3-' + li] || 0; x3.push({ lang: nm, level: lv }); }); answers.third = x3; }
        var note = [x3.length ? 'ภาษาที่ 3: ' + x3.map(function (x) { return x.lang + (x.level ? ' ระดับ ' + x.level + '/5' : ''); }).join(', ') : '', want.length ? 'อยากเรียนรู้เพิ่ม: ' + want.join(', ') : '', st.note].filter(Boolean).join(' · ');
        saveLog({ type: 'score', branch: code, staffId: who.id, staffName: who.name, staffPosition: who.position, topic: c.topic || c.name, score: sum, maxScore: max, pct: pct, failedItems: failed, note: note, answers: answers })
          .then(function () { toast('บันทึกผล ' + c.name + ' ของ ' + firstName(who.name) + ' แล้ว'); go(isAm ? '#/history/' + code : '#/bm/history'); })
          .catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
      };
    }
  }

  /* ---------------- BM · Spot-check หน้าร้าน ---------------- */
  function viewBmSpot() {
    var u = user(), items = C.spotItems || [];
    var st = { team: null, staffId: '', marks: {}, today: [], saving: false };
    app.innerHTML = '<div class="wrap">' + header('สาขา ' + u.branch + ' · สุ่มดูบิลจริง', 'Spot-check หน้าร้าน', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadTeam(u.branch), api({ action: 'logs', branch: u.branch, type: 'spot', limit: 300 }).catch(function () { return { logs: [] }; })])
      .then(function (r) { st.team = r[0]; st.today = (r[1].logs || []).filter(function (l) { return isToday(l.saved_at); }); draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดรายชื่อไม่ได้: ' + esc(e.message) + '</div>'; });

    function draw() {
      var who = st.team.filter(function (m) { return m.id === st.staffId; })[0];
      var n = Object.keys(st.marks).filter(function (k) { return st.marks[k]; }).length, all = n === items.length;
      var ok = items.filter(function (t, i) { return st.marks[i] === 'do'; }).length;
      // สรุปวันนี้รายข้อ
      var sum = items.map(function (t, i) {
        var rel = st.today.map(function (l) { var a = {}; try { a = JSON.parse(l.answers_json || '{}'); } catch (e) {} return a[i]; }).filter(Boolean);
        var y = rel.filter(function (v) { return v === 'do'; }).length;
        return { t: t, y: y, n: rel.length, p: rel.length ? Math.round(y / rel.length * 100) : null };
      });
      var people = {}; st.today.forEach(function (l) { people[l.staff_id] = 1; });
      var html =
        '<div class="card dark"><div class="row between"><span class="small muted">วันนี้</span><span class="small muted">' + st.today.length + ' บิล · ' + Object.keys(people).length + ' คน</span></div>' +
        (st.today.length ? '<div style="margin-top:8px;display:flex;flex-direction:column;gap:8px">' + sum.map(function (s) {
          return '<div class="row"><span class="small ellipsis" style="width:46%">' + esc(s.t.replace(/\s*\(.*\)$/, '')) + '</span>' + bar(s.p, true) + '<span class="small" style="width:56px;text-align:right;font-weight:700">' + s.y + '/' + s.n + '</span></div>';
        }).join('') + '</div>' : '<p class="small muted" style="margin:6px 0 0">ยังไม่มีบิลที่ตรวจวันนี้</p>') + '</div>' +
        '<div class="field" style="margin-top:14px"><label for="emp">พนักงานที่ปิดบิลนี้</label>' + staffSelect('emp', st.team, st.staffId) + '</div>' +
        '<div style="margin-top:12px">' + items.map(function (t, i) {
          var v = st.marks[i];
          return '<div class="item ' + (v === 'do' ? 'pass' : v === 'no' ? 'fail' : '') + '"><div class="q"><span class="n">' + (i + 1) + '</span><span>' + esc(t) + '</span></div>' +
            '<div class="pf"><button data-i="' + i + '" data-v="do" class="' + (v === 'do' ? 'on-pass' : '') + '" aria-pressed="' + (v === 'do') + '">ทำ</button>' +
            '<button data-i="' + i + '" data-v="no" class="' + (v === 'no' ? 'on-fail' : '') + '" aria-pressed="' + (v === 'no') + '">ไม่ได้ทำ</button></div></div>';
        }).join('') + '</div>';
      var ready = who && all && !st.saving;
      html += '</div><div class="bottombar"><div class="inner"><button class="btn" id="save"' + (ready ? '' : ' disabled') + '>' + (st.saving ? 'กำลังบันทึก…' : !who ? 'เลือกพนักงานก่อน' : !all ? 'ยังเหลือ ' + (items.length - n) + ' ข้อ' : 'บันทึกบิลนี้ (' + ok + '/' + items.length + ')') + '</button></div></div>';
      $('#body').innerHTML = html;
      $('#emp').onchange = function (e) { st.staffId = e.target.value; draw(); };
      app.querySelectorAll('[data-i]').forEach(function (el) {
        el.onclick = function () { var i = el.getAttribute('data-i'), v = el.getAttribute('data-v'); st.marks[i] = st.marks[i] === v ? undefined : v; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      $('#save').onclick = function () {
        if (!ready) return;
        st.saving = true; draw();
        var answers = {}, failed = [];
        items.forEach(function (t, i) { answers[i] = st.marks[i]; if (st.marks[i] === 'no') failed.push(t); });
        var log = { type: 'spot', staffId: who.id, staffName: who.name, staffPosition: who.position, score: ok, maxScore: items.length, pct: Math.round(ok / items.length * 100), failedItems: failed, answers: answers };
        saveLog(log).then(function () {
          toast('บันทึกบิลแล้ว · ตรวจบิลถัดไปได้เลย');
          st.today.unshift({ saved_at: new Date().toISOString(), staff_id: who.id, answers_json: JSON.stringify(answers) });
          st.marks = {}; st.staffId = ''; st.saving = false; draw(); window.scrollTo(0, 0);
        }).catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
      };
    }
  }

  /* ---------------- BM · Demo Product (เฉพาะ PIA) ---------------- */
  function demoMatrix(logs, pia) {
    var m = {};
    pia.forEach(function (p) { m[p.id] = C.demoDevices.map(function () { return false; }); });
    logs.forEach(function (l) {
      if (l.type !== 'demo' || !m[l.staff_id] || Number(l.pct) !== 100) return;
      var i = C.demoDevices.indexOf(l.topic); if (i >= 0) m[l.staff_id][i] = true;
    });
    return m;
  }

  function viewBmDemo() {
    var u = user(), devs = C.demoDevices || [];
    var st = { pia: null, logs: [], filter: 'all', staffId: '', dev: devs[0], ticks: {}, saving: false };
    app.innerHTML = '<div class="wrap">' + header('สาขา ' + u.branch + ' · เฉพาะ PIA', 'Demo Product', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    Promise.all([loadTeam(u.branch), api({ action: 'logs', branch: u.branch, type: 'demo', limit: 1000 }).catch(function () { return { logs: [] }; })])
      .then(function (r) { st.pia = r[0].filter(function (m) { return m.position === 'PIA'; }); st.logs = r[1].logs || []; draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดรายชื่อไม่ได้: ' + esc(e.message) + '</div>'; });

    function draw() {
      var mx = demoMatrix(st.logs, st.pia);
      var rows = st.pia.filter(function (m) {
        if (st.filter === 'all') return true;
        if (st.filter === 'todo') return mx[m.id].filter(Boolean).length < devs.length;
        return m.id === st.filter;
      });
      var full = st.pia.filter(function (m) { return mx[m.id].filter(Boolean).length === devs.length; }).length;
      var steps = (C.demoSteps || {})[st.dev] || [];
      var nTick = steps.filter(function (s, i) { return st.ticks[i]; }).length;
      var who = st.pia.filter(function (m) { return m.id === st.staffId; })[0];
      var html =
        '<div class="card"><div class="row between"><h2 class="h2">ผ่านครบ 4 อุปกรณ์</h2><b>' + full + '/' + st.pia.length + ' คน</b></div>' +
        '<div class="field" style="margin-top:10px"><label for="flt">ตัวกรอง</label><select id="flt" class="input">' +
        '<option value="all"' + (st.filter === 'all' ? ' selected' : '') + '>ทุกคน (' + st.pia.length + ')</option>' +
        '<option value="todo"' + (st.filter === 'todo' ? ' selected' : '') + '>ยังผ่านไม่ครบ 4 อุปกรณ์ (' + (st.pia.length - full) + ')</option>' +
        st.pia.map(function (m) { return '<option value="' + esc(m.id) + '"' + (st.filter === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') + '</select></div>' +
        '<div style="margin-top:10px"><table class="tbl compact"><thead><tr><th>PIA</th>' + devs.map(function (d) { return '<th class="num">' + esc(d) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        (rows.length ? rows.map(function (m) {
          return '<tr data-pick="' + esc(m.id) + '" style="cursor:pointer"><td>' + esc(m.name) + '</td>' + mx[m.id].map(function (ok) { return '<td class="num">' + (ok ? '<span class="dot ok" aria-label="ผ่าน"></span>' : '<span class="dot" aria-label="ยังไม่ผ่าน"></span>') + '</td>'; }).join('') + '</tr>';
        }).join('') : '<tr><td colspan="5" class="small good">ทุกคนผ่านครบแล้ว</td></tr>') + '</tbody></table></div>' +
        '<p class="tiny muted" style="margin:6px 0 0">แตะชื่อเพื่อเลือกคนที่จะ Demo</p></div>' +

        '<div class="card" style="margin-top:12px"><h2 class="h2">บันทึก Demo</h2>' +
        '<div class="field" style="margin-top:10px"><label for="emp">PIA</label>' + staffSelect('emp', st.pia, st.staffId, null, '— เลือก PIA (' + st.pia.length + ' คน) —') + '</div>' +
        '<div class="choices four" style="margin-top:10px">' + devs.map(function (d) {
          var ok = who && mx[who.id][devs.indexOf(d)];
          return '<button class="choice' + (d === st.dev ? ' on' : '') + '" data-dev="' + esc(d) + '" aria-pressed="' + (d === st.dev) + '">' + esc(d) + (ok ? ' ✓' : '') + '</button>';
        }).join('') + '</div>' +
        '<div style="margin-top:10px">' + steps.map(function (s, i) {
          return '<button class="step' + (st.ticks[i] ? ' on' : '') + '" data-tick="' + i + '" aria-pressed="' + !!st.ticks[i] + '"><span class="box">' + (st.ticks[i] ? '✓' : '') + '</span><span>' + (i + 1) + '. ' + esc(s) + '</span></button>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin:8px 0 0">ไม่จำกัดเวลา · ผ่านเมื่อทำครบ ' + steps.length + ' ขั้น</p></div>';
      var ready = who && nTick > 0 && !st.saving;
      html += '</div><div class="bottombar"><div class="inner"><button class="btn' + (nTick === steps.length ? '' : ' dark') + '" id="save"' + (ready ? '' : ' disabled') + '>' +
        (st.saving ? 'กำลังบันทึก…' : !who ? 'เลือก PIA ก่อน' : !nTick ? 'ติ๊กขั้นที่ทำได้' : nTick === steps.length ? 'ผ่าน · บันทึก ' + st.dev : 'บันทึก ' + nTick + '/' + steps.length + ' ขั้น (ยังไม่ผ่าน)') + '</button></div></div>';
      $('#body').innerHTML = html;
      $('#flt').onchange = function (e) { st.filter = e.target.value; if (st.filter !== 'all' && st.filter !== 'todo') st.staffId = st.filter; draw(); };
      $('#emp').onchange = function (e) { st.staffId = e.target.value; st.ticks = {}; draw(); };
      app.querySelectorAll('[data-pick]').forEach(function (el) { el.onclick = function () { st.staffId = el.getAttribute('data-pick'); st.ticks = {}; draw(); var t = $('#emp'); if (t) t.scrollIntoView({ block: 'center' }); }; });
      app.querySelectorAll('[data-dev]').forEach(function (el) { el.onclick = function () { st.dev = el.getAttribute('data-dev'); st.ticks = {}; var y = window.scrollY; draw(); window.scrollTo(0, y); }; });
      app.querySelectorAll('[data-tick]').forEach(function (el) { el.onclick = function () { var i = el.getAttribute('data-tick'); st.ticks[i] = !st.ticks[i]; var y = window.scrollY; draw(); window.scrollTo(0, y); }; });
      $('#save').onclick = function () {
        if (!ready) return;
        st.saving = true; draw();
        var answers = {}, failed = [];
        steps.forEach(function (s, i) { answers[i] = !!st.ticks[i]; if (!st.ticks[i]) failed.push(s); });
        var pct = Math.round(nTick / steps.length * 100);
        saveLog({ type: 'demo', staffId: who.id, staffName: who.name, staffPosition: 'PIA', topic: st.dev, score: nTick, maxScore: steps.length, pct: pct, failedItems: failed, answers: answers })
          .then(function () {
            toast(pct === 100 ? firstName(who.name) + ' ผ่าน ' + st.dev + ' แล้ว' : 'บันทึกแล้ว · ฝึกซ้ำขั้นที่ยังไม่ได้');
            st.logs.unshift({ type: 'demo', staff_id: who.id, topic: st.dev, pct: pct, saved_at: new Date().toISOString() });
            st.ticks = {}; st.saving = false; draw();
          }).catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
      };
    }
  }

  /* ---------------- BM · Role-play ---------------- */
  function viewBmRoleplay() {
    var u = user(), isAm = u.role === 'ASM', all = C.roleplay || [], DEVS = ['ทั้งหมด'].concat(C.roleplayDevices || []), TOTAL = 600;
    var pref = store('mp_rp_dev');
    var st = { dev: DEVS.indexOf(pref) >= 0 ? pref : 'ทั้งหมด', c: null, left: TOTAL, running: false, team: null, staffId: '', deck: null, branch: isAm ? (store('mp_am_branch') || '') : u.branch };
    var timer = null;
    function stop() { if (timer) { clearInterval(timer); timers = timers.filter(function (t) { return t !== timer; }); timer = null; } st.running = false; }
    // สำรับโจทย์: สุ่มลำดับแล้ววนจนครบทุกข้อก่อนเริ่มรอบใหม่ (จำไว้ในเครื่อง)
    function pool() { return all.map(function (c, i) { return i; }).filter(function (i) { return st.dev === 'ทั้งหมด' || all[i].dev === st.dev; }); }
    function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
    function nextCase() {
      var key = 'mp_rp_deck_' + st.dev, d = store(key), p = pool();
      if (!d || !d.order || d.pos >= d.order.length || d.order.some(function (i) { return p.indexOf(i) < 0; }) || d.order.length !== p.length) {
        var last = d && d.order ? d.order[d.order.length - 1] : -1;
        var order = shuffle(p.slice());
        if (order.length > 1 && order[0] === last) { order.push(order.shift()); }
        d = { order: order, pos: 0, round: (d && d.round || 0) + 1 };
      }
      st.c = all[d.order[d.pos]]; st.deck = { pos: d.pos + 1, n: d.order.length, round: d.round };
      d.pos++; store(key, d);
    }
    nextCase();
    app.innerHTML = '<div class="wrap">' + header(isAm ? 'ASM · เช็กพนักงานหน้าร้าน' : 'สาขา ' + u.branch + ' · BM เล่นเป็นลูกค้า', 'Role-play', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    function loadT() {
      st.team = null; st.staffId = '';
      if (!st.branch) { st.team = []; draw(); return; }
      var code = st.branch;
      loadTeam(code).then(function (t) { if (code === st.branch) { st.team = t; draw(); } }).catch(function () { st.team = []; draw(); });
    }
    loadT();

    function draw() {
      var c = st.c, mm = Math.floor(st.left / 60), ss = String(st.left % 60).padStart(2, '0');
      var html = (isAm ? '<div class="field"><label for="br">สาขา</label><select id="br" class="input"><option value="">— เลือกสาขา —</option>' +
          BRANCHES.map(function (x) { return '<option value="' + x.code + '"' + (x.code === st.branch ? ' selected' : '') + '>ID' + x.code + ' : ' + esc(x.name) + '</option>'; }).join('') + '</select></div><div style="height:10px"></div>' : '') +
        '<div class="field"><label for="emp">พนักงานที่ฝึก</label>' + (st.team ? staffSelect('emp', st.team, st.staffId, null, !st.branch ? '— เลือกสาขาก่อน —' : null) : '<select id="emp" class="input" disabled><option>กำลังโหลด…</option></select>') + '</div>' +
        '<div class="label-strong" style="margin:12px 0 6px">อุปกรณ์</div>' +
        '<div class="seg">' + DEVS.map(function (d) { var n = d === 'ทั้งหมด' ? all.length : all.filter(function (x) { return x.dev === d; }).length; return '<button class="choice' + (d === st.dev ? ' on' : '') + '" data-dev="' + esc(d) + '" aria-pressed="' + (d === st.dev) + '">' + esc(d) + ' <span class="tiny" style="opacity:.7">' + n + '</span></button>'; }).join('') + '</div>' +
        '<div class="card dark" style="margin-top:12px"><div class="row between" style="flex-wrap:wrap;gap:6px"><span class="row" style="gap:6px"><span class="chip" style="background:#1E5BD8;color:#fff">' + esc(c.dev) + '</span><span class="chip" style="background:#262A33;color:#B9BFCA">' + esc(c.type) + '</span></span>' +
        '<span class="small muted">โจทย์ ' + st.deck.pos + '/' + st.deck.n + (st.deck.round > 1 ? ' · รอบ ' + st.deck.round : '') + '</span></div>' +
        '<div class="small muted" style="margin-top:10px">ลูกค้าวันนี้คือ</div>' +
        '<div style="font-size:24px;font-weight:700;margin-top:2px">' + esc(c.who) + '</div>' +
        '<div class="grid-rp" style="margin-top:10px">' +
        '<div><div class="tiny" style="color:#8FB2FF;font-weight:700">WHICH · ใช้อะไรอยู่</div><div class="small">' + esc(c.which) + '</div></div>' +
        '<div><div class="tiny" style="color:#8FB2FF;font-weight:700">USE FOR · ใช้ทำอะไร</div><div class="small">' + esc(c.use) + '</div></div>' +
        '<div><div class="tiny" style="color:#8FB2FF;font-weight:700">PAIN POINT</div><div class="small">' + esc(c.pain) + '</div></div>' +
        '<div><div class="tiny" style="color:#FF9B5C;font-weight:700">ข้อโต้แย้งที่จะเจอ</div><div class="small">“' + esc(c.objection) + '”</div></div></div>' +
        '<p class="tiny muted" style="margin:10px 0 0">ห้ามบอกข้อมูลในการ์ดถ้าพนักงานไม่ถาม</p></div>' +
        '<details class="card" style="margin-top:12px"><summary class="small" style="font-weight:700;cursor:pointer">เฉลยสำหรับ BM · สิ่งที่พนักงานควรเสนอ</summary><p class="small" style="margin:8px 0 0">' + esc(c.offer) + '</p></details>' +
        '<div class="card" style="margin-top:12px;text-align:center"><div class="small muted">เวลาขาย</div>' +
        '<div id="clock" style="font-size:56px;font-weight:700;font-variant-numeric:tabular-nums;color:' + (st.left <= 30 ? '#B4400B' : '#16181D') + '">' + mm + ':' + ss + '</div>' +
        '<div class="bar" style="margin:4px 0 12px"><i style="width:' + Math.round(st.left / TOTAL * 100) + '%"></i></div>' +
        '<div class="grid2"><button class="btn" id="run">' + (st.running ? 'หยุดชั่วคราว' : st.left === 0 ? 'หมดเวลา' : 'เริ่มจับเวลา') + '</button><button class="btn ghost" id="reset">เริ่มใหม่</button></div></div>' +
        '<div class="card" style="margin-top:12px"><b class="small">พนักงานต้องทำให้ครบ</b><ol class="small" style="margin:6px 0 0;padding-left:20px"><li>ถาม Who / Which / Use for / Pain point</li><li>แนะนำรุ่นตรงการใช้งาน</li><li>เสนอคู่ ACC + ประกัน (iPhone = Cover+ · Device อื่น = AppleCare+)</li><li>เสนอ Ufund / Trade-in</li><li>ตอบข้อโต้แย้งและปิดการขาย</li></ol></div>' +
        '<button class="btn ghost" id="next" style="margin-top:12px">โจทย์ถัดไป</button>';
      html += '</div><div class="bottombar"><div class="inner"><button class="btn dark" id="score"' + (st.staffId ? '' : ' disabled') + '>' + (st.staffId ? 'จบ · ให้คะแนน' : 'เลือกพนักงานก่อนให้คะแนน') + '</button></div></div>';
      var det = app.querySelector('details'), open = det && det.open;
      $('#body').innerHTML = html;
      if (open) app.querySelector('details').open = true;
      $('#emp').onchange = function (e) { st.staffId = e.target.value; draw(); };
      var brs = $('#br'); if (brs) brs.onchange = function (e) { st.branch = e.target.value; store('mp_am_branch', st.branch); loadT(); draw(); };
      app.querySelectorAll('[data-dev]').forEach(function (el) {
        el.onclick = function () { stop(); st.left = TOTAL; st.dev = el.getAttribute('data-dev'); store('mp_rp_dev', st.dev); nextCase(); draw(); };
      });
      $('#run').onclick = function () {
        if (st.running) { stop(); draw(); return; }
        if (st.left === 0) return;
        st.running = true;
        timer = setInterval(function () { st.left = Math.max(0, st.left - 1); if (st.left === 0) { stop(); if (navigator.vibrate) navigator.vibrate(300); } draw(); }, 1000);
        timers.push(timer); draw();
      };
      $('#reset').onclick = function () { stop(); st.left = TOTAL; draw(); };
      $('#next').onclick = function () { stop(); st.left = TOTAL; nextCase(); draw(); window.scrollTo(0, 0); };
      $('#score').onclick = function () {
        if (!st.staffId) return;
        stop(); store('mp_rp', { staffId: st.staffId, who: c.dev + ' · ' + c.type + ' · ' + c.who });
        go(isAm ? '#/am/score/' + st.branch + '/' + st.staffId : '#/bm/score/' + st.staffId);
      };
    }
  }

  /* ---------------- BM · การ์ดฝึก (ข้อโต้แย้ง / คำถาม Demo) ---------------- */
  function viewCards(kind) {
    var u = user(), isDemo = kind === 'democards';
    var all = isDemo ? (C.demoCards || []) : (C.objections || []);
    var tabs = isDemo ? ['ทั้งหมด'].concat(C.demoDevices, ['รวม']) : null;
    var st = { tab: 'ทั้งหมด', order: [], pos: 0, flipped: false, res: [] };
    function deck() { return isDemo && st.tab !== 'ทั้งหมด' ? all.filter(function (c) { return c.dev === st.tab; }) : all; }
    function shuffle() { var d = deck(); st.order = d.map(function (c, i) { return i; }); for (var i = st.order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = st.order[i]; st.order[i] = st.order[j]; st.order[j] = t; } st.pos = 0; st.flipped = false; st.res = []; }
    shuffle();
    app.innerHTML = '<div class="wrap">' + header('สาขา ' + u.branch + ' · ' + (isDemo ? 'ฝึกตอบคำถาม Demo' : 'ฝึกตอบข้อโต้แย้ง'), isDemo ? 'การ์ดคำถาม Demo' : 'การ์ดข้อโต้แย้ง', true) + '<div id="body"></div></div>';
    wireHeader();
    function draw() {
      var d = deck(), total = d.length, done = st.pos >= total, c = done ? null : d[st.order[st.pos]];
      var known = st.res.filter(function (x) { return x; }).length;
      var html = (tabs ? '<div class="seg">' + tabs.map(function (t) { return '<button class="choice' + (t === st.tab ? ' on' : '') + '" data-tab="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="row" style="gap:4px;margin:12px 0 10px;flex-wrap:wrap">' + d.map(function (x, i) {
          var col = st.res[i] === true ? '#1E5BD8' : st.res[i] === false ? '#C2410C' : i === st.pos ? '#16181D' : '#D3D7DE';
          return '<span style="width:10px;height:10px;border-radius:5px;background:' + col + '"></span>';
        }).join('') + '<span class="small muted" style="margin-left:6px">' + Math.min(st.pos + 1, total) + '/' + total + '</span></div>';
      if (done) {
        html += '<div class="card dark" style="text-align:center"><div class="small muted">ผลรอบนี้</div><div style="font-size:44px;font-weight:700;color:#8FB2FF">' + known + '/' + total + '</div>' +
          '<p class="small muted" style="margin:4px 0 12px">' + (isDemo ? 'ข้อที่ยังตอบไม่ได้ ให้ฝึก Demo กับเครื่องโชว์ซ้ำก่อนรอบถัดไป' : 'การ์ดที่ยังตอบไม่ได้ ให้ฝึกซ้ำในรอบถัดไป') + '</p>' +
          '<button class="btn" id="again">เริ่มรอบใหม่</button></div>';
      } else {
        html += '<div class="card dark flash">' +
          '<div class="small muted">' + (isDemo ? 'ลูกค้าถามระหว่าง Demo · <b style="color:#8FB2FF">' + esc(c.dev) + '</b>' : 'ลูกค้าพูดว่า') + '</div>' +
          '<div style="font-size:24px;font-weight:700;line-height:1.35;margin-top:6px">“' + esc(c.q) + '”</div>' +
          (st.flipped ? '<div style="border-top:1px solid #333844;margin-top:14px;padding-top:12px">' +
            '<div class="tiny" style="color:#8FB2FF;font-weight:700">' + (isDemo ? 'แนวทางตอบ' : 'ตอบใน 1 ประโยค') + '</div><div style="margin-top:2px">' + esc(c.a) + '</div>' +
            (isDemo ? '<div class="tiny" style="color:#8FB2FF;font-weight:700;margin-top:10px">Demo ให้ดู</div><div class="small" style="margin-top:2px">' + esc(c.show) + '</div>' : '') +
            '<div class="row" style="margin-top:10px"><span class="chip" style="background:#262A33;color:#B9BFCA">ต่อยอด · ' + esc(c.tag) + '</span></div></div>' :
            '<p class="small muted" style="margin:14px 0 0">' + (isDemo ? 'ให้พนักงานตอบพร้อมจับเครื่องโชว์ทำให้ดูจริง แล้วค่อยกดดูแนวทาง' : 'ให้พนักงานลองตอบออกเสียงก่อน แล้วค่อยกดดูคำตอบ') + '</p>') + '</div>' +
          (st.flipped ? '<div class="grid2" style="margin-top:12px"><button class="btn ghost" data-ans="0">ยังตอบไม่ได้</button><button class="btn" data-ans="1">' + (isDemo ? 'ตอบและ Demo ได้' : 'ตอบได้แล้ว') + '</button></div>'
            : '<button class="btn dark" id="flip" style="margin-top:12px">' + (isDemo ? 'ดูแนวทางตอบ' : 'ดูคำตอบ') + '</button>');
      }
      $('#body').innerHTML = html;
      app.querySelectorAll('[data-tab]').forEach(function (el) { el.onclick = function () { st.tab = el.getAttribute('data-tab'); shuffle(); draw(); }; });
      var f = $('#flip'); if (f) f.onclick = function () { st.flipped = true; draw(); };
      app.querySelectorAll('[data-ans]').forEach(function (el) { el.onclick = function () { st.res[st.pos] = el.getAttribute('data-ans') === '1'; st.pos++; st.flipped = false; draw(); }; });
      var a = $('#again'); if (a) a.onclick = function () { shuffle(); draw(); };
    }
    draw();
  }


  /* =====================================================================
     v3 · กระดานเขียนด้วย Apple Pencil + ประเมินการทำงานของ BM
     ===================================================================== */

  /* ---------------- กระดานเขียนด้วยมือ ---------------- */
  // openSketch(strokes, done) · strokes = เส้นเดิม (แก้ต่อได้) · done(dataUrl, strokes)
  function openSketch(initial, done) {
    var strokes = (initial || []).map(function (s) { return { c: s.c, pts: s.pts.slice() }; });
    var mode = 'pen', penSeen = false, cur = null;
    var ov = document.createElement('div');
    ov.className = 'sketch-ov';
    ov.innerHTML = '<div class="sketch-bar">' +
      '<button class="btn ghost small" data-k="cancel">ยกเลิก</button>' +
      '<div class="row" style="gap:6px"><button class="choice on" data-k="pen" aria-pressed="true">ปากกา</button><button class="choice" data-k="eraser" aria-pressed="false">ยางลบ</button>' +
      '<button class="choice" data-k="undo">ย้อน</button><button class="choice" data-k="clear">ล้าง</button></div>' +
      '<button class="btn small" data-k="done">เสร็จ</button></div>' +
      '<div class="sketch-wrap"><canvas></canvas><div class="sketch-hint">เขียนด้วย Apple Pencil หรือนิ้ว · ใช้ Pencil แล้วระบบจะไม่รับการแตะของฝ่ามือ</div></div>';
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    var cv = ov.querySelector('canvas'), ctx = cv.getContext('2d'), wrap = ov.querySelector('.sketch-wrap'), hint = ov.querySelector('.sketch-hint');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = wrap.clientWidth; H = wrap.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      redraw();
    }
    function drawStroke(c, s) {
      var P = s.pts; if (!P.length) return;
      c.strokeStyle = s.c === 'e' ? '#fff' : '#16181D'; c.lineCap = 'round'; c.lineJoin = 'round';
      if (P.length === 1) { c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(P[0][0] * W, P[0][1] * H, P[0][2] / 2, 0, Math.PI * 2); c.fill(); return; }
      for (var i = 1; i < P.length; i++) {
        c.lineWidth = s.c === 'e' ? 22 : (P[i - 1][2] + P[i][2]) / 2;
        c.beginPath(); c.moveTo(P[i - 1][0] * W, P[i - 1][1] * H); c.lineTo(P[i][0] * W, P[i][1] * H); c.stroke();
      }
    }
    function redraw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      strokes.forEach(function (s) { drawStroke(ctx, s); });
      hint.hidden = strokes.length > 0;
    }
    function pt(e) {
      var r = cv.getBoundingClientRect();
      var w = e.pointerType === 'pen' ? 1.2 + (e.pressure || 0.5) * 3.6 : 2.6;
      return [(e.clientX - r.left) / W, (e.clientY - r.top) / H, w];
    }
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'pen') penSeen = true;
      if (penSeen && e.pointerType === 'touch') return; // กันฝ่ามือ
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      cur = { c: mode === 'eraser' ? 'e' : 'p', pts: [pt(e)], id: e.pointerId };
      strokes.push(cur); redraw();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!cur || e.pointerId !== cur.id) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!evs.length) evs = [e];
      var c0 = cur.pts.length - 1;
      evs.forEach(function (ev) { cur.pts.push(pt(ev)); });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStroke(ctx, { c: cur.c, pts: cur.pts.slice(c0) });
    });
    function end(e) { if (cur && e.pointerId === cur.id) cur = null; }
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    ['touchstart', 'touchmove'].forEach(function (t) { cv.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });

    function close() { window.removeEventListener('resize', size); ov.remove(); document.body.style.overflow = ''; }
    ov.querySelector('.sketch-bar').onclick = function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return;
      var k = b.getAttribute('data-k');
      if (k === 'pen' || k === 'eraser') {
        mode = k;
        ov.querySelectorAll('[data-k="pen"],[data-k="eraser"]').forEach(function (x) { var on = x.getAttribute('data-k') === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      }
      if (k === 'undo') { strokes.pop(); redraw(); }
      if (k === 'clear') { strokes = []; redraw(); }
      if (k === 'cancel') close();
      if (k === 'done') {
        var keep = strokes.filter(function (s) { return s.c === 'p'; }).length ? strokes : [];
        var url = '';
        if (keep.length) {
          var maxW = 1400, sc = Math.min(1, maxW / W), out = document.createElement('canvas');
          out.width = Math.round(W * sc * 1.5); out.height = Math.round(H * sc * 1.5);
          var o = out.getContext('2d'), saveW = W, saveH = H;
          o.fillStyle = '#fff'; o.fillRect(0, 0, out.width, out.height);
          W = out.width; H = out.height; keep.forEach(function (s) { drawStroke(o, { c: s.c, pts: s.pts.map(function (p) { return [p[0], p[1], p[2] * sc * 1.5]; }) }); });
          W = saveW; H = saveH;
          url = out.toDataURL('image/png');
        }
        close(); done(url, keep);
      }
    };
    window.addEventListener('resize', size);
    size();
  }

  // ช่องภาพเขียนในฟอร์ม
  function sketchBlock(sk) {
    return '<div class="sketch-field">' +
      (sk && sk.url ? '<img src="' + sk.url + '" alt="ภาพเขียนด้วยมือ">' : '') +
      '<div class="row" style="gap:8px;margin-top:' + (sk && sk.url ? '8px' : '0') + '">' +
      '<button class="btn ghost small" data-sketch="open" style="flex:1">' + ICON.pen + (sk && sk.url ? ' แก้ไขภาพเขียน' : ' เขียนด้วย Pencil') + '</button>' +
      (sk && sk.url ? '<button class="btn ghost small" data-sketch="del">ลบภาพ</button>' : '') + '</div></div>';
  }
  function wireSketch(sk, redraw) {
    var o = app.querySelector('[data-sketch="open"]');
    if (o) o.onclick = function () { openSketch(sk.strokes, function (url, strokes) { sk.url = url; sk.strokes = strokes; redraw(); }); };
    var d = app.querySelector('[data-sketch="del"]');
    if (d) d.onclick = function () { sk.url = ''; sk.strokes = []; redraw(); };
  }
  function sketchView(url) {
    return url ? '<div class="card" style="margin-top:12px"><h2 class="h2">ภาพเขียนด้วยมือ</h2><img class="sketch-img" src="' + esc(url) + '" alt="ภาพเขียนด้วยมือ" loading="lazy"></div>' : '';
  }

  /* ---------------- ประเมิน BM · คำนวณ ---------------- */
  function gradeOf(t) { return t == null ? '–' : t >= 90 ? 'A' : t >= 80 ? 'B' : t >= 70 ? 'C' : 'D'; }
  function gradeCls(g) { return g === 'A' || g === 'B' ? 'good' : g === '–' ? 'muted' : 'bad'; }
  function round1(x) { return Math.round(x * 10) / 10; }
  // แก้ไขผลประเมินได้เฉพาะ ASM และเฉพาะเดือนปัจจุบัน
  // หมวดที่ AM ใส่ตัวเลข % เอง (เช่น ยอดขายและ KPI)
  function numVal(v) { var n = parseFloat(String(v == null ? '' : v).replace('%', '')); return isNaN(n) ? null : n; }

  /* ---------- อ่าน PDF "สรุปก่อนเข้าสาขา" จาก Sealions Dashboard ---------- */
  var PDFJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (loadPdfJs._p) return loadPdfJs._p;
    loadPdfJs._p = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = PDFJS_URL;
      sc.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_URL.replace('pdf.min.js', 'pdf.worker.min.js'); ok(window.pdfjsLib); };
      sc.onerror = function () { loadPdfJs._p = null; no(new Error('โหลดตัวอ่าน PDF ไม่ได้ · เช็กอินเทอร์เน็ตแล้วลองใหม่')); };
      document.head.appendChild(sc);
    });
    return loadPdfJs._p;
  }
  function pdfText(file) {
    return loadPdfJs().then(function (lib) {
      return file.arrayBuffer().then(function (buf) { return lib.getDocument({ data: new Uint8Array(buf) }).promise; });
    }).then(function (doc) {
      var n = Math.min(doc.numPages, 4), jobs = [];
      for (var p = 1; p <= n; p++) jobs.push(doc.getPage(p).then(function (pg) { return pg.getTextContent(); }).then(function (tc) { return tc.items.map(function (i) { return i.str + (i.hasEOL ? '\n' : ' '); }).join(''); }));
      return Promise.all(jobs).then(function (pages) { return pages.join('\n'); });
    });
  }
  function parseSealions(text) {
    var t = String(text || '').replace(/\u00a0/g, ' ');
    var r = { code: '', bname: '', ach: null, asOf: '', rows: [], focus: null };
    var m = t.match(/\[(\d{2,5})\]\s*([A-Za-z0-9][A-Za-z0-9 .()&-]*)/); if (m) { r.code = m[1]; r.bname = m[2].trim(); }
    m = t.match(/Ach\s*([\d.]+)\s*%/); if (m) r.ach = Number(m[1]);
    m = t.match(/(\d{1,2}\/\d{2})\s*\(/); if (m) r.asOf = m[1];
    var re = /([A-Za-z][A-Za-z+()]*(?: [A-Za-z][A-Za-z+()]*){0,2}) +([\d,]+) *\/ *([\d,]+) +([\d.]+)% +([\d.]+)%/g, seen = {};
    while ((m = re.exec(t))) {
      var nm = m[1].trim(), att = Number(m[4]), tgt = Number(m[5]);
      if (seen[nm] || !tgt) continue; seen[nm] = 1;
      r.rows.push({ name: nm, att: att, tgt: tgt, ach: Math.round(att / tgt * 1000) / 10 });
    }
    if (r.rows.length) r.focus = Math.round(r.rows.reduce(function (a, x) { return a + x.ach; }, 0) / r.rows.length * 10) / 10;
    return r;
  }
  function inputPts(inp, v) { return v == null ? 0 : round1(inp.w * Math.max(0, Math.min(v, 100)) / 100); }
  function canEdit(monthK) { var u = user(); return !!u && u.role === 'ASM' && monthK === monthKey(new Date()); }
  // คะแนนเต็มส่วน A ของผลประเมินแต่ละครั้ง (เก็บไว้ใน sections_json · ผลเก่าก่อนปรับน้ำหนัก = 35)
  function autoMaxOf(e) { try { var a = JSON.parse(e.sections_json || '{}').auto; if (a && a.length) return a.reduce(function (t, r) { return t + Number(r.w || 0); }, 0) || 35; } catch (er) {} return 35; }

  function computeAuto(period, team, logs, audits) {
    var inP = function (d) { return monthKey(d) === period; };
    var scored = {}; logs.forEach(function (l) { if (l.type === 'score' && l.bm_name !== 'ASM' && inP(l.saved_at)) scored[l.staff_id] = 1; });
    var pia = team.filter(function (m) { return m.position === 'PIA'; });
    var mx = demoMatrix(logs, pia);
    var full = pia.filter(function (m) { return mx[m.id].filter(Boolean).length === C.demoDevices.length; }).length;
    var a = audits[0];
    var raw = {
      scoreCover: { v: Object.keys(scored).length + '/' + team.length + ' คน', r: team.length ? Object.keys(scored).length / team.length : 0 },
      demo: { v: full + '/' + pia.length + ' PIA', r: pia.length ? full / pia.length : 0 },
      audit: { v: a ? a.total_pct + '% · ' + fmtDate(a.saved_at).split(' ').slice(0, 3).join(' ') : 'ยังไม่มีผลประเมิน', r: a ? Number(a.total_pct) / 80 : 0 }
    };
    var rows = C.bmEvalAuto.map(function (d) { var x = raw[d.k]; return { k: d.k, name: d.name, how: d.how, w: d.w, v: x.v, pts: round1(d.w * Math.min(1, x.r)) }; });
    return { rows: rows, score: round1(rows.reduce(function (s, r) { return s + r.pts; }, 0)), max: rows.reduce(function (s, r) { return s + r.w; }, 0) };
  }

  /* ---------------- ประเมิน BM · ฟอร์ม (ASM) ---------------- */
  function viewBmEvalForm(editId) {
    var u = user(), SECS = C.bmEvalSections || [];
    var ed = editId ? { id: editId, loaded: false, err: '', e: null, photoN: 0 } : null;
    var TABS = [{ id: 'auto', name: 'อัตโนมัติ' }].concat(SECS).concat([{ id: 'sum', name: 'สรุป' }]);
    var st = { branch: '', bmId: '', mgrs: null, data: null, prev: null, tab: 0, marks: {}, notes: {}, nums: {}, caseQ: '', plan: '', agree: '', note: '', sk: { url: '', strokes: [] }, ph: { list: [], busy: 0 }, saving: false, period: monthKey(new Date()), loadErr: '', pdf: null };

    function load() {
      st.mgrs = null; st.data = null; st.prev = null; st.loadErr = ''; draw();
      var code = st.branch;
      Promise.all([
        api({ action: 'staff', branch: code, scope: 'mgr' }),
        loadTeam(code),
        api({ action: 'logs', branch: code, limit: 1000 }),
        api({ action: 'audits', branch: code, limit: 5 }),
        api({ action: 'evals', branch: code, limit: 12 })
      ]).then(function (r) {
        if (code !== st.branch) return;
        st.mgrs = (r[0].staff || []).sort(function (a, b) { return a.position === 'BM' ? -1 : b.position === 'BM' ? 1 : 0; });
        if (!st.mgrs.some(function (m) { return m.id === st.bmId; })) st.bmId = st.mgrs[0] ? st.mgrs[0].id : '';
        st.data = { team: r[1], logs: r[2].logs || [], audits: r[3].audits || [] };
        st.evals = r[4].evals || [];
        draw();
      }).catch(function (e) { st.loadErr = e.message; draw(); });
    }

    function stats() {
      var auto = st.data ? computeAuto(st.period, st.data.team, st.data.logs, st.data.audits) : null;
      var secs = SECS.map(function (s) {
        var p = 0, f = 0;
        if (s.inputs) {
          var pts = 0;
          s.inputs.forEach(function (inp) { var v = numVal(st.nums[s.id + '-' + inp.k]); if (v == null) return; if (v >= 100) p++; else f++; pts += inputPts(inp, v); });
          return { id: s.id, name: s.name, w: s.w, p: p, f: f, n: s.inputs.length, done: p + f === s.inputs.length, pts: round1(pts), inputs: true };
        }
        s.items.forEach(function (t, i) { if (t == null) return; var v = st.marks[s.id + '-' + i]; if (v === 'pass') p++; else if (v === 'fail') f++; });
        var nL = liveCount(s);
        return { id: s.id, name: s.name, w: s.w, p: p, f: f, n: nL, done: p + f === nL, pts: round1(s.w * p / nL) };
      });
      var bScore = round1(secs.reduce(function (a, s) { return a + s.pts; }, 0));
      var total = auto ? Math.round(auto.score + bScore) : null;
      return { auto: auto, secs: secs, bScore: bScore, total: total, all: secs.every(function (s) { return s.done; }), remain: secs.reduce(function (a, s) { return a + s.n - s.p - s.f; }, 0) };
    }

    function draw() {
      if (ed && !ed.loaded) {
        app.innerHTML = '<div class="wrap">' + header('ASM · ' + u.name, 'แก้ไขผลประเมิน BM', true) + (ed.err ? '<div class="alert">' + esc(ed.err) + '</div>' : loading()) + '</div>';
        wireHeader(); return;
      }
      var S = stats(), tab = TABS[st.tab], b = branch(st.branch);
      var bm = (st.mgrs || []).filter(function (m) { return m.id === st.bmId; })[0];
      var prev = (st.evals || []).filter(function (e) { return (!bm || String(e.bm_id) === bm.id) && (!ed || String(e.eval_id) !== String(ed.id)); })[0];
      var html = '<div class="wrap">' + header('ASM · ' + u.name + ' · ' + monthLabel(st.period), ed ? 'แก้ไขผลประเมิน BM' : 'ประเมิน BM', true) +
        (ed ? '<div class="alert" style="background:var(--blue-soft);color:var(--blue-text);margin-bottom:10px">กำลังแก้ไขผลประเมินที่บันทึกเมื่อ ' + esc(fmtDate(ed.e.saved_at)) + ' · รูปเดิม ' + ed.photoN + ' รูปจะเก็บไว้ เพิ่มรูปใหม่ได้ · ถ้าวาดภาพใหม่จะแทนภาพเดิม · ข้อที่เพิ่มเข้ามาใหม่ต้องให้คะแนนก่อนบันทึก</div>' : '') +
        '<div class="grid-ipad-2"><div class="field"><label for="br">สาขา</label><select id="br" class="input"' + (ed ? ' disabled' : '') + '><option value="">— เลือกสาขา —</option>' +
        BRANCHES.map(function (x) { return '<option value="' + x.code + '"' + (x.code === st.branch ? ' selected' : '') + '>ID' + x.code + ' : ' + esc(x.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="bm">BM / ABM ที่ประเมิน</label><select id="bm" class="input"' + (st.mgrs && !ed ? '' : ' disabled') + '>' +
        (!st.branch ? '<option>— เลือกสาขาก่อน —</option>' : !st.mgrs ? '<option>' + (st.loadErr ? 'โหลดไม่ได้' : 'กำลังโหลด…') + '</option>' : !st.mgrs.length ? '<option value="">ไม่พบ BM / ABM ในชีต</option>' :
          st.mgrs.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === st.bmId ? ' selected' : '') + '>' + esc(m.name) + ' · ' + esc(m.position) + '</option>'; }).join('')) + '</select></div></div>' +
        (st.loadErr ? '<div class="alert" style="margin-top:8px">โหลดข้อมูลสาขาไม่ได้: ' + esc(st.loadErr) + '</div>' : '');

      if (st.branch && st.data) {
        if (prev) {
          html += '<div class="card" style="margin-top:12px;border:1px solid var(--line)"><div class="row between"><b class="small">ครั้งก่อน · ' + esc(monthLabel(prev.period)) + '</b><b class="' + gradeCls(prev.grade) + '">' + prev.total_score + ' · เกรด ' + esc(prev.grade) + '</b></div>' +
            (prev.agreements ? '<div class="small" style="margin-top:6px"><span class="muted">ข้อตกลง:</span> <span style="white-space:pre-wrap">' + esc(prev.agreements) + '</span></div>' : '') +
            (prev.bm_plan ? '<div class="small" style="margin-top:4px"><span class="muted">แผนแก้ปัญหาของ BM:</span> <span style="white-space:pre-wrap">' + esc(prev.bm_plan) + '</span></div>' : '') + '</div>';
        }
        html += '<div class="seg" style="margin-top:12px">' + TABS.map(function (t, i) {
          var sec = S.secs.filter(function (s) { return s.id === t.id; })[0];
          var lab = t.id === 'auto' ? 'A · อัตโนมัติ' : t.id === 'sum' ? 'สรุป' : 'B' + i + ' · ' + t.name;
          var sub = t.id === 'auto' ? S.auto.score + '/' + S.auto.max : t.id === 'sum' ? (S.total == null ? '' : S.total + ' คะแนน') : (sec.p + sec.f) + '/' + sec.n + ' ข้อ';
          return '<button class="tab' + (i === st.tab ? ' on' : sec && sec.done ? ' done' : '') + '" data-tab="' + i + '" style="min-width:132px"><b>' + esc(lab) + '</b><span>' + esc(sub) + '</span></button>';
        }).join('') + '</div>';

        if (tab.id === 'auto') {
          html += '<p class="small muted" style="margin:12px 4px 8px">ระบบคำนวณจากข้อมูลที่ BM บันทึกในแอปเดือนนี้ · AM ไม่ต้องกรอก</p>' +
            S.auto.rows.map(function (r) {
              return '<div class="item ' + (r.pts >= r.w ? 'pass' : 'fail') + '"><div class="row between" style="align-items:flex-start"><div style="flex:1"><b>' + esc(r.name) + '</b><div class="small muted">' + esc(r.how) + '</div><div class="small" style="margin-top:4px">ผล: <b>' + esc(r.v) + '</b></div></div>' +
                '<div class="score" style="min-width:64px">' + r.pts + '<span class="small muted">/' + r.w + '</span></div></div></div>';
            }).join('');
        } else if (tab.id === 'sum') {
          html += '<div class="card dark" style="margin-top:12px"><div class="row between"><span class="small muted">คะแนนรวม · ' + esc(bm ? bm.name : '') + '</span><span class="small muted">' + (S.all ? '' : 'ยังเหลือ ' + S.remain + ' ข้อ') + '</span></div>' +
            '<div class="row" style="align-items:baseline;gap:12px"><span style="font-size:44px;font-weight:700;color:' + (S.total >= 80 ? '#8FB2FF' : '#FF9B5C') + '">' + S.total + '</span><span style="font-size:20px;font-weight:700">เกรด ' + gradeOf(S.total) + '</span></div>' +
            '<div style="margin-top:8px;display:flex;flex-direction:column;gap:8px">' +
            [{ name: 'A · อัตโนมัติ', pts: S.auto.score, w: S.auto.max }].concat(S.secs).map(function (s) {
              var p = Math.round(s.pts / s.w * 100);
              return '<div class="row"><span class="small ellipsis" style="width:42%">' + esc(s.name) + '</span>' + bar(p, true) + '<span class="small" style="width:60px;text-align:right;font-weight:700">' + s.pts + '/' + s.w + '</span></div>';
            }).join('') + '</div><p class="tiny muted" style="margin:8px 0 0">เกรด A 90+ · B 80–89 · C 70–79 · D ต่ำกว่า 70</p></div>' +
            '<div class="field" style="margin-top:14px"><label for="agree">ข้อตกลงครั้งนี้ (1–3 ข้อ)</label><textarea id="agree" class="input" placeholder="เช่น 1. Morning Brief ทุกเช้า แชร์ทริคการขายหรือทบทวนความรู้สินค้าวันละ 1 เรื่อง&#10;2. Role-play กับพนักงานสัปดาห์ละ 2 คน">' + esc(st.agree) + '</textarea>' +
            '<span class="tiny muted">BM เห็นที่หน้าแรก · ครั้งหน้าระบบจะดึงมาให้เช็กในข้อ "ทำตามข้อตกลงครั้งก่อน" · เขียนด้วย Pencil ลงช่องนี้ได้เลย (Scribble)</span></div>' +
            '<div class="field" style="margin-top:12px"><label for="note">โน้ตเพิ่มเติม</label><textarea id="note" class="input" placeholder="จุดแข็ง สิ่งที่ต้องพัฒนา">' + esc(st.note) + '</textarea></div>' +
            '<div class="field" style="margin-top:12px"><label>รูปภาพ (ไม่บังคับ)</label>' + photoBlock(st.ph) + '<span class="tiny muted">เช่น รูปบอร์ดเป้า ตารางงาน หรือจุดที่ต้องแก้ · สูงสุด ' + MAX_PHOTOS + ' รูป</span></div>' +
            '<div class="field" style="margin-top:12px"><label>ภาพเขียนด้วยมือ (ไม่บังคับ)</label>' + sketchBlock(st.sk) + '<span class="tiny muted">วาดแผนผังร้าน วงจุดที่ต้องแก้ หรือจดอิสระ · เก็บเป็นรูปใน Google Drive</span></div>';
        } else {
          var si = SECS.indexOf(tab);
          if (tab.caseQuestion) {
            html += '<div class="card" style="margin-top:12px;border:2px solid var(--blue)"><div class="field"><label for="caseQ">โจทย์ประจำครั้ง · ถาม BM 1 ข้อ</label><textarea id="caseQ" class="input" style="min-height:72px" placeholder="พิมพ์หรือเขียนด้วย Pencil">' + esc(st.caseQ) + '</textarea></div>' +
              '<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">' + C.bmEvalCaseExamples.map(function (q, i) { return '<button class="chip blue" data-ex="' + i + '" style="border:0;cursor:pointer;text-align:left">' + esc(q) + '</button>'; }).join('') + '</div>' +
              '<div class="field" style="margin-top:10px"><label for="plan">แผนที่ BM เสนอ</label><textarea id="plan" class="input" placeholder="ทำอะไร ใครทำ เสร็จเมื่อไหร่ วัดผลด้วยตัวเลขอะไร">' + esc(st.plan) + '</textarea>' +
              '<span class="tiny muted">ครั้งหน้าระบบจะดึงแผนนี้มาให้เช็กในข้อ "ติดตามผลและปรับแผน"</span></div></div>';
          }
          html += '<p class="small muted" style="margin:12px 4px 8px">' + esc(tab.name) + ' · ' + tab.w + ' คะแนน · ' + (tab.inputs ? 'ใส่ตัวเลข % · คะแนน = น้ำหนัก × %Ach (เต็มที่ 100%)' : 'ติ๊กผ่าน / ไม่ผ่าน') + '</p>';
          if (tab.inputs) {
            var P = st.pdf;
            html += '<div class="card" style="margin-top:12px"><b>ดึงยอดจาก PDF · Sealions Dashboard</b>' +
              '<div class="small muted" style="margin-top:2px">หน้า "สรุปก่อนเข้าสาขา" ที่บันทึกเป็น PDF · ระบบจะใส่ %Ach ยอดขาย และค่าเฉลี่ย %Ach ของ Special Focus ให้ (แก้ตัวเลขเองได้)</div>' +
              '<label class="btn ghost" style="margin-top:10px;cursor:pointer">' + (P && P.busy ? 'กำลังอ่านไฟล์…' : 'อัปโหลดไฟล์ PDF') + '<input type="file" id="pdfUp" accept="application/pdf,.pdf" hidden></label>';
            if (P && P.err) html += '<div class="alert" style="margin-top:10px">' + esc(P.err) + '</div>';
            if (P && P.r) {
              var R = P.r, mismatch = R.code && R.code !== String(st.branch);
              html += '<div class="small" style="margin-top:10px">' + esc(P.name) + (R.code ? ' · สาขา ' + esc(R.code) + ' ' + esc(R.bname) : '') + (R.asOf ? ' · ข้อมูลถึงวันที่ ' + esc(R.asOf) : '') + '</div>' +
                (mismatch ? '<div class="alert" style="margin-top:8px">ไฟล์นี้เป็นของสาขา ' + esc(R.code) + ' แต่กำลังประเมินสาขา ' + esc(st.branch) + ' · หนูยังไม่ได้ใส่ตัวเลข เช็กไฟล์อีกครั้ง</div>' : '') +
                (R.rows.length ? '<table class="small" style="width:100%;border-collapse:collapse;margin-top:8px"><tr class="muted"><td>Special Focus</td><td style="text-align:right">%ATT</td><td style="text-align:right">เป้า</td><td style="text-align:right">%Ach</td></tr>' +
                  R.rows.map(function (x) { return '<tr style="border-top:1px solid var(--line)"><td>' + esc(x.name) + '</td><td style="text-align:right">' + x.att + '%</td><td style="text-align:right">' + x.tgt + '%</td><td style="text-align:right;font-weight:600" class="' + (x.ach >= 100 ? 'good' : 'bad') + '">' + x.ach + '%</td></tr>'; }).join('') +
                  '<tr style="border-top:1px solid var(--line)"><td colspan="3"><b>เฉลี่ย ' + R.rows.length + ' รายการ</b></td><td style="text-align:right"><b>' + R.focus + '%</b></td></tr></table>' : '');
            }
            html += '</div>';
          }
          (tab.inputs || []).forEach(function (inp) {
            var k = tab.id + '-' + inp.k, v = numVal(st.nums[k]);
            html += '<div class="item ' + (v == null ? '' : v >= 100 ? 'pass' : 'fail') + '"><div class="row between" style="align-items:flex-start;gap:10px"><div style="flex:1"><b>' + esc(inp.name) + '</b><div class="small muted">' + esc(inp.how) + '</div></div>' +
              '<div class="score" style="min-width:64px"><span data-pts="' + k + '">' + inputPts(inp, v) + '</span><span class="small muted">/' + inp.w + '</span></div></div>' +
              '<div class="row" style="gap:8px;margin-top:10px;align-items:center"><input class="input" data-num="' + k + '" type="number" inputmode="decimal" step="0.1" min="0" placeholder="เช่น 96.5" value="' + esc(st.nums[k] == null ? '' : st.nums[k]) + '" style="max-width:160px;font-size:18px;font-weight:700"><b>%</b></div>' +
              '<input class="input note" data-note="' + k + '" placeholder="หมายเหตุ (ไม่บังคับ)" value="' + esc(st.notes[k] || '') + '" style="margin-top:8px"></div>';
          });
          var no = 0;
          tab.items.forEach(function (t, i) {
            if (t == null) return; no++;
            var k = tab.id + '-' + i, v = st.marks[k];
            var ref = '';
            if (prev && tab.id === 'b4' && /ข้อตกลง/.test(t) && prev.agreements) ref = 'ข้อตกลงครั้งก่อน: ' + prev.agreements;
            if (prev && tab.id === 'b5' && /ติดตามผล/.test(t) && prev.bm_plan) ref = 'แผนครั้งก่อน: ' + prev.bm_plan;
            html += '<div class="item ' + (v || '') + '"><div class="q"><span class="n">' + no + '</span><span>' + esc(t) + '</span></div>' +
              (ref ? '<div class="small" style="margin:8px 0 0;background:var(--bg);border-radius:8px;padding:8px 10px;white-space:pre-wrap">' + esc(ref) + '</div>' : '') +
              '<div class="pf"><button data-mark="' + k + '" data-v="pass" class="' + (v === 'pass' ? 'on-pass' : '') + '" aria-pressed="' + (v === 'pass') + '">ผ่าน</button>' +
              '<button data-mark="' + k + '" data-v="fail" class="' + (v === 'fail' ? 'on-fail' : '') + '" aria-pressed="' + (v === 'fail') + '">ไม่ผ่าน</button></div>' +
              (v === 'fail' ? '<input class="input note" data-note="' + k + '" placeholder="พบอะไร (ไม่บังคับ)" value="' + esc(st.notes[k] || '') + '">' + itemPhotoBtn(st.ph, tab.name + ': ' + t) : '') + '</div>';
          });
        }
      } else if (st.branch) {
        html += st.loadErr ? '' : loading('กำลังดึงข้อมูลสาขา…');
      } else {
        html += '<div class="card" style="margin-top:12px"><b>เลือกสาขาเพื่อเริ่มประเมิน</b><p class="small muted" style="margin:4px 0 0">ระบบจะดึงชื่อ BM / ABM จากชีต Manpower และคำนวณส่วน A ให้อัตโนมัติ</p></div>';
      }

      var last = st.tab === TABS.length - 1, ready = st.data && bm && S.all && !st.saving;
      var label = !st.data ? 'เลือกสาขาก่อน' : !last ? 'ต่อไป: ' + (TABS[st.tab + 1].id === 'sum' ? 'สรุป' : TABS[st.tab + 1].name) : !bm ? 'เลือก BM ก่อน' : !S.all ? 'ยังเหลือ ' + S.remain + ' ข้อ' : st.saving ? 'กำลังบันทึก…' : 'บันทึกผลประเมิน BM';
      html += '</div><div class="bottombar"><div class="inner"><button class="btn" id="next"' + (st.data && (!last || ready) ? '' : ' disabled') + '>' + esc(label) + '</button></div></div>';
      app.innerHTML = html;
      wireHeader();

      $('#br').onchange = function (e) { st.branch = e.target.value; st.bmId = ''; st.tab = 0; st.marks = {}; st.notes = {}; if (st.branch) load(); else draw(); };
      var bs = $('#bm'); if (bs) bs.onchange = function (e) { st.bmId = e.target.value; draw(); };
      app.querySelectorAll('[data-tab]').forEach(function (el) { el.onclick = function () { st.tab = Number(el.getAttribute('data-tab')); draw(); window.scrollTo(0, 0); }; });
      app.querySelectorAll('[data-mark]').forEach(function (el) {
        el.onclick = function () { var k = el.getAttribute('data-mark'), v = el.getAttribute('data-v'); st.marks[k] = st.marks[k] === v ? undefined : v; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      app.querySelectorAll('[data-note]').forEach(function (el) { el.oninput = function () { st.notes[el.getAttribute('data-note')] = el.value; }; });
      var pu = $('#pdfUp');
      if (pu) pu.onchange = function () {
        var f = pu.files && pu.files[0]; if (!f) return;
        st.pdf = { name: f.name, busy: true }; var y = window.scrollY; draw(); window.scrollTo(0, y);
        pdfText(f).then(function (txt) {
          var R = parseSealions(txt);
          if (R.ach == null && !R.rows.length) throw new Error('ไม่เจอตัวเลขยอดขายในไฟล์นี้ · ใช้ PDF หน้า "สรุปก่อนเข้าสาขา" จาก Sealions Dashboard');
          st.pdf = { name: f.name, r: R };
          var sec = SECS.filter(function (s) { return s.inputs; })[0];
          if (sec && !(R.code && R.code !== String(st.branch))) {
            var src = 'จาก PDF Sealions' + (R.asOf ? ' · ข้อมูลถึงวันที่ ' + R.asOf : '');
            if (R.ach != null) { st.nums[sec.id + '-ach'] = String(R.ach); st.notes[sec.id + '-ach'] = src; }
            if (R.focus != null) { st.nums[sec.id + '-focus'] = String(R.focus); st.notes[sec.id + '-focus'] = src + ' · เฉลี่ย ' + R.rows.length + ' รายการ'; }
            toast('ใส่ตัวเลขจาก PDF แล้ว');
          }
        }).catch(function (e) { st.pdf = { name: f.name, err: e.message }; }).then(function () { var y2 = window.scrollY; draw(); window.scrollTo(0, y2); });
      };
      app.querySelectorAll('[data-num]').forEach(function (el) {
        var k = el.getAttribute('data-num'), sid = k.split('-')[0], key = k.slice(sid.length + 1);
        var inp = (SECS.filter(function (s) { return s.id === sid; })[0].inputs || []).filter(function (x) { return x.k === key; })[0];
        el.oninput = function () { st.nums[k] = el.value; var o = app.querySelector('[data-pts="' + k + '"]'); if (o) o.textContent = inputPts(inp, numVal(el.value)); };
        el.onchange = function () { st.nums[k] = el.value; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      });
      app.querySelectorAll('[data-ex]').forEach(function (el) { el.onclick = function () { st.caseQ = C.bmEvalCaseExamples[Number(el.getAttribute('data-ex'))]; var y = window.scrollY; draw(); window.scrollTo(0, y); }; });
      [['caseQ', 'caseQ'], ['plan', 'plan'], ['agree', 'agree'], ['note', 'note']].forEach(function (p) { var el = $('#' + p[0]); if (el) el.oninput = function () { st[p[1]] = el.value; }; });
      wireSketch(st.sk, function () { var y = window.scrollY; draw(); window.scrollTo(0, y); });
      wirePhotos(st.ph, function () { var y = window.scrollY; draw(); window.scrollTo(0, y); });
      $('#next').onclick = function () {
        if (!st.data) return;
        if (!last) { st.tab++; draw(); window.scrollTo(0, 0); return; }
        if (!ready) return;
        if (st.ph.busy) { toast('รอเตรียมรูปสักครู่'); return; }
        submit(S, bm);
      };
    }

    function submit(S, bm) {
      st.saving = true; draw();
      var failed = [];
      SECS.forEach(function (s) { s.items.forEach(function (t, i) { var k = s.id + '-' + i; if (t != null && st.marks[k] === 'fail') failed.push(s.name + ': ' + t + (st.notes[k] ? ' (' + st.notes[k] + ')' : '')); }); });
      var answers = {}; Object.keys(st.marks).forEach(function (k) { if (st.marks[k]) answers[k] = { v: st.marks[k], note: st.notes[k] || '' }; });
      var vals = {};
      SECS.forEach(function (s) {
        (s.inputs || []).forEach(function (inp) {
          var k = s.id + '-' + inp.k, v = numVal(st.nums[k]); if (v == null) return;
          vals[s.id] = vals[s.id] || {}; vals[s.id][inp.k] = v;
          answers[k] = { v: v >= 100 ? 'pass' : 'fail', val: v, note: st.notes[k] || '' };
          if (v < 100) failed.push(s.name + ': ' + inp.name + ' ' + v + '%' + (st.notes[k] ? ' (' + st.notes[k] + ')' : ''));
        });
      });
      var sections = { auto: S.auto.rows.map(function (r) { return { k: r.k, v: r.v, pts: r.pts, w: r.w }; }) };
      S.secs.forEach(function (s) { sections[s.id] = { pts: s.pts, w: s.w, p: s.p, n: s.n }; if (vals[s.id]) sections[s.id].vals = vals[s.id]; });
      api({ action: ed ? 'updateEval' : 'saveEval', ev: {
        id: ed ? ed.id : undefined,
        period: st.period, branch: st.branch, bmId: bm.id, bmName: bm.name, bmPosition: bm.position,
        auditorId: u.id, auditorName: u.name, autoScore: S.auto.score, bScore: S.bScore, totalScore: S.total, grade: gradeOf(S.total),
        sections: sections, caseQuestion: st.caseQ, bmPlan: st.plan, agreements: st.agree, failedItems: failed, note: st.note, sketch: st.sk.url, photos: photosPayload(st.ph), answers: answers
      } }, true).then(function (j) { toast(ed ? 'แก้ไขผลประเมิน BM แล้ว' : 'บันทึกผลประเมิน BM แล้ว'); go('#/bmeval/' + (ed ? ed.id : j.id)); })
        .catch(function (e) { st.saving = false; draw(); toast('บันทึกไม่สำเร็จ: ' + e.message); });
    }
    if (ed) {
      draw();
      api({ action: 'evals', limit: 1000 }).then(function (jj) {
        var e = (jj.evals || []).filter(function (x) { return String(x.eval_id) === String(ed.id); })[0];
        if (!e) { ed.err = 'ไม่พบผลประเมินนี้'; draw(); return; }
        if (!canEdit(String(e.period))) { ed.err = 'แก้ไขได้เฉพาะผลประเมินของเดือนปัจจุบัน'; draw(); return; }
        var ans = {}; try { ans = JSON.parse(e.answers_json || '{}'); } catch (er) {}
        SECS.forEach(function (sx) {
          sx.items.forEach(function (t, i) { var k = sx.id + '-' + i, r = ans[k]; if (r && r.v) { st.marks[k] = r.v; if (r.note) st.notes[k] = r.note; } });
          (sx.inputs || []).forEach(function (inp) { var k = sx.id + '-' + inp.k, r = ans[k]; if (r && r.val != null) { st.nums[k] = String(r.val); if (r.note) st.notes[k] = r.note; } });
        });
        try { ed.photoN = (JSON.parse(e.photos_json || '[]') || []).length; } catch (er) {}
        st.branch = String(e.branch_code); st.bmId = String(e.bm_id); st.period = String(e.period);
        st.caseQ = e.case_question || ''; st.plan = e.bm_plan || ''; st.agree = e.agreements || ''; st.note = e.note || '';
        ed.e = e; ed.loaded = true;
        load();
      }).catch(function (er) { ed.err = 'โหลดข้อมูลไม่ได้: ' + er.message; draw(); });
      return;
    }
    draw();
  }

  /* ---------------- ประเมิน BM · ภาพรวม 17 สาขา (ASM) ---------------- */
  function viewBmEvalList() {
    var st = { month: 'all', evals: null };
    app.innerHTML = '<div class="wrap">' + header('ASM · 17 สาขา', 'ผลประเมิน BM', true) +
      '<a class="btn" href="#/bmeval/new">ประเมิน BM</a><div id="body" style="margin-top:14px">' + loading() + '</div></div>';
    wireHeader();
    api({ action: 'evals', limit: 1000 }).then(function (j) { st.evals = j.evals || []; draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });
    function draw() {
      var months = {}; months[monthKey(new Date())] = 1; st.evals.forEach(function (e) { if (e.period) months[e.period] = 1; });
      var mlist = Object.keys(months).sort().reverse();
      var inM = st.evals.filter(function (e) { return st.month === 'all' || e.period === st.month; });
      var latest = {}; inM.forEach(function (e) { if (!latest[e.branch_code]) latest[e.branch_code] = e; });
      var hist = {}; st.evals.forEach(function (e) { hist[e.branch_code] = hist[e.branch_code] || {}; if (!hist[e.branch_code][e.period]) hist[e.branch_code][e.period] = e; });
      var L = Object.keys(latest).map(function (k) { return latest[k]; });
      var avg = avgOf(L.map(function (e) { return e.total_score; }));
      var gc = { A: 0, B: 0, C: 0, D: 0 }; L.forEach(function (e) { if (gc[e.grade] != null) gc[e.grade]++; });
      // หมวดเฉลี่ย
      var secAvg = (C.bmEvalSections || []).map(function (s) {
        var v = L.map(function (e) { try { var x = JSON.parse(e.sections_json || '{}')[s.id]; return x ? x.pts / x.w * 100 : null; } catch (er) { return null; } });
        return { name: s.name, p: avgOf(v) };
      });
      var autoAvg = avgOf(L.map(function (e) { return Number(e.auto_score) / autoMaxOf(e) * 100; }));
      var fails = {}; L.forEach(function (e) { String(e.failed_items || '').split(' | ').filter(Boolean).forEach(function (f) { var k = f.replace(/\s*\(.*\)$/, ''); fails[k] = fails[k] || []; fails[k].push(e.branch_code); }); });
      var tops = Object.keys(fails).map(function (k) { return { t: k, br: fails[k] }; }).sort(function (a, b) { return b.br.length - a.br.length; }).slice(0, 6);
      var prevMonths = st.month === 'all' ? [] : mlist.filter(function (m) { return m < st.month; }).slice(0, 2).reverse();
      var rows = BRANCHES.slice().sort(function (x, y) { var a = latest[x.code], b = latest[y.code]; if (!a && !b) return 0; if (!a) return 1; if (!b) return -1; return Number(b.total_score) - Number(a.total_score); });
      var rank = 0;
      $('#body').innerHTML =
        '<div class="field"><label for="m">เดือน</label><select id="m" class="input"><option value="all"' + (st.month === 'all' ? ' selected' : '') + '>ล่าสุดของแต่ละสาขา (ทุกเดือน)</option>' + mlist.map(function (k) { return '<option value="' + k + '"' + (k === st.month ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>'; }).join('') + '</select></div>' +
        '<div class="grid3" style="margin-top:12px"><div class="card dark stat"><div class="label">ประเมินแล้ว</div><div class="value">' + L.length + '/17</div></div>' +
        '<div class="card stat"><div class="label">คะแนนเฉลี่ย</div><div class="value ' + pctColor(avg) + '">' + (avg == null ? '–' : avg) + '</div></div>' +
        '<div class="card stat"><div class="label">เกรด A · B · C · D</div><div class="value" style="font-size:18px">' + gc.A + ' · ' + gc.B + ' · <span class="bad">' + gc.C + ' · ' + gc.D + '</span></div></div></div>' +
        '<div class="grid-ipad-2" style="margin-top:12px"><div class="card"><h2 class="h2">เฉลี่ยรายหมวด (%)</h2><div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">' +
        [{ name: 'A · อัตโนมัติ', p: autoAvg }].concat(secAvg).map(function (s) { return '<div class="row"><span class="small ellipsis" style="width:46%">' + esc(s.name) + '</span>' + bar(s.p) + '<span class="small" style="width:44px;text-align:right;font-weight:700">' + pctTxt(s.p) + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="card"><h2 class="h2">ข้อที่ BM ยังไม่ผ่านบ่อย</h2>' + (tops.length ? tops.map(function (t) { return '<div style="padding:8px 0;border-top:1px solid #ECEEF1"><div class="row between" style="align-items:flex-start"><span class="small" style="flex:1">' + esc(t.t) + '</span><b class="small bad">' + t.br.length + ' สาขา</b></div><div class="tiny muted">' + t.br.join(', ') + '</div></div>'; }).join('') : '<p class="small muted" style="margin:8px 0 0">' + (L.length ? 'ผ่านทุกข้อ' : 'ยังไม่มีข้อมูลเดือนนี้') + '</p>') + '</div></div>' +
        '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">อันดับ BM</h2><span class="small muted">' + (st.month === 'all' ? 'ผลล่าสุดของแต่ละสาขา' : esc(monthLabel(st.month))) + '</span></div>' +
        '<div class="card" style="padding:0;overflow-x:auto"><table class="tbl"><thead><tr><th>#</th><th>สาขา · BM</th>' + prevMonths.map(function (m) { return '<th class="num">' + esc(monthLabel(m).split(' ')[0].slice(0, 6)) + '</th>'; }).join('') + '<th class="num">A</th><th class="num">B</th><th class="num">รวม</th><th class="num">เกรด</th></tr></thead><tbody>' +
        rows.map(function (b) {
          var e = latest[b.code];
          var pm = prevMonths.map(function (m) { var x = hist[b.code] && hist[b.code][m]; return '<td class="num muted">' + (x ? x.total_score : '–') + '</td>'; }).join('');
          if (!e) return '<tr><td></td><td><b>' + b.code + '</b> <span class="muted">' + esc(b.name.replace(/^Studio ?7-?/, '')) + '</span></td>' + pm + '<td colspan="4" class="small bad">ยังไม่ประเมิน</td></tr>';
          rank++;
          return '<tr data-go="' + esc(e.eval_id) + '" style="cursor:pointer"><td class="muted">' + rank + '</td><td><b>' + b.code + '</b> ' + esc(firstName(e.bm_name)) + '<div class="tiny muted">' + esc(b.name.replace(/^Studio ?7-?/, '')) + (st.month === 'all' ? ' · ' + esc(monthLabel(e.period)) : '') + '</div></td>' + pm +
            '<td class="num">' + e.auto_score + '</td><td class="num">' + e.b_score + '</td><td class="num"><b class="' + pctColor(e.total_score) + '">' + e.total_score + '</b></td><td class="num"><b class="' + gradeCls(e.grade) + '">' + esc(e.grade) + '</b></td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<p class="tiny muted" style="margin:8px 4px 0">A = คะแนนอัตโนมัติ · B = คะแนนที่ AM ประเมิน · แตะแถวเพื่อดูรายละเอียด</p>';
      $('#m').onchange = function (e) { st.month = e.target.value; draw(); };
      app.querySelectorAll('[data-go]').forEach(function (el) { el.onclick = function () { go('#/bmeval/' + el.getAttribute('data-go')); }; });
    }
  }

  /* ---------------- ประเมิน BM · รายละเอียด (ASM + BM) ---------------- */
  function viewBmEvalDetail(id) {
    var u = user();
    app.innerHTML = '<div class="wrap">' + header('ผลประเมินการทำงานของ BM', 'รายละเอียด', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    var params = { action: 'evals', limit: 1000 }; if (u.role !== 'ASM') params.branch = u.branch;
    api(params).then(function (j) {
      var e = (j.evals || []).filter(function (x) { return String(x.eval_id) === String(id); })[0];
      if (!e) { $('#body').innerHTML = '<div class="alert">ไม่พบผลประเมินนี้</div>'; return; }
      var sec = {}, ans = {}; try { sec = JSON.parse(e.sections_json || '{}'); } catch (er) {} try { ans = JSON.parse(e.answers_json || '{}'); } catch (er) {}
      var html = '<div class="card dark"><div class="small muted">สาขา ' + esc(e.branch_code) + ' · ' + esc(e.branch_name) + '</div>' +
        '<div style="font-size:18px;font-weight:700;margin-top:2px">' + esc(e.bm_name) + ' <span class="small muted">· ' + esc(e.bm_position) + '</span></div>' +
        '<div class="row" style="align-items:baseline;gap:12px"><span style="font-size:44px;font-weight:700;color:' + (Number(e.total_score) >= 80 ? '#8FB2FF' : '#FF9B5C') + '">' + e.total_score + '</span><span style="font-size:20px;font-weight:700">เกรด ' + esc(e.grade) + '</span></div>' +
        '<div class="small muted">' + esc(monthLabel(e.period)) + ' · ' + fmtDate(e.saved_at) + ' · โดย ASM</div>' +
        '<div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">' +
        [{ name: 'A · อัตโนมัติ', pts: Number(e.auto_score), w: autoMaxOf(e) }].concat((C.bmEvalSections || []).filter(function (s) { return sec[s.id]; }).map(function (s) { var x = sec[s.id]; return { name: s.name, pts: x.pts || 0, w: x.w || s.w }; })).map(function (s) {
          return '<div class="row"><span class="small ellipsis" style="width:42%">' + esc(s.name) + '</span>' + bar(Math.round(s.pts / s.w * 100), true) + '<span class="small" style="width:60px;text-align:right;font-weight:700">' + s.pts + '/' + s.w + '</span></div>';
        }).join('') + '</div></div>';
      if (e.agreements) html += '<div class="card" style="margin-top:12px;border:2px solid var(--blue)"><h2 class="h2">ข้อตกลงครั้งนี้</h2><p style="margin:8px 0 0;white-space:pre-wrap">' + esc(e.agreements) + '</p></div>';
      if (e.case_question || e.bm_plan) html += '<div class="card" style="margin-top:12px"><h2 class="h2">โจทย์คิดวิเคราะห์</h2>' + (e.case_question ? '<p class="small" style="margin:8px 0 0"><span class="muted">โจทย์:</span> ' + esc(e.case_question) + '</p>' : '') + (e.bm_plan ? '<p class="small" style="margin:6px 0 0;white-space:pre-wrap"><span class="muted">แผนของ BM:</span> ' + esc(e.bm_plan) + '</p>' : '') + '</div>';
      if (sec.auto) html += '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">A · อัตโนมัติ</h2></div><div class="list">' + sec.auto.map(function (r) {
        var d = (C.bmEvalAuto || []).filter(function (x) { return x.k === r.k; })[0] || { name: { spot: 'Spot-check สม่ำเสมอ' }[r.k] || r.k };
        return '<div><span style="flex:1"><b class="small">' + esc(d.name) + '</b><span class="small muted" style="display:block">' + esc(r.v) + '</span></span><span class="score">' + r.pts + '<span class="small muted">/' + r.w + '</span></span></div>';
      }).join('') + '</div>';
      (C.bmEvalSections || []).forEach(function (s) {
        var x = sec[s.id]; if (!x && e.sections_json) return; // หมวดที่เพิ่มทีหลัง ไม่มีในผลประเมินเก่า
        x = x || {};
        html += '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">' + esc(s.name) + '</h2><span class="small muted">' + (x.pts || 0) + '/' + (x.w || s.w) + '</span></div>';
        if (s.inputs && x.vals) {
          s.inputs.forEach(function (inp) {
            var v = x.vals[inp.k], r = ans[s.id + '-' + inp.k] || {};
            html += '<div class="item ' + (v == null ? '' : v >= 100 ? 'pass' : 'fail') + '"><div class="q"><span style="flex:1">' + esc(inp.name) + '</span><b class="' + (v == null ? 'muted' : v >= 100 ? 'good' : 'bad') + '">' + (v == null ? '–' : v + '%') + '</b><span class="small muted" style="margin-left:8px">' + inputPts(inp, v == null ? null : Number(v)) + '/' + inp.w + '</span></div>' +
              (r.note ? '<div class="small muted" style="margin-top:6px">หมายเหตุ: ' + esc(r.note) + '</div>' : '') + '</div>';
          });
          return;
        }
        var no = 0;
        (s.items.length ? s.items : (s.legacyItems || [])).forEach(function (t, i) {
          var r = ans[s.id + '-' + i] || {};
          if (t == null) { t = (s.retired || {})[i]; if (!t || !r.v) return; } // ข้อที่ตัดออก · แสดงเฉพาะผลเก่าที่เคยตอบ
          else if (x.n && i >= x.n && !r.v) return; // ข้อที่เพิ่มทีหลัง
          no++;
          html += '<div class="item ' + (r.v || '') + '"><div class="q"><span class="n">' + no + '</span><span style="flex:1">' + esc(t) + '</span><b class="small ' + (r.v === 'pass' ? 'good' : r.v === 'fail' ? 'bad' : 'muted') + '">' + (r.v === 'pass' ? 'ผ่าน' : r.v === 'fail' ? 'ไม่ผ่าน' : '–') + '</b></div>' +
            (r.note ? '<div class="small muted" style="margin-top:6px">หมายเหตุ: ' + esc(r.note) + '</div>' : '') + '</div>';
        });
      });
      if (e.note) html += '<div class="card" style="margin-top:14px"><h2 class="h2">โน้ตเพิ่มเติม</h2><p class="small" style="margin:8px 0 0;white-space:pre-wrap">' + esc(e.note) + '</p></div>';
      html += photosView(e.photos_json) + sketchView(e.sketch_url);
      if (canEdit(String(e.period))) html += '<a class="btn ghost" style="margin-top:14px" href="#/bmeval/edit/' + esc(e.eval_id) + '">แก้ไขผลประเมินนี้</a>';
      else if (u.role === 'ASM') html += '<p class="tiny muted" style="margin:12px 4px 0">ผลประเมินเดือนที่ผ่านมาแล้วแก้ไขไม่ได้</p>';
      if (e.edited_at) html += '<p class="tiny muted" style="margin:6px 4px 0">แก้ไขล่าสุด ' + esc(fmtDate(e.edited_at)) + '</p>';
      $('#body').innerHTML = html;
    }).catch(function (er) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(er.message) + '</div>'; });
  }

  /* ---------------- BM home · ผลประเมินการทำงานจาก AM ---------------- */
  function bmEvalCard(el) {
    var u = user();
    api({ action: 'evals', branch: u.branch, limit: 20 }).then(function (j) {
      var list = (j.evals || []).filter(function (e) { return String(e.bm_id) === String(u.id); });
      var e = list[0];
      if (!e) { el.innerHTML = ''; return; }
      el.innerHTML = '<a class="card" href="#/bmeval/' + esc(e.eval_id) + '" style="display:block;color:var(--text);margin-top:12px;border:2px solid var(--blue)">' +
        '<div class="row between"><span class="small muted">ผลประเมินการทำงานจาก AM · ' + esc(monthLabel(e.period)) + '</span><span class="small" style="color:var(--blue)">ดูรายละเอียด ›</span></div>' +
        '<div class="row" style="align-items:baseline;gap:10px;margin-top:2px"><span style="font-size:32px;font-weight:700" class="' + pctColor(e.total_score) + '">' + e.total_score + '</span><b class="' + gradeCls(e.grade) + '">เกรด ' + esc(e.grade) + '</b>' +
        (list[1] ? '<span class="small muted">ครั้งก่อน ' + list[1].total_score + '</span>' : '') + '</div>' +
        (e.agreements ? '<div class="small" style="margin-top:8px;background:var(--blue-soft);border-radius:10px;padding:8px 10px"><b>ข้อตกลงกับ AM</b><div style="white-space:pre-wrap;margin-top:2px">' + esc(e.agreements) + '</div></div>' : '') + '</a>';
    }).catch(function () { el.innerHTML = ''; });
  }


  /* ---------------- อัปโหลดรูป (ถ่ายรูป / เลือกจากคลังภาพ) ---------------- */
  var MAX_PHOTOS = 10;
  var photoInput = null;
  function pickPhotos(onFiles) {
    if (!photoInput) {
      photoInput = document.createElement('input');
      photoInput.type = 'file'; photoInput.accept = 'image/*'; photoInput.multiple = true; photoInput.hidden = true;
      document.body.appendChild(photoInput);
    }
    photoInput.value = '';
    photoInput.onchange = function () { onFiles(Array.prototype.slice.call(photoInput.files || [])); };
    photoInput.click();
  }
  // ย่อรูปให้เล็กลงก่อนส่ง (ด้านยาวสุด 1280px · JPEG)
  function shrinkImage(file) {
    return new Promise(function (resolve, reject) {
      var rd = new FileReader();
      rd.onerror = reject;
      rd.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('เปิดรูปไม่ได้')); };
        img.onload = function () {
          var max = 1280, w = img.naturalWidth, h = img.naturalHeight, sc = Math.min(1, max / Math.max(w, h));
          var c = document.createElement('canvas'); c.width = Math.round(w * sc); c.height = Math.round(h * sc);
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.72));
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    });
  }
  // ph = { list: [{ url, caption }], busy: 0 }
  function photoThumbs(ph, caption) {
    var items = ph.list.map(function (p, i) { return { p: p, i: i }; }).filter(function (x) { return caption == null || x.p.caption === caption; });
    if (!items.length) return '';
    return '<div class="thumbs">' + items.map(function (x) {
      return '<div class="thumb"><img src="' + x.p.url + '" alt="รูปที่แนบ ' + (x.i + 1) + '">' +
        (caption == null && x.p.caption ? '<span class="cap">' + esc(x.p.caption) + '</span>' : '') +
        '<button class="del" data-photo-del="' + x.i + '" aria-label="ลบรูป">×</button></div>';
    }).join('') + '</div>';
  }
  function photoBlock(ph) {
    return '<div class="photo-field">' + photoThumbs(ph) +
      '<button class="btn ghost small" data-photo-add="" style="width:100%;margin-top:' + (ph.list.length ? '8px' : '0') + '"' + (ph.list.length >= MAX_PHOTOS ? ' disabled' : '') + '>' + ICON.cam +
      (ph.busy ? ' กำลังเตรียมรูป…' : ph.list.length >= MAX_PHOTOS ? ' ครบ ' + MAX_PHOTOS + ' รูปแล้ว' : ' ถ่ายรูป / อัปโหลดรูป (' + ph.list.length + '/' + MAX_PHOTOS + ')') + '</button></div>';
  }
  function itemPhotoBtn(ph, caption) {
    return photoThumbs(ph, caption) + '<button class="btn ghost small" data-photo-add="' + esc(caption) + '" style="margin-top:8px"' + (ph.list.length >= MAX_PHOTOS ? ' disabled' : '') + '>' + ICON.cam + ' แนบรูปข้อนี้</button>';
  }
  function wirePhotos(ph, redraw) {
    app.querySelectorAll('[data-photo-add]').forEach(function (el) {
      el.onclick = function () {
        var cap = el.getAttribute('data-photo-add');
        pickPhotos(function (files) {
          files = files.slice(0, MAX_PHOTOS - ph.list.length);
          if (!files.length) return;
          ph.busy += files.length; redraw();
          files.forEach(function (f) {
            shrinkImage(f).then(function (url) { if (ph.list.length < MAX_PHOTOS) ph.list.push({ url: url, caption: cap }); })
              .catch(function () { toast('เปิดรูปบางรูปไม่ได้'); })
              .then(function () { ph.busy--; redraw(); });
          });
        });
      };
    });
    app.querySelectorAll('[data-photo-del]').forEach(function (el) {
      el.onclick = function () { ph.list.splice(Number(el.getAttribute('data-photo-del')), 1); redraw(); };
    });
  }
  function photosPayload(ph) { return ph.list.map(function (p) { return { data: p.url, caption: p.caption }; }); }
  function photosView(json) {
    var list = []; try { list = JSON.parse(json || '[]') || []; } catch (e) {}
    if (!list.length) return '';
    return '<div class="card" style="margin-top:12px"><h2 class="h2">รูปที่แนบ (' + list.length + ')</h2><div class="thumbs view">' + list.map(function (p) {
      return '<a class="thumb" href="' + esc(String(p.url).replace('sz=w1600', 'sz=w2400')) + '" target="_blank" rel="noopener"><img src="' + esc(p.url) + '" alt="' + esc(p.caption || 'รูปที่แนบ') + '" loading="lazy">' + (p.caption ? '<span class="cap">' + esc(p.caption) + '</span>' : '') + '</a>';
    }).join('') + '</div></div>';
  }



  /* ---------------- ประวัติการฝึกทีม (BM ดูสาขาตัวเอง · ASM ดูได้ทุกสาขา) ---------------- */
  function rpInfo(l) {
    var t = String(l.topic || '');
    if (!/^Role-play/.test(t)) return null;
    var p = t.split(' · '), devs = C.roleplayDevices || [];
    if (devs.indexOf(p[1]) >= 0) return { dev: p[1], type: p.length > 3 ? p[2] : '', who: p.length > 3 ? p.slice(3).join(' · ') : p.slice(2).join(' · ') };
    return { dev: '', type: '', who: p.slice(1).join(' · ') };
  }
  function shortDate(d) { return fmtDate(d).split(' ').slice(0, 2).join(' '); }

  function viewHistory(code) {
    var u = user(), isAm = u.role === 'ASM';
    var st = { code: code || '', month: store('mp_hist_month') || 'all', open: '', team: null, logs: null, err: '' };
    var DEVS = C.roleplayDevices || [];
    app.innerHTML = '<div class="wrap">' + header(isAm ? 'ASM · รายงานรายสาขา' : 'สาขา ' + u.branch, 'ประวัติการฝึกทีม', true) + '<div id="body">' + loading() + '</div></div>';
    wireHeader();
    function load() {
      st.team = null; st.logs = null; st.err = '';
      if (!st.code) { draw(); return; }
      var c = st.code;
      Promise.all([loadTeam(c), api({ action: 'logs', branch: c, limit: 3000 })]).then(function (r) {
        if (c !== st.code) return;
        st.team = r[0]; st.logs = (r[1].logs || []).filter(function (l) { return l.type === 'score' || l.type === 'demo'; }); draw();
      }).catch(function (e) { st.err = e.message; draw(); });
      draw();
    }
    function draw() {
      var html = '';
      if (isAm) html += '<div class="field"><label for="br">สาขา</label><select id="br" class="input"><option value="">— เลือกสาขา —</option>' +
        BRANCHES.map(function (x) { return '<option value="' + x.code + '"' + (x.code === st.code ? ' selected' : '') + '>ID' + x.code + ' : ' + esc(x.name) + '</option>'; }).join('') + '</select></div>';
      if (!st.code) { $('#body').innerHTML = html + '<p class="small muted" style="margin:12px 4px">เลือกสาขาเพื่อดูประวัติ</p>'; wire(); return; }
      if (st.err) { $('#body').innerHTML = html + '<div class="alert" style="margin-top:12px">โหลดข้อมูลไม่ได้: ' + esc(st.err) + '</div>'; wire(); return; }
      if (!st.logs) { $('#body').innerHTML = html + loading(); wire(); return; }

      var months = {}; st.logs.forEach(function (l) { months[monthKey(l.saved_at)] = 1; }); months[monthKey(new Date())] = 1;
      var mlist = Object.keys(months).filter(Boolean).sort().reverse();
      var logs = st.logs.filter(function (l) { return st.month === 'all' || monthKey(l.saved_at) === st.month; });
      var scores = logs.filter(function (l) { return l.type === 'score'; });
      var rps = scores.filter(function (l) { return rpInfo(l); });
      var trained = {}; scores.forEach(function (l) { trained[l.staff_id] = 1; });
      var avg = avgOf(scores.map(function (l) { return l.pct; }));
      // ข้อที่ทีมพลาดบ่อย
      var miss = {}; scores.forEach(function (l) { String(l.failed_items || '').split(' | ').filter(Boolean).forEach(function (f) { miss[f] = (miss[f] || 0) + 1; }); });
      var tops = Object.keys(miss).map(function (k) { return { t: k, n: miss[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
      // ตารางคน × อุปกรณ์
      var byStaff = {};
      st.team.forEach(function (m) { byStaff[m.id] = { m: m, dev: {}, real: [], demo: {}, all: [] }; });
      logs.forEach(function (l) {
        var x = byStaff[l.staff_id];
        if (!x) { x = byStaff[l.staff_id] = { m: { id: l.staff_id, name: l.staff_name + ' (ไม่อยู่ในสาขาแล้ว)', position: l.staff_position }, dev: {}, real: [], demo: {}, all: [], gone: true }; }
        x.all.push(l);
        if (l.type === 'demo') { if (Number(l.pct) === 100) x.demo[l.topic] = 1; return; }
        var r = rpInfo(l);
        if (r && r.dev) { (x.dev[r.dev] = x.dev[r.dev] || []).push(l); }
        else if (!r) x.real.push(l);
        else (x.dev['อื่นๆ'] = x.dev['อื่นๆ'] || []).push(l);
      });
      var rows = Object.keys(byStaff).map(function (k) { return byStaff[k]; }).filter(function (x) { return !x.gone || x.all.length; });
      rows.sort(function (a, b) { return a.all.length - b.all.length; });
      var neverN = rows.filter(function (x) { return !x.all.some(function (l) { return l.type === 'score'; }); }).length;

      html += '<div class="field" style="margin-top:' + (isAm ? '10px' : '0') + '"><label for="m">ช่วงเวลา</label><select id="m" class="input"><option value="all"' + (st.month === 'all' ? ' selected' : '') + '>ทั้งหมด</option>' +
        mlist.map(function (k) { return '<option value="' + k + '"' + (k === st.month ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>'; }).join('') + '</select></div>' +
        '<div class="grid3" style="margin-top:12px">' +
        '<div class="card dark stat"><div class="label">ฝึกแล้ว</div><div class="value">' + Object.keys(trained).filter(function (id) { return byStaff[id] && !byStaff[id].gone; }).length + '/' + st.team.length + '</div><div class="tiny muted">คน</div></div>' +
        '<div class="card stat"><div class="label">Role-play</div><div class="value">' + rps.length + '</div><div class="tiny muted">ครั้ง · ขายจริง ' + (scores.length - rps.length) + '</div></div>' +
        '<div class="card stat"><div class="label">คะแนนเฉลี่ย</div><div class="value ' + pctColor(avg) + '">' + pctTxt(avg) + '</div><div class="tiny muted">' + (neverN ? '<span class="bad">ยังไม่เคยฝึก ' + neverN + ' คน</span>' : 'ฝึกครบทุกคน') + '</div></div></div>' +

        '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">รายคน × อุปกรณ์</h2><span class="small muted">แตะชื่อเพื่อดูประวัติ</span></div>' +
        '<div class="card" style="padding:0;overflow-x:auto"><table class="tbl hist"><thead><tr><th>พนักงาน</th>' + DEVS.map(function (d) { return '<th class="num">' + esc(d === 'Apple Watch' ? 'Watch' : d) + '</th>'; }).join('') + '<th class="num">ขายจริง</th><th class="num">Demo</th></tr></thead><tbody>' +
        rows.map(function (x) {
          var cells = DEVS.map(function (d) {
            var a = x.dev[d]; if (!a) return '<td class="num"><span class="none">–</span></td>';
            var last = a[0]; return '<td class="num"><b class="' + pctColor(last.pct) + '">' + last.pct + '%</b>' + (a.length > 1 ? '<span class="tiny muted"> ×' + a.length + '</span>' : '') + '</td>';
          }).join('');
          var real = x.real[0];
          var nd = Object.keys(x.demo).length, isPia = x.m.position === 'PIA';
          var openRow = st.open === x.m.id;
          var tr = '<tr data-open="' + esc(x.m.id) + '" class="' + (openRow ? 'on' : '') + '" style="cursor:pointer"><td><b>' + esc(firstName(x.m.name)) + '</b> <span class="tiny muted">' + esc(x.m.position || '') + '</span>' + (!x.all.length ? '<div class="tiny bad">ยังไม่เคยฝึก</div>' : '') + '</td>' + cells +
            '<td class="num">' + (real ? '<b class="' + pctColor(real.pct) + '">' + real.pct + '%</b>' + (x.real.length > 1 ? '<span class="tiny muted"> ×' + x.real.length + '</span>' : '') : '<span class="none">–</span>') + '</td>' +
            '<td class="num">' + (isPia ? nd + '/4' : '<span class="tiny muted">–</span>') + '</td></tr>';
          if (openRow) {
            tr += '<tr class="detail"><td colspan="' + (DEVS.length + 3) + '">' + (x.all.length ? x.all.map(function (l) {
              var r = rpInfo(l), title, by = l.bm_name === 'ASM' ? 'ASM' : 'BM';
              if (l.type === 'demo') title = 'Demo Product · ' + esc(l.topic);
              else if (r) title = 'Role-play' + (r.dev ? ' · ' + esc(r.dev) : '') + (r.type ? ' · ' + esc(r.type) : '') + '<div class="tiny muted">ลูกค้า: ' + esc(r.who) + '</div>';
              else title = l.topic ? esc(l.topic) : 'ประเมินจากการขายจริง';
              var fails = String(l.failed_items || '').split(' | ').filter(Boolean);
              return '<div class="hrow"><div class="row between" style="align-items:flex-start;gap:10px"><div style="flex:1;min-width:0"><b class="small">' + title + '</b></div>' +
                '<div style="text-align:right;flex:none"><b class="' + pctColor(l.pct) + '">' + (l.type === 'demo' ? l.score + '/' + l.max_score : l.pct + '%') + '</b><div class="tiny muted">' + shortDate(l.saved_at) + ' · โดย ' + by + '</div></div></div>' +
                (fails.length ? '<div class="tiny bad" style="margin-top:4px">ต้องฝึกต่อ: ' + fails.map(esc).join(' · ') + '</div>' : '') +
                (l.note ? '<div class="tiny muted" style="margin-top:2px">โน้ต: ' + esc(l.note) + '</div>' : '') + '</div>';
            }).join('') : '<p class="small muted" style="margin:4px 0">ยังไม่มีบันทึกการฝึกในช่วงนี้</p>') +
              ('<div class="row" style="gap:8px;margin-top:8px"><a class="btn ghost small" href="' + (isAm ? '#/am/roleplay' : '#/bm/roleplay') + '">Role-play</a>' + '<a class="btn ghost small" href="' + (isAm ? '#/am/score/' + esc(st.code) + '/' + esc(x.m.id) : '#/bm/score/' + esc(x.m.id)) + '">ประเมินพนักงาน (ขาย · PIA)</a></div>') + '</td></tr>';
          }
          return tr;
        }).join('') + '</tbody></table></div>' +
        '<p class="tiny muted" style="margin:8px 4px 0">ตัวเลข = คะแนนครั้งล่าสุด · ×2 = ฝึกแล้ว 2 ครั้ง · – = ยังไม่เคยฝึก · Demo = อุปกรณ์ที่ผ่านครบ 4 ขั้น (เฉพาะ PIA)</p>' +

        '<div class="card" style="margin-top:14px"><h2 class="h2">หัวข้อที่ทีมยังพลาดบ่อย</h2>' + (tops.length ? tops.map(function (t) {
          return '<div class="row between" style="padding:8px 0;border-top:1px solid #ECEEF1"><span class="small" style="flex:1">' + esc(t.t) + '</span><b class="small bad">' + t.n + ' ครั้ง</b></div>';
        }).join('') : '<p class="small muted" style="margin:8px 0 0">ยังไม่มีข้อมูล</p>') + '</div>';
      $('#body').innerHTML = html;
      wire();
    }
    function wire() {
      var b = $('#br'); if (b) b.onchange = function (e) { if (e.target.value) location.replace('#/history/' + e.target.value); };
      var m = $('#m'); if (m) m.onchange = function (e) { st.month = e.target.value; store('mp_hist_month', st.month); draw(); };
      app.querySelectorAll('[data-open]').forEach(function (el) { el.onclick = function () { var id = el.getAttribute('data-open'); st.open = st.open === id ? '' : id; var y = window.scrollY; draw(); window.scrollTo(0, y); }; });
    }
    load();
  }


  /* ---------------- ASM · ภาพรวมการฝึกของ BM ทั้ง 17 สาขา ---------------- */
  function viewHistoryOverview() {
    var st = { month: store('mp_hist_month') || monthKey(new Date()), logs: null, teams: {}, err: '' };
    if (st.month !== 'all' && !/^\d{4}-\d{2}$/.test(st.month)) st.month = monthKey(new Date());
    app.innerHTML = '<div class="wrap">' + header('ASM · 17 สาขา', 'รายงานการฝึกของ BM', true) + '<a class="btn ghost" href="#/am/roleplay" style="margin-bottom:12px">Role-play หน้าร้าน</a><div id="body">' + loading('กำลังรวบรวมข้อมูลทุกสาขา…') + '</div></div>';
    wireHeader();
    Promise.all([api({ action: 'logs', limit: 5000 })].concat(BRANCHES.map(function (b) {
      return loadTeam(b.code).then(function (t) { st.teams[b.code] = t; }).catch(function () { st.teams[b.code] = []; });
    }))).then(function (r) { st.logs = (r[0].logs || []).filter(function (l) { return l.type === 'score' || l.type === 'demo'; }); draw(); })
      .catch(function (e) { $('#body').innerHTML = '<div class="alert">โหลดข้อมูลไม่ได้: ' + esc(e.message) + '</div>'; });

    function draw() {
      var months = {}; months[monthKey(new Date())] = 1; st.logs.forEach(function (l) { months[monthKey(l.saved_at)] = 1; });
      var mlist = Object.keys(months).filter(Boolean).sort().reverse();
      var inM = function (l) { return st.month === 'all' || monthKey(l.saved_at) === st.month; };
      var rows = BRANCHES.map(function (b) {
        var team = st.teams[b.code] || [], ids = {}; team.forEach(function (m) { ids[m.id] = 1; });
        var L = st.logs.filter(function (l) { return String(l.branch_code) === b.code; });
        var bm = L.filter(function (l) { return l.bm_name !== 'ASM' && inM(l); });
        var sc = bm.filter(function (l) { return l.type === 'score'; });
        var rp = sc.filter(function (l) { return rpInfo(l); });
        var trained = {}; sc.forEach(function (l) { if (ids[l.staff_id]) trained[l.staff_id] = 1; });
        var pia = team.filter(function (m) { return m.position === 'PIA'; });
        var mx = demoMatrix(L, pia);
        var full = pia.filter(function (m) { return mx[m.id].filter(Boolean).length === C.demoDevices.length; }).length;
        var am = L.filter(function (l) { return l.bm_name === 'ASM' && l.type === 'score' && inM(l); }).length;
        var lastAt = bm.length ? bm[0].saved_at : '';
        var cov = team.length ? Math.round(Object.keys(trained).length / team.length * 100) : null;
        return { b: b, team: team.length, trained: Object.keys(trained).length, cov: cov, rp: rp.length, real: sc.length - rp.length, avg: avgOf(sc.map(function (l) { return l.pct; })), pia: pia.length, full: full, am: am, last: lastAt };
      });
      rows.sort(function (x, y) { return (x.cov == null ? 999 : x.cov) - (y.cov == null ? 999 : y.cov) || x.rp - y.rp; });
      var tTeam = rows.reduce(function (a, r) { return a + r.team; }, 0), tTr = rows.reduce(function (a, r) { return a + r.trained; }, 0);
      var tRp = rows.reduce(function (a, r) { return a + r.rp; }, 0), tReal = rows.reduce(function (a, r) { return a + r.real; }, 0);
      var none = rows.filter(function (r) { return !r.rp && !r.real; }).length;
      var zoneAvg = avgOf(st.logs.filter(function (l) { return l.type === 'score' && l.bm_name !== 'ASM' && inM(l); }).map(function (l) { return l.pct; }));
      // หัวข้อที่พลาดบ่อยทั้งโซน
      var miss = {}; st.logs.filter(function (l) { return l.type === 'score' && inM(l); }).forEach(function (l) { String(l.failed_items || '').split(' | ').filter(Boolean).forEach(function (f) { miss[f] = miss[f] || {}; miss[f][l.branch_code] = (miss[f][l.branch_code] || 0) + 1; }); });
      var tops = Object.keys(miss).map(function (k) { var n = 0; Object.keys(miss[k]).forEach(function (c) { n += miss[k][c]; }); return { t: k, n: n, br: Object.keys(miss[k]) }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);

      var html =
        '<div class="field"><label for="m">ช่วงเวลา</label><select id="m" class="input">' + mlist.map(function (k) { return '<option value="' + k + '"' + (k === st.month ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>'; }).join('') +
        '<option value="all"' + (st.month === 'all' ? ' selected' : '') + '>ทั้งหมด</option></select></div>' +
        '<div class="grid2" style="margin-top:12px">' +
        '<div class="card dark stat"><div class="label">พนักงานที่ BM ฝึกแล้ว</div><div class="value">' + tTr + '/' + tTeam + '</div><div class="tiny muted">' + (tTeam ? Math.round(tTr / tTeam * 100) : 0) + '% ของทั้งโซน</div></div>' +
        '<div class="card stat"><div class="label">Role-play / ขายจริง</div><div class="value">' + tRp + ' <span class="small muted">/ ' + tReal + '</span></div><div class="tiny muted">ครั้ง</div></div>' +
        '<div class="card stat"><div class="label">คะแนนเฉลี่ยทั้งโซน</div><div class="value ' + pctColor(zoneAvg) + '">' + pctTxt(zoneAvg) + '</div></div>' +
        '<div class="card stat"><div class="label">สาขาที่ BM ยังไม่ฝึก</div><div class="value ' + (none ? 'bad' : 'good') + '">' + none + '</div><div class="tiny muted">จาก 17 สาขา</div></div></div>' +

        '<div class="row between" style="margin:18px 4px 8px"><h2 class="h2">รายสาขา</h2><span class="small muted">แตะสาขาเพื่อดูรายคน</span></div>' +
        '<div class="list ov">' + rows.map(function (r) {
          var c = r.cov;
          return '<a href="#/history/' + r.b.code + '"><span class="code">' + r.b.code + '</span>' +
            '<span style="flex:1;min-width:0"><span class="ellipsis" style="display:block;font-weight:600">' + esc(r.b.name.replace(/^Studio ?7-?/, '')) + '</span>' +
            '<span class="row" style="gap:8px;margin-top:4px">' + bar(c) + '<span class="small" style="flex:none;font-weight:700">' + r.trained + '/' + r.team + ' คน</span></span>' +
            '<span class="tiny muted" style="display:block;margin-top:3px">' +
            (r.rp || r.real ? 'Role-play ' + r.rp + ' · ขายจริง ' + r.real + ' · เฉลี่ย <b class="' + pctColor(r.avg) + '">' + pctTxt(r.avg) + '</b>' : '<b class="bad">BM ยังไม่ได้ฝึกทีม</b>') +
            ' · Demo ' + r.full + '/' + r.pia + ' PIA' + (r.am ? ' · ASM เช็ก ' + r.am : '') + (r.last ? ' · ล่าสุด ' + shortDate(r.last) : '') + '</span></span>' +
            '<span class="score ' + pctColor(c) + '" style="min-width:48px">' + (c == null ? '–' : c + '%') + '</span></a>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin:8px 4px 0">% = พนักงานที่ BM ฝึกหรือประเมินแล้ว ÷ ทีมทั้งหมด · เรียงจากสาขาที่ฝึกน้อยที่สุด · ไม่นับครั้งที่ ASM เช็กเอง</p>' +
        '<div class="card" style="margin-top:14px"><h2 class="h2">หัวข้อที่พนักงานพลาดบ่อยทั้งโซน</h2>' + (tops.length ? tops.map(function (t) {
          return '<div style="padding:8px 0;border-top:1px solid #ECEEF1"><div class="row between"><span class="small" style="flex:1">' + esc(t.t) + '</span><b class="small bad">' + t.n + ' ครั้ง</b></div><div class="tiny muted">สาขา ' + t.br.join(', ') + '</div></div>';
        }).join('') : '<p class="small muted" style="margin:8px 0 0">ยังไม่มีข้อมูล</p>') + '</div>';
      $('#body').innerHTML = html;
      $('#m').onchange = function (e) { st.month = e.target.value; store('mp_hist_month', st.month); draw(); };
    }
  }

  render();
})();
