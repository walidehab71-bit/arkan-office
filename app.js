/* ===== seed.js ===== */
/* Default (demo) state for the Arkan virtual office. */
window.OFFICE_SEED = function () {
  const now = new Date();
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const shift = (n) => {
    const d = new Date(now);
    d.setDate(d.getDate() + n);
    return iso(d);
  };

  return {
    schema: 1,
    company: {
      name: 'أركان ريل إستيت',
      tagline: 'مقر افتراضي ثلاثي الأبعاد',
      goals: ['متابعة التسليم', 'إدارة المبيعات والعملاء', 'تنظيم الفريق'],
      showLeads: true,
    },
    settings: {
      ownerPin: '1234',
      theme: 'navy',
      layout: 'wide',
      accent: '',
    },
    huntTypes: ['بحث جديد', 'تحقق من رقم', 'قائمة اتصال', 'متابعة رقم'],
    departments: [
      { id: 'dep-admin', name: 'الإدارة', color: '#c9a227', kind: 'dept' },
      { id: 'dep-ops', name: 'التشغيل', color: '#4b8bd6', kind: 'dept' },
      { id: 'dep-prod', name: 'الإنتاج والمحتوى', color: '#8b6fd6', kind: 'dept' },
      { id: 'dep-sales', name: 'التسويق والمبيعات', color: '#2fbf7a', kind: 'dept' },
      { id: 'dep-support', name: 'خدمة العملاء', color: '#e0a33a', kind: 'dept' },
      { id: 'dep-hunt', name: 'البحث عن الأرقام', color: '#d95f8a', kind: 'dept' },
      { id: 'room-reception', name: 'استقبال', color: '#5f7691', kind: 'room' },
      { id: 'room-meeting', name: 'غرفة الاجتماعات', color: '#5f7691', kind: 'room' },
    ],
    members: [
      {
        id: 'm-walid',
        name: 'وليد',
        title: 'المالك ومدير الشركة',
        dept: 'dep-admin',
        responsibilities: ['اعتماد التسليم النهائي', 'متابعة المبيعات والعملاء', 'قرارات الأسعار والعروض'],
        deliversTo: 'كل الأقسام',
        availability: 'available',
        kind: 'real',
        demo: false,
        color: '#c9a227',
        skin: '#d9a878',
        hair: '#241c17',
        x: 9.4, z: 3.4, seed: 0.4,
      },
      {
        id: 'm-sara',
        name: 'سارة منصور',
        title: 'مديرة المكتب',
        dept: 'dep-admin',
        responsibilities: ['تنظيم الملفات والعقود', 'متابعة المواعيد', 'تجميع تقارير الأسبوع'],
        deliversTo: 'وليد',
        availability: 'busy',
        kind: 'demo',
        demo: true,
        color: '#c9a227',
        skin: '#e0b389',
        hair: '#3b2a20',
        x: 12.2, z: 3.1, seed: 1.3,
      },
      {
        id: 'm-karim',
        name: 'كريم فؤاد',
        title: 'مسؤول التشغيل',
        dept: 'dep-ops',
        responsibilities: ['تجهيز ملفات التسليم', 'التنسيق مع المطورين', 'متابعة مواعيد المعاينة'],
        deliversTo: 'خدمة العملاء',
        availability: 'available',
        kind: 'demo',
        demo: true,
        color: '#4b8bd6',
        skin: '#c99a6e',
        hair: '#1e1712',
        x: 3.2, z: 10.5, seed: 2.1,
      },
      {
        id: 'm-mariam',
        name: 'مريم عادل',
        title: 'منتجة محتوى ومونتاج',
        dept: 'dep-prod',
        responsibilities: ['مونتاج فيديوهات المشاريع', 'كتابة الكابشن', 'تصوير الوحدات'],
        deliversTo: 'التسويق والمبيعات',
        availability: 'busy',
        kind: 'demo',
        demo: true,
        color: '#8b6fd6',
        skin: '#e6bb92',
        hair: '#2a1c14',
        x: 9.6, z: 10.2, seed: 3.4,
      },
      {
        id: 'm-ahmed',
        name: 'أحمد سليم',
        title: 'مسؤول مبيعات',
        dept: 'dep-sales',
        responsibilities: ['الرد على العملاء المحتملين', 'تجهيز عروض الأسعار', 'متابعة الزيارات'],
        deliversTo: 'وليد',
        availability: 'available',
        kind: 'demo',
        demo: true,
        color: '#2fbf7a',
        skin: '#d3a173',
        hair: '#1b1410',
        x: 15.6, z: 10.4, seed: 4.2,
      },
      {
        id: 'm-nour',
        name: 'نور حسن',
        title: 'خدمة عملاء',
        dept: 'dep-support',
        responsibilities: ['الرد على واتساب والاستفسارات', 'تسجيل شكاوى ما بعد البيع', 'تذكير بمواعيد التسليم'],
        deliversTo: 'التشغيل',
        availability: 'away',
        kind: 'demo',
        demo: true,
        color: '#e0a33a',
        skin: '#e2b78d',
        hair: '#33231a',
        x: 21.4, z: 10.6, seed: 5.1,
      },
      {
        id: 'm-yasmin',
        name: 'ياسمين طارق',
        title: 'استقبال وضيافة',
        dept: 'room-reception',
        responsibilities: ['استقبال العملاء', 'تسجيل بيانات الزوار', 'تحويل الاستفسارات للقسم المناسب'],
        deliversTo: 'التسويق والمبيعات',
        availability: 'available',
        kind: 'demo',
        demo: true,
        color: '#5f7691',
        skin: '#d8a97f',
        hair: '#2b1e15',
        x: 3.4, z: 2.7, seed: 6.3,
      },
      {
        id: 'm-huda',
        name: 'هدى شاكر',
        title: 'باحثة أرقام',
        dept: 'dep-hunt',
        responsibilities: ['تجيب أرقام عملاء من صفحات المشاريع والجروبات', 'تسجّل لينك المصدر لكل رقم', 'تجهّز قائمة الاتصال اليومية'],
        deliversTo: 'رامي سعد',
        availability: 'available',
        kind: 'demo',
        demo: true,
        color: '#d95f8a',
        skin: '#e2b78d',
        hair: '#2a1d16',
        x: 16.4, z: 14.2, seed: 7.1,
      },
      {
        id: 'm-ramy',
        name: 'رامي سعد',
        title: 'مراجع أرقام',
        dept: 'dep-hunt',
        responsibilities: ['يتأكد إن الرقم صح وإن لينك المصدر شغال', 'يمنع تكرار الأرقام', 'يحدّد مرحلة كل رقم'],
        deliversTo: 'التسويق والمبيعات',
        availability: 'busy',
        kind: 'demo',
        demo: true,
        color: '#d95f8a',
        skin: '#cf9d72',
        hair: '#221a13',
        x: 18.1, z: 14.5, seed: 7.9,
      },
    ],
    projects: [
      { id: 'p-lavista', name: 'لافيستا سيتي' },
      { id: 'p-porto', name: 'بورتو كروز' },
      { id: 'p-sia', name: 'سيّا لاجون' },
      { id: 'p-arkan', name: 'أركان (داخلي)' },
    ],
    tasks: [
      {
        id: 't-1',
        title: 'مونتاج فيديو لافيستا - الحلقة 3',
        project: 'p-lavista',
        owner: 'm-mariam',
        dept: 'dep-prod',
        due: shift(0),
        status: 'doing',
        output: 'فيديو 40 ثانية + كابشن جاهز للنشر',
        needsOwner: false,
        demo: true,
        createdAt: shift(-3),
        handoffs: [],
        notes: '',
      },
      {
        id: 't-2',
        title: 'عرض سعر لعميل بورتو كروز',
        project: 'p-porto',
        owner: 'm-ahmed',
        dept: 'dep-sales',
        due: shift(0),
        status: 'review',
        output: 'عرض سعر مكتوب بالأسعار والمواعيد',
        needsOwner: true,
        demo: true,
        createdAt: shift(-2),
        handoffs: [
          { at: shift(-1), from: 'm-sara', fromDept: 'dep-admin', to: 'm-ahmed', toDept: 'dep-sales', what: 'بيانات العميل والميزانية المبدئية' },
        ],
        notes: '',
      },
      {
        id: 't-3',
        title: 'تجهيز ملف تسليم وحدة A12',
        project: 'p-sia',
        owner: 'm-karim',
        dept: 'dep-ops',
        due: shift(1),
        status: 'doing',
        output: 'ملف PDF فيه المواصفات والعقد والمخطط',
        needsOwner: false,
        demo: true,
        createdAt: shift(-4),
        handoffs: [],
        notes: '',
      },
      {
        id: 't-4',
        title: 'الرد على استفسارات واتساب الأسبوع',
        project: 'p-arkan',
        owner: 'm-nour',
        dept: 'dep-support',
        due: shift(-1),
        status: 'new',
        output: 'كل الاستفسارات متجاوب عليها ومصنّفة',
        needsOwner: false,
        demo: true,
        createdAt: shift(-5),
        handoffs: [],
        notes: '',
      },
      {
        id: 't-5',
        title: 'تحديث صفحة أركان على السوشيال',
        project: 'p-arkan',
        owner: 'm-mariam',
        dept: 'dep-prod',
        due: shift(-2),
        status: 'done',
        output: 'بوست جديد + صورة غلاف محدثة',
        needsOwner: false,
        demo: true,
        createdAt: shift(-6),
        handoffs: [],
        notes: '',
      },
      {
        id: 't-6',
        title: 'مراجعة عقد وسيط مع مطور',
        project: 'p-arkan',
        owner: 'm-sara',
        dept: 'dep-admin',
        due: shift(0),
        status: 'review',
        output: 'ملاحظات مكتوبة على بنود العقد',
        needsOwner: true,
        demo: true,
        createdAt: shift(-3),
        handoffs: [
          { at: shift(-1), from: 'm-walid', fromDept: 'dep-admin', to: 'm-sara', toDept: 'dep-admin', what: 'نسخة العقد والملاحظات الأولية' },
        ],
        notes: '',
      },
      {
        id: 't-7',
        title: 'بحث جديد: أرقام من جروبات لافيستا',
        project: 'p-lavista',
        owner: 'm-huda',
        dept: 'dep-hunt',
        type: 'بحث جديد',
        due: shift(1),
        status: 'doing',
        output: '10 أرقام مسجلة، كل واحد بلينك المصدر',
        needsOwner: false,
        demo: true,
        createdAt: shift(-1),
        handoffs: [],
        notes: 'الفريق بيسجّل الرقم ولينك المصدر. مفيش رقم بيتحسب قبل ما المصدر يتكتب.',
      },
    ],
    leads: [
      {
        id: 'l-1',
        name: 'م. حسام الشريف',
        phone: '0100 000 0000',
        project: 'p-porto',
        stage: 'offer',
        lastContact: shift(-1),
        nextAction: 'يبعت له عرض السعر النهائي ويحدد مكالمة',
        nextAt: shift(0),
        demo: true,
      },
      {
        id: 'l-2',
        name: 'د. منى عبد الرحمن',
        phone: '0111 000 0000',
        project: 'p-sia',
        stage: 'visit',
        lastContact: shift(-3),
        nextAction: 'تأكيد ميعاد معاينة الوحدة السبت',
        nextAt: shift(2),
        demo: true,
      },
      {
        id: 'l-3',
        name: 'أ. طارق فهمي',
        phone: '0122 000 0000',
        project: 'p-lavista',
        stage: 'contacted',
        lastContact: shift(-6),
        nextAction: 'متابعة أولى على الواتساب',
        nextAt: shift(-2),
        demo: true,
      },
      {
        id: 'l-4',
        name: 'أ. سامح الديب',
        phone: '0106 555 0142',
        project: 'p-lavista',
        stage: 'new',
        source: 'https://www.facebook.com/groups/lavista.residents/posts/1029384756',
        addedAt: shift(-2),
        foundBy: 'm-huda',
        lastContact: shift(-2),
        nextAction: 'أول اتصال وتأكيد اهتمامه بالمرحلة الجديدة',
        nextAt: shift(0),
        demo: true,
      },
      {
        id: 'l-5',
        name: 'م. نهى الجندي',
        phone: '0128 447 3390',
        project: 'p-sia',
        stage: 'contacted',
        source: 'https://www.olx.com.eg/ad/sia-lagoon-resale-iid-1234567',
        addedAt: shift(-4),
        foundBy: 'm-huda',
        lastContact: shift(-1),
        nextAction: 'تبعت لها بروشور الوحدات المتاحة',
        nextAt: shift(1),
        demo: true,
      },
    ],
    log: [],
  };
};

window.OFFICE_LAYOUT = {
  zones: [
    { id: 'room-reception', x0: 0, x1: 7, z0: 0, z1: 5.5 },
    { id: 'dep-admin', x0: 7, x1: 14, z0: 0, z1: 5.5 },
    { id: 'room-meeting', x0: 14, x1: 24, z0: 0, z1: 5.5 },
    { id: 'dep-ops', x0: 0, x1: 6, z0: 5.5, z1: 16 },
    { id: 'dep-prod', x0: 6, x1: 13, z0: 5.5, z1: 16 },
    { id: 'dep-sales', x0: 13, x1: 19, z0: 5.5, z1: 16 },
    { id: 'dep-support', x0: 19, x1: 24, z0: 5.5, z1: 16 },
  ],
  desks: [
    { x: 3.5, z: 1.4, w: 3.2, d: 0.9, h: 0.62, color: '#22344f' },
    { x: 5.4, z: 4.6, w: 1.9, d: 0.8, h: 0.45, color: '#1b3049' },
    { x: 0.9, z: 4.4, w: 0.8, d: 0.8, h: 0.7, color: '#1c3a2e' },
    { x: 10.5, z: 1.5, w: 2.6, d: 0.9, h: 0.62, color: '#22344f' },
    { x: 19, z: 2.4, w: 4.4, d: 1.6, h: 0.55, color: '#1e2f47' },
    { x: 16.4, z: 2.4, w: 0.7, d: 0.7, h: 0.42, color: '#24384f' },
    { x: 21.6, z: 2.4, w: 0.7, d: 0.7, h: 0.42, color: '#24384f' },
    { x: 19, z: 4.1, w: 0.7, d: 0.7, h: 0.42, color: '#24384f' },
    { x: 3.2, z: 12.4, w: 2.8, d: 0.9, h: 0.62, color: '#22344f' },
    { x: 9.6, z: 12.6, w: 2.8, d: 0.9, h: 0.62, color: '#22344f' },
    { x: 15.6, z: 12.8, w: 2.8, d: 0.9, h: 0.62, color: '#22344f' },
    { x: 21.4, z: 12.9, w: 2.6, d: 0.9, h: 0.62, color: '#22344f' },
  ],
  boards: [
    { x: 17.5, z: 0.6, w: 4.6, h: 2.3, notes: 6 },
    { x: 10.5, z: 6.4, w: 2.6, h: 1.7, notes: 3 },
  ],
};

/* ===== engine.js ===== */
/* Arkan office - small 3D engine on canvas 2D.
   Projects world space (x right, y up, z toward viewer) with yaw + pitch,
   draws boxes and billboard characters with a painter's algorithm. */
(function () {
  'use strict';

  const TAU = Math.PI * 2;

  function createEngine(canvas) {
    const ctx = canvas.getContext('2d');
    const cam = { yaw: -0.40, pitch: 0.80, zoom: 1, targetZoom: 1 };
    let W = 1, H = 1, dpr = 1;
    let scene = { zones: [], members: [], desks: [], boardTasks: [] };
    let hover = null;   // {kind:'member'|'zone', id}
    let selected = null;
    let hits = [];      // clickable screen shapes from last frame
    let raf = null, t0 = performance.now();

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(320, r.width);
      H = Math.max(220, r.height);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    const CX = 12, CZ = 8;
    let fit = 1;

    function unit(p) {
      const wx = p[0] - CX, wz = p[2] - CZ;
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      const x1 = wx * cy - wz * sy;
      const z1 = wx * sy + wz * cy;
      const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const dist = 30 + z2;
      return { ux: x1 / Math.max(dist, 4), uy: y2 / Math.max(dist, 4), z: z2, dist };
    }

    function project(p) {
      const u = unit(p);
      const f = fit * cam.zoom;
      return { x: W / 2 + u.ux * f, y: H * 0.5 - u.uy * f, f, z: u.z };
    }

    function computeFit() {
      const corners = [
        [-1.5, 0, -1.5], [25.5, 0, -1.5], [25.5, 0, 17.5], [-1.5, 0, 17.5],
        [-1.5, 3, -1.5], [25.5, 3, -1.5], [25.5, 3, 17.5], [-1.5, 3, 17.5],
      ];
      let mx = 0.0001, my = 0.0001;
      corners.forEach((c) => {
        const u = unit(c);
        mx = Math.max(mx, Math.abs(u.ux));
        my = Math.max(my, Math.abs(u.uy));
      });
      fit = Math.min((W * 0.48) / mx, (H * 0.47) / my);
    }

    function poly(pts, fill, stroke, lw) {
      if (pts.length < 3) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
    }

    function shade(hex, amt) {
      const n = parseInt(hex.slice(1), 16);
      let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      r = Math.max(0, Math.min(255, Math.round(r + amt)));
      g = Math.max(0, Math.min(255, Math.round(g + amt)));
      b = Math.max(0, Math.min(255, Math.round(b + amt)));
      return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    // a box standing on the floor: center x,z, size w,d, height h, base y0
    function box(x, z, w, d, h, y0, color, opts) {
      const o = opts || {};
      const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y0 + h;
      const c = [
        project([x0, y1, z0]), project([x1, y1, z0]), project([x1, y1, z1]), project([x0, y1, z1]),
        project([x0, y0, z0]), project([x1, y0, z0]), project([x1, y0, z1]), project([x0, y0, z1]),
      ];
      const faces = [
        { pts: [c[0], c[1], c[5], c[4]], tone: -18 },  // back
        { pts: [c[1], c[2], c[6], c[5]], tone: -6 },   // right
        { pts: [c[3], c[2], c[6], c[7]], tone: -28 },  // front-ish
        { pts: [c[0], c[3], c[7], c[4]], tone: -34 },  // left
      ];
      faces.forEach((f) => {
        // backface cull: signed area sign tells facing in screen space
        const a = (f.pts[1].x - f.pts[0].x) * (f.pts[2].y - f.pts[0].y) - (f.pts[2].x - f.pts[0].x) * (f.pts[1].y - f.pts[0].y);
        if (a <= 0) return;
        poly(f.pts, shade(color, f.tone), o.edge || null, 1);
      });
      poly([c[0], c[1], c[2], c[3]], shade(color, 14), o.edge || null, 1); // top
      return c;
    }

    function zoneFloor(z) {
      const p = [project([z.x0, 0, z.z0]), project([z.x1, 0, z.z0]), project([z.x1, 0, z.z1]), project([z.x0, 0, z.z1])];
      poly(p, z.fill, z.stroke, 1.5);
      return p;
    }

    function drawCharacter(m, scale) {
      const p = project([m.x, 0, m.z]);
      const small = W < 560 ? 0.72 : 1;
      const s = Math.max(0.62, Math.min(2.2, p.f * 0.055)) * scale * small;
      const bob = Math.sin((performance.now() - t0) / 700 + m.seed) * 1.2 * s;
      const x = p.x, y = p.y + bob;

      // shadow
      ctx.save();
      ctx.globalAlpha = 0.32;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(x, p.y + 1.5 * s, 9 * s, 3.4 * s, 0, 0, TAU);
      ctx.fill();
      ctx.restore();

      const skin = m.skin || '#d9a878';
      const shirt = m.color || '#3a6ea5';
      const pants = '#20293a';

      // legs
      ctx.fillStyle = pants;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x - 5 * s, y - 13 * s, 4 * s, 13 * s, 1.5 * s) : ctx.rect(x - 5 * s, y - 13 * s, 4 * s, 13 * s);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x + 1 * s, y - 13 * s, 4 * s, 13 * s, 1.5 * s) : ctx.rect(x + 1 * s, y - 13 * s, 4 * s, 13 * s);
      ctx.fill();

      // torso
      ctx.fillStyle = shirt;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - 6.5 * s, y - 26 * s, 13 * s, 14 * s, 3 * s);
      else ctx.rect(x - 6.5 * s, y - 26 * s, 13 * s, 14 * s);
      ctx.fill();

      // arms
      ctx.fillStyle = shade(shirt, -14);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - 9 * s, y - 25 * s, 3 * s, 11 * s, 1.5 * s);
      else ctx.rect(x - 9 * s, y - 25 * s, 3 * s, 11 * s);
      ctx.fill();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x + 6 * s, y - 25 * s, 3 * s, 11 * s, 1.5 * s);
      else ctx.rect(x + 6 * s, y - 25 * s, 3 * s, 11 * s);
      ctx.fill();

      // head
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(x, y - 31 * s, 4.6 * s, 0, TAU);
      ctx.fill();

      // hair
      ctx.fillStyle = m.hair || '#241c17';
      ctx.beginPath();
      ctx.arc(x, y - 32.4 * s, 4.6 * s, Math.PI * 1.05, Math.PI * 1.95);
      ctx.fill();

      return { x, y: y - 31 * s, s, top: y - 40 * s, bottom: p.y + 3 * s };
    }

    function availabilityDot(m, cx, cy, s) {
      const col = m.availability === 'busy' ? '#e0a33a' : m.availability === 'away' ? '#7d8ea6' : '#2fbf7a';
      ctx.beginPath();
      ctx.arc(cx + 7 * s, cy - 2 * s, 2.6 * s, 0, TAU);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = '#0b1524';
      ctx.lineWidth = 1.2 * s;
      ctx.stroke();
    }

    function label(text, x, y, opts) {
      const o = opts || {};
      ctx.save();
      const size = Math.max(9, Math.min(15, o.size || 11.5));
      ctx.font = `${o.weight || 600} ${size}px Tajawal, Segoe UI, Tahoma, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const w = ctx.measureText(text).width + 12;
      const h = size + 8;
      ctx.fillStyle = o.bg || 'rgba(9,16,28,0.78)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
      else ctx.rect(x - w / 2, y - h / 2, w, h);
      ctx.fill();
      if (o.border) { ctx.strokeStyle = o.border; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.fillStyle = o.color || '#dfe9f7';
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    }

    function draw() {
      if (!W || !H) return;
      hits = [];
      computeFit();

      // backdrop
      const g = ctx.createRadialGradient(W * 0.5, H * 0.1, 20, W * 0.5, H * 0.6, Math.max(W, H) * 0.95);
      g.addColorStop(0, '#132339');
      g.addColorStop(1, '#070c16');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // ambient floor glow
      const gg = ctx.createRadialGradient(W / 2, H * 0.62, 10, W / 2, H * 0.62, Math.min(W, H) * 0.7);
      gg.addColorStop(0, 'rgba(201,162,39,0.07)');
      gg.addColorStop(1, 'rgba(201,162,39,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, W, H);

      // base plate
      const plate = [project([-1.5, 0, -1.5]), project([25.5, 0, -1.5]), project([25.5, 0, 17.5]), project([-1.5, 0, 17.5])];
      poly(plate, '#0c1727', 'rgba(201,162,39,0.22)', 1.5);

      // zone floors
      scene.zones.forEach((z) => {
        const p = zoneFloor(z);
        hits.push({ kind: 'zone', id: z.id, poly: p });
        if (selected && selected.kind === 'zone' && selected.id === z.id) poly(p, 'rgba(201,162,39,0.10)', '#c9a227', 2);
        else if (hover && hover.kind === 'zone' && hover.id === z.id) poly(p, 'rgba(255,255,255,0.04)', 'rgba(201,162,39,0.6)', 1.5);
      });

      // gather drawables (boxes + characters) and sort far to near
      const items = [];
      scene.desks.forEach((d) => {
        items.push({ z: d.z + d.d / 2, draw: () => box(d.x, d.z, d.w, d.d, d.h, 0, d.color || '#1b2b42', { edge: 'rgba(0,0,0,0.18)' }) });
      });
      scene.boardTasks.forEach((b) => {
        items.push({ z: b.z + 0.2, draw: () => drawTaskBoard(b) });
      });
      scene.members.forEach((m) => {
        items.push({ z: m.z + 0.01, draw: () => {
          const s = drawCharacter(m, 1);
          const isHot = (hover && hover.kind === 'member' && hover.id === m.id) || (selected && selected.kind === 'member' && selected.id === m.id);
          if (isHot) {
            ctx.beginPath();
            ctx.strokeStyle = '#c9a227';
            ctx.lineWidth = 2;
            ctx.ellipse(s.x, s.bottom - 1, 12 * s.s, 4.5 * s.s, 0, 0, TAU);
            ctx.stroke();
          }
          availabilityDot(m, s.x, s.y, s.s);
          if (isHot || (W > 520 && cam.zoom > 0.85)) label(m.name, s.x, s.top - 9, { size: 11.5, bg: isHot ? 'rgba(201,162,39,0.92)' : 'rgba(9,16,28,0.8)', color: isHot ? '#1a1405' : '#dfe9f7' });
          hits.push({ kind: 'member', id: m.id, rect: { x: s.x - 12 * s.s, y: s.top - 6, w: 24 * s.s, h: s.bottom - s.top + 10 } });
        } });
      });

      items.sort((a, b) => b.z - a.z);
      items.forEach((it) => it.draw());

      // zone labels on top
      scene.zones.forEach((z) => {
        const p = project([(z.x0 + z.x1) / 2, 0, (z.z0 + z.z1) / 2]);
        label(z.name, p.x, p.y - 4, { size: W < 560 ? 10 : 12.5, weight: 700, bg: 'rgba(9,16,28,0.62)', border: 'rgba(255,255,255,0.06)' });
      });

      // hint of depth: vignette
      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.8);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.42)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    function drawTaskBoard(b) {
      const x = b.x, z = b.z, w = b.w, h = b.h || 2.1;
      box(x, z, w, 0.18, h, 0, '#182a42', { edge: 'rgba(201,162,39,0.25)' });
      // sticky notes on the board face
      const cols = ['#c9a227', '#4b8bd6', '#2fbf7a', '#8b6fd6', '#e0a33a'];
      for (let i = 0; i < Math.min(b.notes || 0, 6); i++) {
        const px = x - w / 2 + 0.35 + (i % 3) * 0.55;
        const py = 1.45 - Math.floor(i / 3) * 0.42;
        const p0 = project([px, py, z - 0.1]);
        const p1 = project([px + 0.42, py, z - 0.1]);
        const p2 = project([px + 0.42, py - 0.3, z - 0.1]);
        const p3 = project([px, py - 0.3, z - 0.1]);
        poly([p0, p1, p2, p3], cols[i % cols.length], null, 0);
      }
    }

    function pick(px, py) {
      // members first (drawn last / on top), then zones
      for (let i = hits.length - 1; i >= 0; i--) {
        const h = hits[i];
        if (h.kind !== 'member' || !h.rect) continue;
        const r = h.rect;
        if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return { kind: 'member', id: h.id };
      }
      for (let i = hits.length - 1; i >= 0; i--) {
        const h = hits[i];
        if (h.kind !== 'zone' || !h.poly) continue;
        if (pointInPoly(px, py, h.poly)) return { kind: 'zone', id: h.id };
      }
      return null;
    }

    function pointInPoly(x, y, pts) {
      let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const xi = pts[i].x, yi = pts[i].y, xj = pts[j].x, yj = pts[j].y;
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }

    // ---------- interaction ----------
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, yaw: cam.yaw, pitch: cam.pitch, moved: 0 };
      canvas.classList.add('dragging');
    });
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
        cam.yaw = drag.yaw - dx * 0.006;
        cam.pitch = Math.max(0.18, Math.min(1.15, drag.pitch + dy * 0.004));
        draw();
        return;
      }
      const h = pick(px, py);
      const same = (hover && h && hover.kind === h.kind && hover.id === h.id) || (!hover && !h);
      if (!same) {
        hover = h;
        canvas.classList.toggle('hot', !!h);
        draw();
      }
    });
    canvas.addEventListener('pointerup', (e) => {
      const wasDrag = drag && drag.moved > 6;
      drag = null;
      canvas.classList.remove('dragging');
      if (wasDrag) return;
      const r = canvas.getBoundingClientRect();
      const h = pick(e.clientX - r.left, e.clientY - r.top);
      if (h) {
        selected = h;
        draw();
        canvas.dispatchEvent(new CustomEvent('office:select', { detail: h }));
      }
    });
    canvas.addEventListener('pointerleave', () => {
      if (hover) { hover = null; canvas.classList.remove('hot'); draw(); }
    });
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      cam.targetZoom = Math.max(0.55, Math.min(2.4, cam.targetZoom * (e.deltaY > 0 ? 0.92 : 1.08)));
    }, { passive: false });

    // smooth zoom + gentle idle animation
    function loop() {
      if (Math.abs(cam.targetZoom - cam.zoom) > 0.001) {
        cam.zoom += (cam.targetZoom - cam.zoom) * 0.16;
        draw();
      }
      raf = requestAnimationFrame(loop);
    }

    return {
      setScene(s) { scene = s; draw(); },
      resize,
      draw,
      start() {
        resize();
        if (window.ResizeObserver) {
          const ro = new ResizeObserver(() => resize());
          ro.observe(canvas.parentElement || canvas);
        }
        loop();
      },
      stop() { if (raf) cancelAnimationFrame(raf); raf = null; },
      rotate(delta) { cam.yaw += delta; draw(); },
      zoom(f) { cam.targetZoom = Math.max(0.55, Math.min(2.4, cam.targetZoom * f)); },
      resetCam() { cam.yaw = -0.62; cam.pitch = 0.72; cam.targetZoom = 1; cam.zoom = 1; draw(); },
      select(sel) { selected = sel; draw(); },
      camera: cam,
    };
  }

  window.createOfficeEngine = createEngine;
})();

/* ===== app.js ===== */
/* Arkan virtual office - core app: state, saving, navigation, office view. */
(function () {
  'use strict';

  const STATUS = {
    new: { label: 'جديدة', color: '#4b8bd6' },
    doing: { label: 'قيد التنفيذ', color: '#e0a33a' },
    review: { label: 'بانتظار المراجعة', color: '#8b6fd6' },
    done: { label: 'مكتملة', color: '#2fbf7a' },
  };
  const STAGES = {
    new: 'عميل جديد',
    contacted: 'تم التواصل',
    visit: 'معاينة',
    offer: 'عرض سعر',
    closed: 'تم البيع',
    lost: 'مؤجل',
  };
  const KIND = { real: 'موظف حقيقي', demo: 'شخصية تجريبية', ai: 'مساعد ذكي (غير متصل)' };
  const AVAIL = { available: 'متاح', busy: 'مشغول', away: 'غير موجود' };
  const ALLOWED_VIEWS = {
    owner: ['office', 'map', 'tasks', 'today', 'leads', 'numbers', 'settings'],
    team: ['office', 'map', 'tasks', 'today'],
    client: ['client'],
  };

  const O = {
    state: null,
    version: 0,
    dirty: false,
    saving: false,
    saveTimer: null,
    retry: 0,
    isOwner: false,
    authed: false,
    role: 'owner',
    me: null,
    view: 'office',
    engine: null,
    selected: null,
  };
  window.OFFICE = O;

  // ---------- tiny dom helpers ----------
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
        else el.setAttribute(k, v);
      }
    }
    kids.flat().forEach((c) => {
      if (c == null || c === false) return;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }
  O.h = h;
  O.$ = $;

  // ---------- dates ----------
  const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const todayISO = () => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const dayDiff = (iso) => {
    if (!iso) return null;
    const a = new Date(iso + 'T00:00:00');
    const b = new Date(todayISO() + 'T00:00:00');
    return Math.round((a - b) / 86400000);
  };
  function fmtDate(iso) {
    if (!iso) return 'بدون موعد';
    const d = dayDiff(iso);
    if (d === 0) return 'اليوم';
    if (d === 1) return 'بكرة';
    if (d === -1) return 'أمس';
    if (d != null && d < -1 && d > -7) return `متأخر ${-d} يوم`;
    const dt = new Date(iso + 'T00:00:00');
    return `${dt.getDate()} ${AR_MONTHS[dt.getMonth()]}`;
  }
  O.fmtDate = fmtDate;
  O.todayISO = todayISO;
  O.dayDiff = dayDiff;
  O.STATUS = STATUS;
  O.STAGES = STAGES;
  O.KIND = KIND;
  O.AVAIL = AVAIL;

  // ---------- lookups ----------
  O.deptById = (id) => (O.state.departments || []).find((d) => d.id === id) || null;
  O.memberById = (id) => (O.state.members || []).find((m) => m.id === id) || null;
  O.projectById = (id) => (O.state.projects || []).find((p) => p.id === id) || null;
  O.taskById = (id) => (O.state.tasks || []).find((t) => t.id === id) || null;
  O.uid = (p) => p + '-' + Math.random().toString(36).slice(2, 8);

  // ---------- save / load ----------
  function setPill(state, text) {
    const p = $('#savePill');
    if (!p) return;
    p.dataset.state = state;
    p.textContent = text;
  }
  O.setPill = setPill;

  async function load() {
    try {
      const r = await fetch('./api/state', { cache: 'no-store' });
      if (r.status === 401) { needLogin(); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const body = await r.json();
      if (body && body.role) O.role = body.role;
      O.isOwner = O.role === 'owner';
      O.me = (body && body.data && body.data.me) || null;
      if (body && body.data) {
        O.state = body.data;
        O.version = body.version || 0;
        setPill(O.role === 'owner' ? 'saved' : 'idle', O.role === 'owner' ? 'محفوظ على السيرفر' : 'عرض للقراءة');
      } else if (O.role === 'owner') {
        O.state = window.OFFICE_SEED();
        O.version = 0;
        setPill('idle', 'بيانات أولية');
        await pushNow();
      } else {
        O.state = window.OFFICE_SEED();
        O.version = 0;
      }
    } catch (e) {
      // server unreachable: show the demo seed in memory only, never a cached copy of real data
      O.state = window.OFFICE_SEED();
      O.version = 0;
      setPill('error', 'السيرفر مش متاح دلوقتي — دي نسخة تجريبية مؤقتة');
    }
    if (!O.state.departments) O.state = window.OFFICE_SEED();
    normalize();
    renderAll();
  }

  function normalize() {
    const s = O.state;
    s.company = s.company || { name: 'أركان ريل إستيت', tagline: '', goals: [], showLeads: true };
    s.settings = s.settings || {};
    s.departments = s.departments || [];
    s.members = s.members || [];
    s.tasks = s.tasks || [];
    s.leads = s.leads || [];
    s.projects = s.projects || [];
    s.log = s.log || [];
    s.huntTypes = s.huntTypes || ['بحث جديد', 'تحقق من رقم', 'قائمة اتصال', 'متابعة رقم'];
    if (s.company.showLeads == null) s.company.showLeads = true;
    if (!s.settings.theme) s.settings.theme = 'navy';
    if (!s.settings.layout) s.settings.layout = 'wide';
    if (s.settings.accent == null) s.settings.accent = '';
    // one-time: bring the numbers-hunt department into states saved before it existed
    s.migrations = s.migrations || {};
    if (!s.migrations.hunt) {
      if (!s.departments.some((d) => d.id === 'dep-hunt')) {
        s.departments.push({ id: 'dep-hunt', name: 'البحث عن الأرقام', color: '#d95f8a', kind: 'dept' });
      }
      if (!s.members.some((m) => m.dept === 'dep-hunt')) {
        s.members.push({
          id: 'm-huda', name: 'هدى شاكر', title: 'باحثة أرقام', dept: 'dep-hunt',
          responsibilities: ['تجيب أرقام عملاء من صفحات المشاريع والجروبات', 'تسجّل لينك المصدر لكل رقم', 'تجهّز قائمة الاتصال اليومية'],
          deliversTo: 'رامي سعد', availability: 'available', kind: 'demo', demo: true,
          color: '#d95f8a', skin: '#e2b78d', hair: '#2a1d16', x: 16.4, z: 14.2, seed: 7.1,
        });
        s.members.push({
          id: 'm-ramy', name: 'رامي سعد', title: 'مراجع أرقام', dept: 'dep-hunt',
          responsibilities: ['يتأكد إن الرقم صح وإن لينك المصدر شغال', 'يمنع تكرار الأرقام', 'يحدّد مرحلة كل رقم'],
          deliversTo: 'التسويق والمبيعات', availability: 'busy', kind: 'demo', demo: true,
          color: '#d95f8a', skin: '#cf9d72', hair: '#221a13', x: 18.1, z: 14.5, seed: 7.9,
        });
      }
      s.migrations.hunt = true;
    }
    // make sure every member sits somewhere inside their department
    s.members.forEach((m, i) => {
      if (typeof m.x !== 'number' || typeof m.z !== 'number') {
        const zone = zoneFor(m.dept) || window.OFFICE_LAYOUT.zones[0];
        m.x = (zone.x0 + zone.x1) / 2 + (i % 3 - 1) * 1.2;
        m.z = (zone.z0 + zone.z1) / 2 + 0.8;
      }
      if (!m.color) m.color = (O.deptById(m.dept) || {}).color || '#4b8bd6';
    });
    applyLook();
  }

  function zoneFor(deptId) {
    return window.OFFICE_LAYOUT.zones.find((z) => z.id === deptId) || null;
  }

  // ---------- look: theme + office layout (both owner-editable) ----------
  const THEMES = {
    navy: {
      label: 'كحلي وذهبي',
      dot: '#c9a227',
      vars: { '--bg': '#070c16', '--bg-2': '#0a1220', '--panel': '#0d1727', '--panel-2': '#101d31', '--line': '#1d2c44', '--line-soft': '#16233a', '--text': '#e9f0fa', '--muted': '#8ea3bf', '--navy': '#10233d', '--bg-glow': '#12203a', '--bar': 'rgba(8,14,24,0.85)' },
    },
    midnight: {
      label: 'أزرق ليلي',
      dot: '#4b8bd6',
      vars: { '--bg': '#050a14', '--bg-2': '#081120', '--panel': '#0a1524', '--panel-2': '#0d1b2e', '--line': '#1b2f49', '--line-soft': '#132338', '--text': '#e6eefb', '--muted': '#8299b8', '--navy': '#0d1e33', '--bg-glow': '#0f2440', '--bar': 'rgba(6,11,20,0.86)' },
    },
    forest: {
      label: 'أخضر داكن',
      dot: '#2fbf7a',
      vars: { '--bg': '#050f0c', '--bg-2': '#071712', '--panel': '#0a1d17', '--panel-2': '#0d241c', '--line': '#1b3a2f', '--line-soft': '#132b22', '--text': '#e7f4ee', '--muted': '#88a89a', '--navy': '#0d2a20', '--bg-glow': '#0d2b21', '--bar': 'rgba(6,15,12,0.86)' },
    },
    plum: {
      label: 'بنفسجي',
      dot: '#8b6fd6',
      vars: { '--bg': '#0a0713', '--bg-2': '#100c1d', '--panel': '#151024', '--panel-2': '#1a142c', '--line': '#2c2344', '--line-soft': '#211a34', '--text': '#eee9fa', '--muted': '#a094bd', '--navy': '#1b1430', '--bg-glow': '#1d1636', '--bar': 'rgba(10,7,19,0.86)' },
    },
    light: {
      label: 'نهاري',
      dot: '#a8842a',
      vars: { '--bg': '#eef2f8', '--bg-2': '#e7edf6', '--panel': '#ffffff', '--panel-2': '#f4f7fc', '--line': '#d2dbe8', '--line-soft': '#e3e9f2', '--text': '#0f1c2e', '--muted': '#5c6d86', '--navy': '#dbe4f0', '--bg-glow': '#dfe8f5', '--bar': 'rgba(255,255,255,0.9)' },
    },
  };
  O.THEMES = THEMES;

  const LAYOUTS = {
    wide: { label: 'واسع (٣ أقسام في الصف)', cols: 3, cellW: 8, cellD: 5.4, roomH: 5.5 },
    compact: { label: 'مضغوط (٢ في الصف)', cols: 2, cellW: 7, cellD: 4.6, roomH: 5 },
    open: { label: 'مفتوح (صف طويل)', cols: 4, cellW: 7, cellD: 6.2, roomH: 5 },
  };
  O.LAYOUTS = LAYOUTS;

  // the office is drawn from the department list, so adding or removing a
  // department always gives a layout that fits
  function buildLayout(preset) {
    const cfg = LAYOUTS[preset] || LAYOUTS.wide;
    const all = (O.state && O.state.departments) || [];
    const rooms = all.filter((d) => d.kind === 'room');
    const depts = all.filter((d) => d.kind !== 'room');
    const width = Math.max(cfg.cols, 2) * cfg.cellW;
    const zones = [];
    const topRooms = rooms.slice(0, 2);
    topRooms.forEach((r, i) => {
      const w = width / topRooms.length;
      zones.push({ id: r.id, x0: i * w, x1: (i + 1) * w, z0: 0, z1: cfg.roomH });
    });
    const lower = depts.concat(rooms.slice(2));
    lower.forEach((d, i) => {
      const row = Math.floor(i / cfg.cols), col = i % cfg.cols;
      zones.push({
        id: d.id,
        x0: col * cfg.cellW,
        x1: (col + 1) * cfg.cellW,
        z0: cfg.roomH + row * cfg.cellD,
        z1: cfg.roomH + (row + 1) * cfg.cellD,
      });
    });
    const desks = lower.map((d) => {
      const z = zones.find((x) => x.id === d.id);
      return { x: (z.x0 + z.x1) / 2, z: z.z0 + (z.z1 - z.z0) * 0.52, w: 2.8, d: 0.9, h: 0.62, color: '#22344f' };
    });
    const boards = [{ x: width / 2, z: 0.6, w: 4.6, h: 2.3, notes: 6 }];
    return { zones, desks, boards };
  }
  O.buildLayout = buildLayout;

  function relocateMembers() {
    const L = window.OFFICE_LAYOUT;
    const byDept = {};
    (O.state.members || []).forEach((m) => { (byDept[m.dept] = byDept[m.dept] || []).push(m); });
    Object.keys(byDept).forEach((dept) => {
      const z = L.zones.find((x) => x.id === dept);
      if (!z) return;
      const list = byDept[dept];
      const w = z.x1 - z.x0, d = z.z1 - z.z0;
      list.forEach((m, i) => {
        const n = list.length;
        m.x = z.x0 + w * ((i + 1) / (n + 1));
        m.z = z.z0 + d * (n > 3 && i >= Math.ceil(n / 2) ? 0.82 : 0.64);
        if (typeof m.seed !== 'number') m.seed = i + 1;
      });
    });
  }

  function applyLook() {
    if (!O.state) return;
    const st = O.state;
    st.settings = st.settings || {};
    const t = THEMES[st.settings.theme] || THEMES.navy;
    const root = document.documentElement;
    Object.keys(t.vars).forEach((k) => root.style.setProperty(k, t.vars[k]));
    const accent = (st.settings.accent || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(accent)) {
      root.style.setProperty('--gold', accent);
      root.style.setProperty('--gold-soft', hexA(accent, 0.14));
    } else {
      root.style.setProperty('--gold', '#c9a227');
      root.style.setProperty('--gold-soft', 'rgba(201,162,39,0.14)');
    }
    const preset = LAYOUTS[st.settings.layout] ? st.settings.layout : 'wide';
    const sig = preset + '|' + (st.departments || []).map((d) => d.id + ':' + d.kind).join(',');
    // the layout is derived from the department list every time, so it can never
    // drift from the saved data; only rebuild when the shape actually changed
    if (sig !== layoutBuilt) {
      window.OFFICE_LAYOUT = buildLayout(preset);
      relocateMembers();
      layoutBuilt = sig;
      if (O.engine) O.engine.setScene(buildScene());
    }
  }
  O.applyLook = applyLook;

  let layoutBuilt = '';

  O.setTheme = function (key) {
    if (!O.isOwner) { toast('ده للمالك بس'); return; }
    if (!THEMES[key]) return;
    O.mutate((st) => { st.settings.theme = key; }, { log: { type: 'look.theme', value: key } });
    applyLook();
    if (O.engine) O.engine.setScene(buildScene());
  };
  O.setLayout = function (key) {
    if (!O.isOwner) { toast('ده للمالك بس'); return; }
    if (!LAYOUTS[key]) return;
    O.mutate((st) => { st.settings.layout = key; }, { log: { type: 'look.layout', value: key } });
    applyLook();
    renderLegend();
    if (O.engine) O.engine.setScene(buildScene());
  };
  O.setAccent = function (hex) {
    if (!O.isOwner) { toast('ده للمالك بس'); return; }
    O.mutate((st) => { st.settings.accent = hex || ''; }, { log: { type: 'look.accent', value: hex || '' } });
    applyLook();
  };

  function scheduleSave() {
    O.dirty = true;
    setPill('saving', 'بيتحفظ…');
    clearTimeout(O.saveTimer);
    O.saveTimer = setTimeout(pushNow, 700);
  }
  O.scheduleSave = scheduleSave;

  async function pushNow() {
    if (O.saving) return;
    O.saving = true;
    clearTimeout(O.saveTimer);
    try {
      const r = await fetch('./api/state', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ data: O.state, version: O.version }),
      });
      if (r.status === 401) { O.saving = false; needLogin(); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const body = await r.json();
      O.version = body.version;
      O.dirty = false;
      O.retry = 0;
      setPill('saved', 'تم الحفظ');
      setTimeout(() => { if (!O.dirty && !O.saving) setPill('idle', 'محفوظ'); }, 1800);
    } catch (e) {
      O.retry = Math.min(O.retry + 1, 5);
      setPill('error', 'مش قادر أحفظ، بحاول تاني…');
      O.saveTimer = setTimeout(pushNow, 1500 * O.retry);
    } finally {
      O.saving = false;
    }
  }
  O.pushNow = pushNow;

  // pull changes made from another device
  async function poll() {
    if (O.dirty || O.saving) return;
    try {
      const r = await fetch('./api/state', { cache: 'no-store' });
      if (r.status === 401) { needLogin(); return; }
      if (!r.ok) return;
      const body = await r.json();
      if (body.data && body.version && body.version !== O.version) {
        O.state = body.data;
        O.version = body.version;
        normalize();
        renderAll();
        toast('اتحدثت البيانات من جهاز تاني');
      }
    } catch (e) { /* keep quiet */ }
  }

  // mutate helper: every change goes through here
  O.mutate = function (fn, opts) {
    if (!O.isOwner) { toast('التعديل للمالك بس'); return; }
    fn(O.state);
    O.state.log = O.state.log || [];
    O.state.log.unshift({ at: new Date().toISOString(), by: O.isOwner ? 'owner' : 'team', ...(opts && opts.log ? opts.log : {}) });
    O.state.log = O.state.log.slice(0, 200);
    scheduleSave();
    renderAll();
  };

  // ---------- toast + modal ----------
  function toast(msg) {
    const root = $('#toastRoot');
    const t = h('div', { class: 'toast', text: msg });
    root.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
  O.toast = toast;

  O.openModal = function (content, opts) {
    const root = $('#modalRoot');
    const card = $('#modalCard');
    card.innerHTML = '';
    if (typeof content === 'string') card.appendChild(h('div', { html: content }));
    else card.appendChild(content);
    root.hidden = false;
    if (opts && opts.onClose) O._modalClose = opts.onClose;
    else O._modalClose = null;
    return card;
  };
  O.closeModal = function () {
    $('#modalRoot').hidden = true;
    $('#modalCard').innerHTML = '';
    if (O._modalClose) { const f = O._modalClose; O._modalClose = null; f(); }
  };

  // ---------- navigation ----------
  function go(view) {
    const allowed = ALLOWED_VIEWS[O.role || 'owner'] || ALLOWED_VIEWS.owner;
    if (allowed.indexOf(view) < 0) view = allowed[0];
    O.view = view;
    $$('.view').forEach((v) => v.classList.toggle('is-active', v.id === 'view-' + view));
    $$('.tab, .mtab').forEach((b) => b.classList.toggle('is-active', b.dataset.view === view));
    const leadsTab = $('#leadsTab');
    if (leadsTab) leadsTab.hidden = !(O.state.company.showLeads);
    if (view === 'office') { resizeCanvas(); }
    if (view === 'map') renderMap();
    if (view === 'numbers') renderNumbers();
    if (view === 'tasks') renderBoard();
    if (view === 'today') renderToday();
    if (view === 'leads') renderLeads();
    if (view === 'settings') renderSettings();
    if (view === 'client') renderClient();
  }
  O.go = go;

  // ---------- office ----------
  function resizeCanvas() {
    if (O.engine) O.engine.resize();
  }

  function buildScene() {
    const layout = window.OFFICE_LAYOUT;
    const zones = layout.zones.map((z) => {
      const d = O.deptById(z.id) || { name: z.id, color: '#5f7691' };
      return {
        ...z,
        id: z.id,
        name: d.name,
        color: d.color,
        fill: hexA(d.color, 0.1),
        stroke: hexA(d.color, 0.4),
      };
    });
    return {
      zones,
      members: O.state.members.map((m) => ({
        id: m.id, name: m.name, x: m.x, z: m.z,
        color: m.color, skin: m.skin, hair: m.hair,
        availability: m.availability, seed: m.seed || 1,
      })),
      desks: layout.desks,
      boardTasks: layout.boards,
    };
  }

  function hexA(hex, a) {
    const n = parseInt((hex || '#4b8bd6').slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  O.hexA = hexA;

  function renderLegend() {
    const el = $('#legend');
    el.innerHTML = '';
    O.state.departments.filter((d) => d.kind !== 'room').forEach((d) => {
      el.appendChild(h('span', { class: 'legend-chip' }, h('i', { style: `background:${d.color}` }), d.name));
    });
  }

  function renderOffice() {
    if (!O.engine) {
      O.engine = window.createOfficeEngine($('#officeCanvas'));
      O.engine.start();
      // phones get a closer default view so the office fills the small canvas
      if (window.innerWidth < 768) O.engine.zoom(1.55);
      $('#officeCanvas').addEventListener('office:select', (e) => {
        O.selected = e.detail;
        renderDrawer();
      });
      $('#rotLeft').onclick = () => O.engine.rotate(0.22);
      $('#rotRight').onclick = () => O.engine.rotate(-0.22);
      $('#zoomIn').onclick = () => O.engine.zoom(1.12);
      $('#zoomOut').onclick = () => O.engine.zoom(0.9);
      $('#resetCam').onclick = () => O.engine.resetCam();
      window.addEventListener('resize', resizeCanvas);
    }
    O.engine.setScene(buildScene());
    renderLegend();
    renderDrawer();
  }

  function renderDrawer() {
    const body = $('#drawerBody');
    const empty = $('#drawerEmpty');
    const drawer = $('#drawer');
    if (!O.selected) {
      body.hidden = true;
      empty.hidden = false;
      if (drawer) drawer.classList.add('is-empty');
      return;
    }
    if (drawer) drawer.classList.remove('is-empty');
    empty.hidden = true;
    body.hidden = false;
    body.innerHTML = '';
    if (O.selected.kind === 'member') body.appendChild(memberCard(O.selected.id));
    else body.appendChild(zoneCard(O.selected.id));
  }
  O.renderDrawer = renderDrawer;
  O.memberCard = memberCard;

  function memberCard(id) {
    const m = O.memberById(id);
    if (!m) return h('div', { class: 'muted', text: 'العضو مش موجود' });
    const dept = O.deptById(m.dept);
    const tasks = O.state.tasks.filter((t) => t.owner === m.id && t.status !== 'done');
    const done = O.state.tasks.filter((t) => t.owner === m.id && t.status === 'done').length;
    const last = O.state.log.find((l) => l.member === m.id);

    const availSel = h('select', { class: 'select', style: 'width:auto', disabled: !O.isOwner, onchange: (e) => {
      O.mutate((s) => { const mm = s.members.find((x) => x.id === m.id); mm.availability = e.target.value; mm.lastUpdate = new Date().toISOString(); },
        { log: { type: 'availability', member: m.id, value: e.target.value } });
      toast('اتحدثت حالة ' + m.name);
    } }, ...Object.entries(AVAIL).map(([k, v]) => h('option', { value: k, selected: m.availability === k }, v)));

    return h('div', {},
      h('div', { class: 'card-head' },
        h('div', { class: 'avatar-chip', style: `background:${m.color}` }, m.name.slice(0, 1)),
        h('div', { style: 'flex:1' },
          h('h3', {}, m.name, m.demo ? h('span', { class: 'demo-chip', style: 'margin-inline-start:6px', text: 'ديمو' }) : null),
          h('p', { text: (m.title || '') + (dept ? ' · ' + dept.name : '') })
        )
      ),
      h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;align-items:center' },
        h('span', { class: 'pill ' + (m.kind || 'demo'), text: KIND[m.kind || 'demo'] }),
        h('span', { class: 'pill', text: done + ' مهمة مكتملة' }),
        availSel
      ),
      m.kind === 'ai'
        ? h('p', { class: 'hint', text: 'المساعد الذكي مش متصل بأي خدمة خارجية، ومش بينفّذ أو يبعت حاجة بنفسه. أي شغل بيتسجل هنا لازم حد يدخله.' })
        : null,
      m.kind === 'demo'
        ? h('p', { class: 'hint', text: 'الشخصية دي تجريبية للعرض. بياناتها بتتمسح من الإعدادات في أي وقت.' })
        : null,
      h('button', {
        class: 'btn gold talk-cta',
        style: 'width:100%;justify-content:center;margin:12px 0 6px',
        onclick: () => (O.talk ? O.talk.open(m.id) : toast('الميك لسه بيتحمّل، جرب تاني بعد ثانية')),
      }, '🎙 كلّمني بالصوت'),
      h('div', { class: 'meta-block' },
        h('h4', { text: 'المسؤوليات' }),
        h('ul', {}, (m.responsibilities || []).map((r) => h('li', { text: r })))
      ),
      h('div', { class: 'meta-block' },
        h('h4', { text: 'المهام الحالية (' + tasks.length + ')' }),
        tasks.length ? h('div', {}, tasks.map((t) => h('div', { class: 'mini-task' },
          h('b', { text: t.title }),
          h('span', { text: (STATUS[t.status] || {}).label + ' · ' + fmtDate(t.due) })
        ))) : h('p', { class: 'muted', style: 'font-size:13px;margin:0', text: 'مفيش مهام مفتوحة' })
      ),
      h('div', { class: 'meta-block' },
        h('h4', { text: 'آخر تحديث' }),
        h('p', { class: 'muted', style: 'font-size:12.5px;margin:0', text: last ? new Date(last.at).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : (m.lastUpdate ? new Date(m.lastUpdate).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : 'لسه مفيش') })
      ),
      h('div', { style: 'display:flex;gap:8px;margin-top:16px;flex-wrap:wrap' },
        O.isOwner ? h('button', { class: 'btn ghost sm', onclick: () => O.views.taskModal(null, { owner: m.id, dept: m.dept }) }, 'إسناد مهمة') : null,
        O.isOwner ? h('button', { class: 'btn ghost sm', onclick: () => O.views.memberModal(m.id) }, 'تعديل') : null
      )
    );
  }

  function zoneCard(id) {
    const dept = O.deptById(id) || { name: id, color: '#5f7691' };
    const members = O.state.members.filter((m) => m.dept === id);
    const tasks = O.state.tasks.filter((t) => t.dept === id && t.status !== 'done');
    return h('div', {},
      h('div', { class: 'card-head' },
        h('div', { class: 'avatar-chip', style: `background:${dept.color};color:#0b1524` }, '⌂'),
        h('div', { style: 'flex:1' },
          h('h3', { text: dept.name }),
          h('p', { text: members.length + ' شخص · ' + tasks.length + ' مهمة مفتوحة' })
        )
      ),
      h('div', { class: 'meta-block' },
        h('h4', { text: 'الفريق' }),
        members.length ? h('div', {}, members.map((m) => h('div', { class: 'list-row', style: 'cursor:pointer', onclick: () => {
          O.selected = { kind: 'member', id: m.id };
          if (O.engine) O.engine.select(O.selected);
          renderDrawer();
        } },
          h('i', { class: 'swatch', style: `background:${m.color}` }),
          h('div', { class: 'grow' }, h('div', { text: m.name }), h('small', { text: m.title || '' })),
          h('span', { class: 'pill', text: AVAIL[m.availability] || 'متاح' })
        ))) : h('p', { class: 'muted', style: 'font-size:13px', text: 'مفيش حد في القسم ده' })
      ),
      h('div', { class: 'meta-block' },
        h('h4', { text: 'مهام القسم' }),
        tasks.length ? h('div', {}, tasks.map((t) => h('div', { class: 'mini-task' },
          h('b', { text: t.title }),
          h('span', { text: (STATUS[t.status] || {}).label + ' · ' + fmtDate(t.due) })
        ))) : h('p', { class: 'muted', style: 'font-size:13px', text: 'مفيش مهام مفتوحة' })
      ),
      h('div', { style: 'display:flex;gap:8px;margin-top:16px;flex-wrap:wrap' },
        h('button', { class: 'btn gold sm', onclick: () => O.views.taskModal(null, { dept: id }) }, 'مهمة للقسم'),
        h('button', { class: 'btn ghost sm', onclick: () => go('tasks') }, 'لوحة المهام')
      )
    );
  }

  // ---------- permissions ----------
  function renderOwnerButton() {
    const b = $('#ownerBtn');
    b.textContent = O.authed ? 'خروج' : 'دخول';
    b.classList.toggle('gold', !!O.authed);
  }
  O.renderOwnerButton = renderOwnerButton;

  function ownerPrompt() {
    if (!O.authed) { showLogin(); return; }
    if (!confirm('تخرج من المكتب على الجهاز ده؟ هتحتاج الكود تاني عشان تدخل.')) return;
    logout();
  }

  // ---------- auth (server-side session; no passcode lives in the page) ----------
  function needLogin() {
    setPill('error', 'محتاج تسجيل دخول');
    showLogin();
  }
  O.needLogin = needLogin;

  async function checkAuth() {
    try {
      const r = await fetch('./api/auth', { cache: 'no-store' });
      if (!r.ok) return { authed: false };
      const b = await r.json();
      return { authed: !!b.authed, role: b.role || null, username: b.username || null };
    } catch (e) {
      return { authed: false };
    }
  }
  O.checkAuth = checkAuth;

  function showLogin() {
    O.locked = true;
    const user = h('input', { class: 'input', placeholder: 'اسم المستخدم (سيبه فاضي لو أنت المالك)', autocomplete: 'username' });
    const pass = h('input', { class: 'input', type: 'password', placeholder: 'كود الدخول', autocomplete: 'current-password' });
    const err = h('p', { class: 'hint', style: 'color:#e05c5c;min-height:18px;margin:6px 0 0', text: '' });
    const submit = async () => {
      const v = pass.value.trim();
      if (!v) { pass.focus(); return; }
      err.textContent = '';
      try {
        const r = await fetch('./api/login', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ passcode: v, username: user.value.trim() }),
        });
        if (r.ok) { location.reload(); return; }
        err.textContent = r.status === 429 ? 'محاولات كتير. استنى شوية وجرب تاني.' : 'الكود غلط.';
        pass.style.borderColor = '#e05c5c';
      } catch (e) {
        err.textContent = 'السيرفر مش راد، جرب تاني.';
      }
    };
    pass.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    O.openModal(h('div', {},
      h('h3', { text: 'دخول المكتب' }),
      h('p', { class: 'hint', text: 'المكتب ده خاص. المالك بيدخل بكود المكتب، وعضو الفريق أو العميل بيدخل باسم المستخدم والكود اللي المالك عملهوله.' }),
      h('div', { class: 'field', style: 'margin-top:12px' }, user),
      h('div', { class: 'field' }, pass),
      err,
      h('div', { class: 'actions' }, h('button', { class: 'btn gold', onclick: submit }, 'دخول'))
    ));
    setTimeout(() => { try { user.focus(); } catch (e) {} }, 60);
  }
  O.showLogin = showLogin;

  async function logout() {
    try { await fetch('./api/logout', { method: 'POST' }); } catch (e) { /* ignore */ }
    try {
      localStorage.removeItem('arkan-office-state');
      localStorage.removeItem('arkan-office-version');
    } catch (e) { /* ignore */ }
    location.reload();
  }
  O.logout = logout;

  // ---------- render all ----------
  function applyRoleUI() {
    const role = O.role || 'owner';
    const badge = $('#roleBadge');
    if (badge) {
      badge.hidden = false;
      badge.className = 'role-badge ' + role;
      badge.textContent = role === 'owner' ? 'المالك' : role === 'team' ? 'عضو فريق' : 'عميل';
    }
    const banner = $('#roleBanner');
    if (banner) {
      banner.innerHTML = '';
      if (role === 'team') {
        banner.hidden = false;
        banner.appendChild(h('span', {}, h('b', { text: 'أنت داخل كعضو فريق. ' }), 'بتشوف مهامك والتسليمات اللي وصلتلك بس، ومفيش وصول لإعدادات المكتب أو بيانات العملاء.'));
      } else if (role === 'client') {
        banner.hidden = false;
        banner.appendChild(h('span', {}, h('b', { text: 'بوابة العميل. ' }), 'بتشوف مشروعك ومخرجاته بس.'));
      } else {
        banner.hidden = true;
      }
    }
    const allow = ALLOWED_VIEWS[role] || ALLOWED_VIEWS.owner;
    $$('.tab, .mtab').forEach((b) => { b.hidden = allow.indexOf(b.dataset.view) < 0; });
    const mb = $('#mobilebar');
    if (mb) mb.hidden = role === 'client';
    const vt = $('#viewToggle');
    if (vt) vt.hidden = role === 'client';
    if (allow.indexOf(O.view) < 0) go(allow[0]);
  }
  O.applyRoleUI = applyRoleUI;

  function renderAll() {
    if (!O.state) return;
    applyLook();
    $('#brandName').textContent = O.state.company.name || 'أركان ريل إستيت';
    $('#brandTag').textContent = O.state.company.tagline || 'مقر افتراضي ثلاثي الأبعاد';
    document.title = (O.state.company.name || 'أركان') + ' | المقر الافتراضي';
    const leadsTab = $('#leadsTab');
    if (leadsTab) leadsTab.hidden = !O.state.company.showLeads;
    renderOwnerButton();
    if (O.view === 'office') { if (O.engine) O.engine.setScene(buildScene()); renderLegend(); renderDrawer(); }
    if (O.view === 'map') renderMap();
    if (O.view === 'numbers') renderNumbers();
    if (O.view === 'tasks') renderBoard();
    if (O.view === 'today') renderToday();
    if (O.view === 'leads') renderLeads();
    if (O.view === 'settings') renderSettings();
    if (O.view === 'client') renderClient();
    renderMobileToggle();
    applyRoleUI();
  }
  O.renderAll = renderAll;
  O.reload = load;

  function renderMobileToggle() {
    const btn = $('#viewToggle');
    const is3d = O.view === 'office';
    btn.textContent = is3d ? 'عرض 2D' : 'عرض 3D';
    btn.onclick = () => go(is3d ? 'map' : 'office');
  }

  // placeholders replaced by views.js
  function renderMap() { if (O.views) O.views.map(); }
  function renderNumbers() { if (O.views) O.views.numbers(); }
  function renderBoard() { if (O.views) O.views.board(); }
  function renderToday() { if (O.views) O.views.today(); }
  function renderLeads() { if (O.views) O.views.leads(); }
  function renderSettings() { if (O.views) O.views.settings(); }
  function renderClient() { if (O.views) O.views.client(); }

  // ---------- boot ----------
  function boot() {
    $$('.tab, .mtab').forEach((b) => b.addEventListener('click', () => go(b.dataset.view)));
    $('#ownerBtn').addEventListener('click', ownerPrompt);
    $('#modalRoot').addEventListener('click', (e) => { if (e.target.dataset.close) O.closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !O.locked && !$('#modalRoot').hidden) O.closeModal(); });
    checkAuth().then((res) => {
      O.role = (res && res.role) || 'owner';
      O.authed = !!res && !!res.authed;
      O.isOwner = O.authed && res.role === 'owner';
      renderOwnerButton();
      if (!res || !res.authed) { showLogin(); return; }
      O.locked = false;
      load().then(() => {
        renderOffice();
        if (O.role === 'client') { go('client'); return; }
        if (window.innerWidth < 768) go('map');
        if (O.isOwner) { setInterval(poll, 25000); window.addEventListener('focus', poll); }
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ===== views.js ===== */
/* Arkan virtual office - views: task board, today, leads, settings, modals. */
(function () {
  'use strict';

  const O = window.OFFICE;
  const h = O.h;
  const $ = O.$;
  const views = {};
  O.views = views;

  const ORDER = ['new', 'doing', 'review', 'done'];
  const ACTION_LABEL = { doing: 'ابدأ التنفيذ', review: 'للمراجعة', done: 'إكمال' };

  function ownerChip(memberId) {
    const m = O.memberById(memberId);
    if (!m) return h('span', { class: 'owner-chip', text: 'مش مسند' });
    return h('span', { class: 'owner-chip' }, h('i', { style: `background:${m.color}` }), m.name);
  }

  function isLate(t) {
    return t.status !== 'done' && t.due && O.dayDiff(t.due) < 0;
  }

  // ---------------- task board ----------------
  views.board = function () {
    const board = $('#board');
    board.innerHTML = '';
    const tasks = O.state.tasks;
    const open = tasks.filter((t) => t.status !== 'done').length;
    $('#tasksSummary').textContent = `${tasks.length} مهمة · ${open} مفتوحة · ${tasks.length - open} مكتملة`;

    ORDER.forEach((status) => {
      const list = tasks.filter((t) => t.status === status);
      const col = h('div', { class: 'col', 'data-status': status },
        h('div', { class: 'col-head' }, h('span', { text: O.STATUS[status].label }), h('span', { class: 'count', text: String(list.length) })),
        ...list.map(taskCard)
      );
      board.appendChild(col);
    });
  };

  function taskCard(t) {
    const proj = O.projectById(t.project);
    const dept = O.deptById(t.dept);
    const late = isLate(t);
    const next = ORDER[ORDER.indexOf(t.status) + 1];
    return h('div', { class: 'task-card' },
      h('h4', {}, t.title, t.demo ? h('span', { class: 'demo-chip', style: 'margin-inline-start:6px', text: 'ديمو' }) : null),
      h('div', { class: 'row' },
        ownerChip(t.owner),
        proj ? h('span', { class: 'pill', text: proj.name }) : null,
        dept ? h('span', { class: 'pill', text: dept.name }) : null,
        t.needsOwner ? h('span', { class: 'pill warn', text: 'قرار المالك' }) : null
      ),
      h('div', { class: 'row' },
        h('span', { class: 'due' + (late ? ' late' : ''), text: 'الموعد: ' + O.fmtDate(t.due) })
      ),
      t.output ? h('div', { class: 'out', text: 'المخرج: ' + t.output }) : null,
      t.handoffs && t.handoffs.length ? h('div', { class: 'out', text: `آخر تسليم: من ${(O.memberById(t.handoffs[t.handoffs.length - 1].from) || {}).name || '—'} · ${t.handoffs[t.handoffs.length - 1].what}` }) : null,
      h('div', { class: 'task-actions' },
        next ? h('button', { class: 'btn tiny', onclick: () => advance(t.id) }, ACTION_LABEL[next]) : null,
        O.isOwner ? h('button', { class: 'btn tiny ghost', onclick: () => views.handoffModal(t.id) }, 'تسليم لقسم') : null,
        O.isOwner ? h('button', { class: 'btn tiny ghost', onclick: () => views.taskModal(t.id) }, 'تعديل') : null
      )
    );
  }

  async function teamAdvance(id, status) {
    try {
      const r = await fetch('./api/task-status', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ taskId: id, status }),
      });
      if (r.status === 401) { O.needLogin(); return; }
      if (!r.ok) { O.toast('مش قادر أحدّث المهمة'); return; }
      await O.reload();
      O.toast('المهمة بقت: ' + (O.STATUS[status] || {}).label);
    } catch (e) {
      O.toast('السيرفر مش راد، جرب تاني');
    }
  }

  function advance(id) {
    const t = O.taskById(id);
    const next = ORDER[ORDER.indexOf(t.status) + 1];
    if (!next) return;
    if (!O.isOwner) { teamAdvance(id, next); return; }
    O.mutate((s) => {
      const task = s.tasks.find((x) => x.id === id);
      task.status = next;
      task.updatedAt = new Date().toISOString();
      if (next === 'done') task.completedAt = O.todayISO();
      if (next === 'review') task.needsOwner = true;
    }, { log: { type: 'task.status', task: id, value: next } });
    O.toast('المهمة بقت: ' + O.STATUS[next].label);
  }

  // ---------------- handoff ----------------
  views.handoffModal = function (taskId) {
    const t = O.taskById(taskId);
    const depts = O.state.departments.filter((d) => d.kind !== 'room' && d.id !== t.dept);
    const deptSel = h('select', { class: 'select' }, ...depts.map((d) => h('option', { value: d.id }, d.name)));
    const memberSel = h('select', { class: 'select' });
    const what = h('textarea', { class: 'input', placeholder: 'إيه اللي بيتسلّم في الخطوة دي؟ مثال: ملف التسليم كامل + صور الوحدة' });

    function fillMembers() {
      memberSel.innerHTML = '';
      const list = O.state.members.filter((m) => m.dept === deptSel.value);
      if (!list.length) memberSel.appendChild(h('option', { value: '' }, 'مفيش حد في القسم ده'));
      list.forEach((m) => memberSel.appendChild(h('option', { value: m.id }, m.name + ' — ' + (m.title || ''))));
    }
    deptSel.addEventListener('change', fillMembers);
    fillMembers();

    O.openModal(h('div', {},
      h('h3', { text: 'تسليم مهمة لقسم تاني' }),
      h('p', { class: 'hint', text: t.title }),
      h('div', { class: 'field', style: 'margin-top:12px' }, h('label', { text: 'القسم اللي هيستلم' }), deptSel),
      h('div', { class: 'field' }, h('label', { text: 'المسؤول الجديد' }), memberSel),
      h('div', { class: 'field' }, h('label', { text: 'اللي بيتسلّم' }), what),
      h('p', { class: 'hint', text: 'بيتسجل تلقائيًا: مين سلّم، إيه اللي اتسلّم، ومين عليه الخطوة الجاية.' }),
      h('div', { class: 'actions' },
        h('button', { class: 'btn ghost', onclick: () => O.closeModal() }, 'إلغاء'),
        h('button', { class: 'btn gold', onclick: () => {
          const to = memberSel.value;
          if (!to) { O.toast('اختار مسؤول للخطوة الجاية'); return; }
          O.mutate((s) => {
            const task = s.tasks.find((x) => x.id === taskId);
            const from = task.owner;
            const rec = {
              at: O.todayISO(),
              from,
              fromDept: task.dept,
              to,
              toDept: deptSel.value,
              what: what.value.trim() || 'تسليم بدون تفاصيل',
            };
            task.handoffs = task.handoffs || [];
            task.handoffs.push(rec);
            task.dept = deptSel.value;
            task.owner = to;
            if (task.status === 'done') task.status = 'doing';
            task.updatedAt = new Date().toISOString();
          }, { log: { type: 'task.handoff', task: taskId } });
          O.closeModal();
          O.toast('اتسجل التسليم واتحوّلت المهمة');
        } }, 'تسليم')
      )
    ));
  };

  // ---------------- 2D map ----------------
  views.map = function () {
    const wrap = $('#mapWrap');
    wrap.innerHTML = '';
    O.state.departments.forEach((d) => {
      const members = O.state.members.filter((m) => m.dept === d.id);
      const open = O.state.tasks.filter((t) => t.dept === d.id && t.status !== 'done');
      const room = h('div', { class: 'map-room', style: `border-top-color:${d.color}` },
        h('h3', {}, h('i', { class: 'swatch', style: `background:${d.color}` }), d.name),
        h('div', { class: 'sub', text: `${members.length} شخص · ${open.length} مهمة مفتوحة` }),
        h('div', { class: 'map-people' },
          members.map((m) => h('button', {
            class: 'map-person',
            style: 'cursor:pointer',
            onclick: () => {
              O.selected = { kind: 'member', id: m.id };
              O.renderDrawer();
              O.openModal(h('div', {}, O.memberCard(m.id)));
            },
          },
            h('i', { style: `background:${m.color}` }, m.name.slice(0, 1)),
            m.name,
            h('span', { class: 'dot', style: `background:${m.availability === 'busy' ? '#e0a33a' : m.availability === 'away' ? '#7d8ea6' : '#2fbf7a'}` })
          ))
        ),
        open.length ? h('div', { class: 'map-tasks', text: open.slice(0, 2).map((t) => t.title).join(' · ') + (open.length > 2 ? ' +' + (open.length - 2) : '') }) : null,
        h('div', { class: 'task-actions' },
          h('button', { class: 'btn tiny ghost', onclick: () => views.taskModal(null, { dept: d.id }) }, 'مهمة للقسم')
        )
      );
      wrap.appendChild(room);
    });
  };

  // ---------------- today ----------------
  views.today = function () {
    const tasks = O.state.tasks.filter((t) => t.status !== 'done');
    const late = tasks.filter(isLate);
    const dueToday = tasks.filter((t) => t.due && O.dayDiff(t.due) === 0);
    const owner = tasks.filter((t) => t.needsOwner && t.status === 'review');
    const leadsNext = (O.state.leads || []).filter((l) => l.nextAt && O.dayDiff(l.nextAt) <= 0 && l.stage !== 'closed');

    const d = new Date();
    $('#todayDate').textContent = d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    const item = (t, cls) => h('div', { class: 'today-item ' + cls },
      h('b', { text: t.title }),
      h('span', { text: [ (O.memberById(t.owner) || {}).name, O.fmtDate(t.due), (O.deptById(t.dept) || {}).name ].filter(Boolean).join(' · ') })
    );

    const grid = $('#todayGrid');
    grid.innerHTML = '';
    grid.appendChild(h('div', { class: 'today-card' },
      h('h3', {}, h('span', { text: 'متأخر' }), h('span', { text: late.length + ' مهمة' })),
      late.length ? late.map((t) => item(t, 'late')) : h('p', { class: 'empty-line', text: 'مفيش حاجة متأخرة' })
    ));
    grid.appendChild(h('div', { class: 'today-card' },
      h('h3', {}, h('span', { text: 'المطلوب اليوم' }), h('span', { text: dueToday.length + ' مهمة' })),
      dueToday.length ? dueToday.map((t) => item(t, 'today')) : h('p', { class: 'empty-line', text: 'مفيش حاجة مستحقة النهارده' })
    ));
    grid.appendChild(h('div', { class: 'today-card' },
      h('h3', {}, h('span', { text: 'ينتظر قرارك' }), h('span', { text: owner.length + ' مهمة' })),
      owner.length ? owner.map((t) => item(t, 'owner')) : h('p', { class: 'empty-line', text: 'مفيش حاجة مستنية قرار' })
    ));
    if (O.state.company.showLeads) {
      grid.appendChild(h('div', { class: 'today-card' },
        h('h3', {}, h('span', { text: 'متابعات عملاء' }), h('span', { text: leadsNext.length + ' عميل' })),
        leadsNext.length ? leadsNext.map((l) => h('div', { class: 'today-item today' },
          h('b', { text: l.name }),
          h('span', { text: l.nextAction + ' · ' + O.fmtDate(l.nextAt) })
        )) : h('p', { class: 'empty-line', text: 'مفيش متابعات مستحقة' })
      ));
    }
  };

  // ---------------- leads ----------------
  views.leads = function () {
    const wrap = $('#leadsWrap');
    wrap.innerHTML = '';
    if (!O.state.company.showLeads) {
      wrap.appendChild(h('p', { class: 'empty-line', text: 'قسم العملاء مخفي. فعّله من الإعدادات.' }));
      return;
    }
    const table = h('table', { class: 'leads-table' },
      h('thead', {}, h('tr', {},
        h('th', { text: 'العميل' }), h('th', { text: 'المشروع' }), h('th', { text: 'المرحلة' }),
        h('th', { text: 'آخر تواصل' }), h('th', { text: 'الإجراء التالي' }), h('th', { text: 'موعده' }), h('th', { text: '' })
      ))
    );
    const tbody = h('tbody', {});
    (O.state.leads || []).forEach((l) => {
      const proj = O.projectById(l.project);
      const stageSel = h('select', { class: 'stage-select', onchange: (e) => {
        O.mutate((s) => { const ll = s.leads.find((x) => x.id === l.id); ll.stage = e.target.value; },
          { log: { type: 'lead.stage', lead: l.id, value: e.target.value } });
      } }, ...Object.entries(O.STAGES).map(([k, v]) => h('option', { value: k, selected: l.stage === k }, v)));

      tbody.appendChild(h('tr', {},
        h('td', {}, h('div', { text: l.name }), h('small', { class: 'muted', text: l.phone || '' })),
        h('td', { text: proj ? proj.name : '—' }),
        h('td', {}, stageSel),
        h('td', { text: O.fmtDate(l.lastContact) }),
        h('td', { text: l.nextAction || '—' }),
        h('td', { text: O.fmtDate(l.nextAt) }),
        h('td', {},
          h('button', { class: 'btn tiny ghost', onclick: () => views.leadModal(l.id) }, 'تعديل'),
          h('button', { class: 'btn tiny ghost', onclick: () => {
            if (!confirm('تحذف العميل ده؟')) return;
            O.mutate((s) => { s.leads = s.leads.filter((x) => x.id !== l.id); }, { log: { type: 'lead.delete', lead: l.id } });
          } }, 'حذف')
        )
      ));
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (!O.state.leads.length) wrap.appendChild(h('p', { class: 'empty-line', text: 'مفيش عملاء مسجلين. اضغط "عميل جديد".' }));
  };

  views.leadModal = function (id) {
    const l = id ? O.state.leads.find((x) => x.id === id) : { name: '', phone: '', project: '', stage: 'new', lastContact: O.todayISO(), nextAction: '', nextAt: O.todayISO() };
    const name = h('input', { class: 'input', value: l.name || '', placeholder: 'اسم العميل' });
    const phone = h('input', { class: 'input', value: l.phone || '', placeholder: 'رقم الموبايل' });
    const proj = h('select', { class: 'select' }, h('option', { value: '' }, 'بدون مشروع'), ...O.state.projects.map((p) => h('option', { value: p.id, selected: l.project === p.id }, p.name)));
    const stage = h('select', { class: 'select' }, ...Object.entries(O.STAGES).map(([k, v]) => h('option', { value: k, selected: l.stage === k }, v)));
    const lastContact = h('input', { class: 'input', type: 'date', value: l.lastContact || O.todayISO() });
    const nextAction = h('input', { class: 'input', value: l.nextAction || '', placeholder: 'مثال: مكالمة تأكيد المعاينة' });
    const nextAt = h('input', { class: 'input', type: 'date', value: l.nextAt || O.todayISO() });

    O.openModal(h('div', {},
      h('h3', { text: id ? 'تعديل عميل' : 'عميل جديد' }),
      h('div', { class: 'field' }, h('label', { text: 'الاسم' }), name),
      h('div', { class: 'field' }, h('label', { text: 'الموبايل' }), phone),
      h('div', { class: 'field' }, h('label', { text: 'المشروع' }), proj),
      h('div', { class: 'field' }, h('label', { text: 'المرحلة' }), stage),
      h('div', { class: 'field' }, h('label', { text: 'آخر تواصل' }), lastContact),
      h('div', { class: 'field' }, h('label', { text: 'الإجراء التالي' }), nextAction),
      h('div', { class: 'field' }, h('label', { text: 'ميعاد الإجراء' }), nextAt),
      h('div', { class: 'actions' },
        h('button', { class: 'btn ghost', onclick: () => O.closeModal() }, 'إلغاء'),
        h('button', { class: 'btn gold', onclick: () => {
          if (!name.value.trim()) { O.toast('اكتب اسم العميل'); return; }
          const data = { name: name.value.trim(), phone: phone.value.trim(), project: proj.value, stage: stage.value, lastContact: lastContact.value, nextAction: nextAction.value.trim(), nextAt: nextAt.value };
          O.mutate((s) => {
            if (id) Object.assign(s.leads.find((x) => x.id === id), data);
            else s.leads.push({ id: O.uid('l'), demo: false, ...data });
          }, { log: { type: id ? 'lead.edit' : 'lead.add' } });
          O.closeModal();
          O.toast(id ? 'اتعدل العميل' : 'اتضاف العميل');
        } }, 'حفظ')
      )
    ));
  };

  // ---------------- task modal ----------------
  views.taskModal = function (id, preset) {
    const t = id ? O.taskById(id) : {
      title: (preset && preset.title) || '', project: (O.state.projects[0] || {}).id || '', dept: (preset && preset.dept) || (O.state.departments[0] || {}).id,
      owner: (preset && preset.owner) || '', due: O.todayISO(), status: 'new', output: '', needsOwner: false, notes: '',
    };
    const title = h('input', { class: 'input', value: t.title || '', placeholder: 'اسم المهمة' });
    const proj = h('select', { class: 'select' }, h('option', { value: '' }, 'بدون مشروع'), ...O.state.projects.map((p) => h('option', { value: p.id, selected: t.project === p.id }, p.name)));
    const dept = h('select', { class: 'select' }, ...O.state.departments.filter((d) => d.kind !== 'room').map((d) => h('option', { value: d.id, selected: t.dept === d.id }, d.name)));
    const owner = h('select', { class: 'select' });
    const due = h('input', { class: 'input', type: 'date', value: t.due || O.todayISO() });
    const status = h('select', { class: 'select' }, ...Object.entries(O.STATUS).map(([k, v]) => h('option', { value: k, selected: t.status === k }, v.label)));
    const output = h('input', { class: 'input', value: t.output || '', placeholder: 'المخرج المطلوب' });
    const needsOwner = h('input', { type: 'checkbox', checked: !!t.needsOwner, style: 'width:auto' });
    const notes = h('textarea', { class: 'input', placeholder: 'ملاحظات' });
    notes.value = t.notes || '';

    function fillOwners() {
      const cur = owner.value || t.owner;
      owner.innerHTML = '';
      owner.appendChild(h('option', { value: '' }, 'مش مسند'));
      O.state.members.filter((m) => m.dept === dept.value).forEach((m) => owner.appendChild(h('option', { value: m.id, selected: cur === m.id }, m.name)));
      O.state.members.filter((m) => m.dept !== dept.value && cur === m.id).forEach((m) => owner.appendChild(h('option', { value: m.id, selected: true }, m.name + ' (قسم تاني)')));
    }
    dept.addEventListener('change', fillOwners);
    fillOwners();

    O.openModal(h('div', {},
      h('h3', { text: id ? 'تعديل مهمة' : 'مهمة جديدة' }),
      h('div', { class: 'field' }, h('label', { text: 'العنوان' }), title),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'المشروع' }), proj),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'القسم' }), dept)
      ),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'المسؤول عن التسليم' }), owner),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'الموعد' }), due)
      ),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'الحالة' }), status),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'المخرج المطلوب' }), output)
      ),
      h('div', { class: 'field', style: 'display:flex;gap:8px;align-items:center' }, needsOwner, h('label', { text: 'محتاج قرار المالك', style: 'margin:0;font-size:13px;color:var(--text)' })),
      h('div', { class: 'field' }, h('label', { text: 'ملاحظات' }), notes),
      h('div', { class: 'actions' },
        id ? h('button', { class: 'btn danger', onclick: () => {
          if (!confirm('تحذف المهمة؟')) return;
          O.mutate((s) => { s.tasks = s.tasks.filter((x) => x.id !== id); }, { log: { type: 'task.delete', task: id } });
          O.closeModal();
        } }, 'حذف') : null,
        h('button', { class: 'btn ghost', onclick: () => O.closeModal() }, 'إلغاء'),
        h('button', { class: 'btn gold', onclick: () => {
          if (!title.value.trim()) { O.toast('اكتب عنوان المهمة'); return; }
          const data = {
            title: title.value.trim(), project: proj.value, dept: dept.value, owner: owner.value,
            due: due.value, status: status.value, output: output.value.trim(),
            needsOwner: needsOwner.checked, notes: notes.value.trim(),
          };
          O.mutate((s) => {
            if (id) Object.assign(s.tasks.find((x) => x.id === id), data, { updatedAt: new Date().toISOString() });
            else s.tasks.push({ id: O.uid('t'), demo: false, createdAt: O.todayISO(), handoffs: [], ...data });
          }, { log: { type: id ? 'task.edit' : 'task.add' } });
          O.closeModal();
          O.toast(id ? 'اتعدلت المهمة' : 'اتضافت المهمة');
        } }, 'حفظ')
      )
    ));
    setTimeout(() => title.focus(), 30);
  };

  // ---------------- member modal ----------------
  views.memberModal = function (id) {
    if (!O.isOwner) { O.toast('ده للمالك بس'); return; }
    const m = id ? O.memberById(id) : {
      name: '', title: '', dept: (O.state.departments[0] || {}).id, responsibilities: [], availability: 'available', kind: 'demo', color: '#4b8bd6',
    };
    const name = h('input', { class: 'input', value: m.name || '', placeholder: 'الاسم' });
    const title = h('input', { class: 'input', value: m.title || '', placeholder: 'المسمى الوظيفي' });
    const dept = h('select', { class: 'select' }, ...O.state.departments.map((d) => h('option', { value: d.id, selected: m.dept === d.id }, d.name)));
    const resp = h('textarea', { class: 'input', placeholder: 'كل مسؤولية في سطر' });
    resp.value = (m.responsibilities || []).join('\n');
    const avail = h('select', { class: 'select' }, ...Object.entries(O.AVAIL).map(([k, v]) => h('option', { value: k, selected: m.availability === k }, v)));
    const kind = h('select', { class: 'select' }, ...Object.entries(O.KIND).map(([k, v]) => h('option', { value: k, selected: (m.kind || 'demo') === k }, v)));
    const color = h('input', { class: 'input', type: 'color', value: m.color || '#4b8bd6', style: 'height:40px;padding:3px' });

    O.openModal(h('div', {},
      h('h3', { text: id ? 'تعديل عضو' : 'عضو جديد' }),
      h('div', { class: 'field' }, h('label', { text: 'الاسم' }), name),
      h('div', { class: 'field' }, h('label', { text: 'المسمى' }), title),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'القسم' }), dept),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'الحالة' }), avail)
      ),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'النوع' }), kind),
        h('div', { class: 'field', style: 'flex:0 0 80px' }, h('label', { text: 'لون' }), color)
      ),
      h('div', { class: 'field' }, h('label', { text: 'المسؤوليات' }), resp),
      h('p', { class: 'hint', text: 'النوع بيفرّق بين موظف حقيقي، وشخصية تجريبية للعرض، ومساعد AI لو اتربط فعليًا.' }),
      h('div', { class: 'actions' },
        id ? h('button', { class: 'btn danger', onclick: () => {
          if (!confirm('تحذف العضو؟ المهام المسندة له هتفضل بدون مسؤول.')) return;
          O.mutate((s) => {
            s.members = s.members.filter((x) => x.id !== id);
            s.tasks.forEach((t) => { if (t.owner === id) t.owner = ''; });
          }, { log: { type: 'member.delete', member: id } });
          O.closeModal();
        } }, 'حذف') : null,
        h('button', { class: 'btn ghost', onclick: () => O.closeModal() }, 'إلغاء'),
        h('button', { class: 'btn gold', onclick: () => {
          if (!name.value.trim()) { O.toast('اكتب الاسم'); return; }
          const data = {
            name: name.value.trim(), title: title.value.trim(), dept: dept.value,
            responsibilities: resp.value.split('\n').map((x) => x.trim()).filter(Boolean),
            availability: avail.value, kind: kind.value, color: color.value,
            lastUpdate: new Date().toISOString(),
          };
          O.mutate((s) => {
            if (id) Object.assign(s.members.find((x) => x.id === id), data);
            else {
              const zone = window.OFFICE_LAYOUT.zones.find((z) => z.id === data.dept) || window.OFFICE_LAYOUT.zones[0];
              s.members.push({
                id: O.uid('m'), demo: false, seed: Math.random() * 6,
                x: (zone.x0 + zone.x1) / 2 + (Math.random() - 0.5) * 2,
                z: (zone.z0 + zone.z1) / 2 + 1,
                skin: '#d9a878', hair: '#241c17',
                ...data,
              });
            }
          }, { log: { type: id ? 'member.edit' : 'member.add', member: id || '' } });
          O.closeModal();
          O.toast(id ? 'اتعدل العضو' : 'اتضاف العضو للمكتب');
        } }, 'حفظ')
      )
    ));
  };

  // ---------------- settings ----------------
  views.settings = function () {
    const wrap = $('#settingsWrap');
    wrap.innerHTML = '';
    const s = O.state;
    const locked = !O.isOwner;

    // company
    const cName = h('input', { class: 'input', value: s.company.name || '', disabled: locked });
    const cTag = h('input', { class: 'input', value: s.company.tagline || '', disabled: locked });
    const cGoals = h('input', { class: 'input', value: (s.company.goals || []).join('، '), disabled: locked });
    const cLeads = h('input', { type: 'checkbox', checked: s.company.showLeads !== false, disabled: locked, style: 'width:auto' });

    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'الشركة والمقر' }),
      h('div', { class: 'field' }, h('label', { text: 'اسم الشركة' }), cName),
      h('div', { class: 'field' }, h('label', { text: 'وصف قصير' }), cTag),
      h('div', { class: 'field' }, h('label', { text: 'أهم الأهداف (بينهم فاصلة)' }), cGoals),
      h('div', { class: 'field', style: 'display:flex;gap:8px;align-items:center' }, cLeads, h('label', { text: 'إظهار سجل العملاء المحتملين', style: 'margin:0;font-size:13px;color:var(--text)' })),
      locked ? h('p', { class: 'hint', text: 'ادخل بوضع المالك عشان تعدّل.' }) : h('button', { class: 'btn gold sm', onclick: () => {
        O.mutate((st) => {
          st.company.name = cName.value.trim() || st.company.name;
          st.company.tagline = cTag.value.trim();
          st.company.goals = cGoals.value.split(/[،,]/).map((x) => x.trim()).filter(Boolean);
          st.company.showLeads = cLeads.checked;
        }, { log: { type: 'company.edit' } });
        O.toast('اتحفظت بيانات الشركة');
      } }, 'حفظ')
    ));

    // team
    const teamRows = h('div', {});
    s.members.forEach((m) => {
      teamRows.appendChild(h('div', { class: 'list-row' },
        h('i', { class: 'swatch', style: `background:${m.color}` }),
        h('div', { class: 'grow' },
          h('div', {}, m.name,
            m.demo ? h('span', { class: 'demo-chip', style: 'margin-inline-start:6px', text: 'ديمو' }) : null,
            m.kind === 'ai' ? h('span', { class: 'pill ai', style: 'margin-inline-start:6px', text: 'مساعد غير متصل' }) : null,
            h('span', { class: 'pill', 'data-acct': m.id, style: 'margin-inline-start:6px;display:none', text: 'عنده حساب دخول' })
          ),
          h('small', { text: (m.title || '') + ' · ' + ((O.deptById(m.dept) || {}).name || '') })
        ),
        h('button', { class: 'btn tiny ghost', onclick: () => views.memberModal(m.id) }, 'تعديل')
      ));
    });
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'الفريق (' + s.members.length + ')' }),
      teamRows,
      h('button', { class: 'btn ghost sm', style: 'margin-top:10px', onclick: () => views.memberModal(null) }, 'إضافة عضو')
    ));

    // departments
    const depRows = h('div', {});
    s.departments.forEach((d) => {
      depRows.appendChild(h('div', { class: 'list-row' },
        h('i', { class: 'swatch', style: `background:${d.color}` }),
        h('div', { class: 'grow' }, h('div', { text: d.name }), h('small', { text: d.kind === 'room' ? 'مساحة مش قسم' : 'قسم' })),
        !locked ? h('button', { class: 'btn tiny ghost', onclick: () => {
          const nn = prompt('اسم القسم', d.name);
          if (nn == null) return;
          O.mutate((st) => { st.departments.find((x) => x.id === d.id).name = nn.trim() || d.name; }, { log: { type: 'dept.edit' } });
        } }, 'تعديل') : null
      ));
    });
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'الأقسام والمساحات' }),
      depRows,
      !locked ? h('div', { class: 'field-row', style: 'margin-top:10px' },
        (() => {
          const inp = h('input', { class: 'input', placeholder: 'اسم قسم جديد' });
          return [inp, h('button', { class: 'btn ghost sm', onclick: () => {
            if (!inp.value.trim()) return;
            O.mutate((st) => { st.departments.push({ id: O.uid('dep'), name: inp.value.trim(), color: '#4b8bd6', kind: 'dept' }); }, { log: { type: 'dept.add' } });
            inp.value = '';
          } }, 'إضافة')];
        })()
      ) : null
    ));

    // projects
    const projRows = h('div', {});
    s.projects.forEach((p) => {
      projRows.appendChild(h('div', { class: 'list-row' }, h('div', { class: 'grow', text: p.name })));
    });
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'المشاريع' }),
      projRows,
      !locked ? (() => {
        const inp = h('input', { class: 'input', placeholder: 'اسم مشروع جديد' });
        return h('div', { class: 'field-row', style: 'margin-top:10px' }, inp, h('button', { class: 'btn ghost sm', onclick: () => {
          if (!inp.value.trim()) return;
          O.mutate((st) => { st.projects.push({ id: O.uid('p'), name: inp.value.trim() }); }, { log: { type: 'project.add' } });
          inp.value = '';
        } }, 'إضافة'));
      })() : null
    ));

    // ---------------- look & layout ----------------
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'شكل المكتب وتخطيطه' }),
      h('p', { class: 'hint', text: 'الشكل والتخطيط بيتغيروا من هنا وبيتحفظوا مع بيانات المكتب، فبيظهروا على أي جهاز. التخطيط بيتبني من الأقسام نفسها، فأي قسم تضيفه أو تحذفه بيتظبط لوحده.' }),
      h('div', { class: 'field', style: 'margin-top:12px' },
        h('label', { text: 'الشكل والألوان' }),
        h('div', { class: 'theme-grid' }, Object.entries(O.THEMES).map(([k, t]) =>
          h('button', {
            class: 'theme-swatch' + ((s.settings.theme || 'navy') === k ? ' is-on' : ''),
            disabled: locked,
            onclick: () => { O.setTheme(k); views.settings(); },
          }, h('i', { style: 'background:' + t.dot }), t.label)
        ))
      ),
      h('div', { class: 'field' },
        h('label', { text: 'لون التمييز (اختياري)' }),
        (() => {
          const inp = h('input', { class: 'input', type: 'color', value: s.settings.accent || '#c9a227', disabled: locked, style: 'height:40px;padding:3px;max-width:130px' });
          inp.addEventListener('change', () => O.setAccent(inp.value));
          return inp;
        })()
      ),
      h('div', { class: 'field' },
        h('label', { text: 'تخطيط المكتب' }),
        h('div', { class: 'theme-grid' }, Object.entries(O.LAYOUTS).map(([k, t]) =>
          h('button', {
            class: 'theme-swatch' + ((s.settings.layout || 'wide') === k ? ' is-on' : ''),
            disabled: locked,
            onclick: () => { O.setLayout(k); views.settings(); },
          }, t.label)
        ))
      )
    ));

    // ---------------- access accounts ----------------
    const acctList = h('div', { style: 'margin-top:10px' });
    const acctPanel = h('div', { class: 'panel' },
      h('h3', { text: 'دخول الفريق والعملاء' }),
      h('p', { class: 'hint', text: 'المالك بيدخل بكود المكتب. عضو الفريق بيدخل باسم مستخدم وكود ويشوف مهامه هو بس، والعميل بيشوف مشروعه ومخرجاته بس. الكود بيتحفظ مشفّر على السيرفر ومش بيظهر تاني، فاكتبه واحفظه عندك.' }),
      acctList
    );

    async function loadAccounts() {
      if (locked) return;
      try {
        const r = await fetch('./api/users', { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = await r.json();
        acctList.innerHTML = '';
        const users = b.users || [];
        const linked = new Set(users.filter((u) => u.role === 'team' && u.memberId).map((u) => u.memberId));
        $$('[data-acct]').forEach((el) => { el.style.display = linked.has(el.dataset.acct) ? '' : 'none'; });
        if (!users.length) acctList.appendChild(h('p', { class: 'empty-line', text: 'مفيش حسابات فريق أو عملاء لسه.' }));
        users.forEach((u) => {
          const member = u.memberId ? (s.members.find((m) => m.id === u.memberId) || {}) : null;
          const proj = u.projectId ? (s.projects.find((x) => x.id === u.projectId) || {}) : null;
          const who = u.role === 'team' ? (member.name || 'عضو محذوف') : (proj.name || 'مشروع محذوف');
          acctList.appendChild(h('div', { class: 'acct-row' },
            h('span', { class: 'pill ' + (u.role === 'team' ? 'real' : 'ai'), text: u.role === 'team' ? 'فريق' : 'عميل' }),
            h('div', { class: 'grow' },
              h('div', { text: u.username }),
              h('small', { text: who + (u.active ? '' : ' · موقوف') })
            ),
            h('button', { class: 'btn tiny ghost', onclick: async () => {
              try {
                await fetch('./api/users/toggle', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: u.id, active: !u.active }) });
                loadAccounts();
              } catch (e) { O.toast('مش قادر أوقف الحساب'); }
            } }, u.active ? 'إيقاف' : 'تشغيل'),
            h('button', { class: 'btn tiny danger', onclick: async () => {
              if (!confirm('تحذف حساب ' + u.username + '؟')) return;
              try {
                await fetch('./api/users/delete', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: u.id }) });
                loadAccounts();
                O.toast('اتحذف الحساب');
              } catch (e) { O.toast('مش قادر أحذف الحساب'); }
            } }, 'حذف')
          ));
        });
      } catch (e) {
        acctList.innerHTML = '';
        acctList.appendChild(h('p', { class: 'empty-line', text: 'مش قادر أجيب الحسابات دلوقتي.' }));
      }
    }

    if (!locked) {
      const roleSel = h('select', { class: 'select' },
        h('option', { value: 'team' }, 'عضو فريق'),
        h('option', { value: 'client' }, 'عميل (بوابة مشروع)')
      );
      const targetSel = h('select', { class: 'select' });
      const userIn = h('input', { class: 'input', placeholder: 'اسم المستخدم (حروف إنجليزي وأرقام)' });
      const passIn = h('input', { class: 'input', type: 'password', placeholder: 'كود ٦ حروف/أرقام على الأقل', autocomplete: 'new-password' });
      function fillTargets() {
        targetSel.innerHTML = '';
        if (roleSel.value === 'team') {
          if (!s.members.length) targetSel.appendChild(h('option', { value: '' }, 'ضيف عضو فريق الأول'));
          s.members.forEach((m) => targetSel.appendChild(h('option', { value: m.id }, m.name + (m.demo ? ' (ديمو)' : ''))));
        } else {
          if (!s.projects.length) targetSel.appendChild(h('option', { value: '' }, 'ضيف مشروع الأول'));
          s.projects.forEach((pr) => targetSel.appendChild(h('option', { value: pr.id }, pr.name)));
        }
      }
      roleSel.addEventListener('change', fillTargets);
      fillTargets();
      acctPanel.appendChild(h('div', { style: 'margin-top:12px' },
        h('div', { class: 'field-row' },
          h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'نوع الحساب' }), roleSel),
          h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'لمين' }), targetSel)
        ),
        h('div', { class: 'field-row' },
          h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'اسم المستخدم' }), userIn),
          h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'الكود' }), passIn)
        ),
        h('button', { class: 'btn gold sm', onclick: async () => {
          const body = { role: roleSel.value, username: userIn.value.trim().toLowerCase(), passcode: passIn.value.trim() };
          if (roleSel.value === 'team') body.memberId = targetSel.value;
          else body.projectId = targetSel.value;
          try {
            const r = await fetch('./api/users', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
            const b = await r.json().catch(() => ({}));
            if (r.ok) {
              userIn.value = '';
              passIn.value = '';
              O.toast('اتعمل الحساب. احفظ الكود عندك.');
              loadAccounts();
            } else if (b.error === 'username already used') {
              O.toast('اسم المستخدم ده مستخدم قبل كده');
            } else {
              O.toast('مش قادر أعمل الحساب — اتأكد من الاسم والكود');
            }
          } catch (e) { O.toast('السيرفر مش راد، جرب تاني'); }
        } }, 'إنشاء حساب')
      ));
    }
    wrap.appendChild(acctPanel);
    loadAccounts();

    // ---------------- integrations (all disabled: none are connected) ----------------
    const INTEGRATIONS = [
      ['Google Calendar', 'مزامنة المواعيد والمهام بمواعيد التقويم'],
      ['Gmail', 'إرسال تقارير أو ردود من البريد'],
      ['WhatsApp Business', 'إرسال رسائل متابعة للعملاء'],
      ['Google Drive', 'حفظ الملفات والمخرجات على الدرايف'],
      ['Instagram / TikTok', 'نشر الفيديوهات والبوستات'],
      ['Slack', 'إشعارات الفريق'],
    ];
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'الربط مع برامج تانية' }),
      h('p', { class: 'hint', text: 'مفيش أي ربط متفعّل دلوقتي. الأزرار تحت مقفولة لحد ما يتم الربط بموافقتك، والتطبيق مش بيبعت رسالة ولا بينشر حاجة من غير موافقة صريحة منك.' }),
      h('div', { style: 'margin-top:8px' },
        INTEGRATIONS.map(([name, why]) => h('div', { class: 'int-row' },
          h('div', { class: 'grow' }, h('div', { text: name }), h('small', { text: why })),
          h('span', { class: 'state', text: 'غير متصل' }),
          h('button', { class: 'btn tiny ghost', disabled: true, title: 'مش متاح من غير ربط' }, 'ربط')
        )),
        h('div', { class: 'int-row' },
          h('div', { class: 'grow' }, h('div', { text: 'المساعد الصوتي داخل المكتب' }), h('small', { text: 'بيرد بجُمل جاهزة من بيانات المكتب نفسه، مش متصل بأي موديل خارجي' })),
          h('span', { class: 'state', text: 'شغال محليًا' }),
          h('button', { class: 'btn tiny ghost', disabled: true, title: 'مش محتاج ربط' }, 'داخلي')
        )
      )
    ));

    // ---------------- demo data ----------------
    const demoMembers = s.members.filter((m) => m.demo).length;
    const demoTasks = s.tasks.filter((t) => t.demo).length;
    const demoLeads = (s.leads || []).filter((l) => l.demo).length;
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'بيانات الديمو' }),
      h('p', { class: 'hint', text: 'البيانات التجريبية معلّمة في كل مكان بكلمة "ديمو". امسحها في أي وقت وهتفضل بس البيانات اللي انت دخلتها.' }),
      h('div', { class: 'row', style: 'display:flex;gap:14px;flex-wrap:wrap;margin:8px 0 4px;font-size:13px;color:var(--muted)' },
        h('span', { text: demoMembers + ' عضو ديمو' }),
        h('span', { text: demoTasks + ' مهمة ديمو' }),
        h('span', { text: demoLeads + ' عميل ديمو' })
      ),
      !locked ? h('button', { class: 'btn danger sm', onclick: () => {
        if (!confirm('تمسح كل بيانات الديمو (الأعضاء والمهام والعملاء التجريبيين)؟ اللي انت دخلته هيفضل.')) return;
        O.mutate((st) => {
          const demoIds = new Set(st.members.filter((m) => m.demo).map((m) => m.id));
          st.members = st.members.filter((m) => !m.demo);
          st.tasks = st.tasks.filter((t) => !t.demo);
          st.tasks.forEach((t) => { if (demoIds.has(t.owner)) t.owner = ''; });
          st.leads = (st.leads || []).filter((l) => !l.demo);
        }, { log: { type: 'demo.wipe' } });
        O.toast('اتمسحت بيانات الديمو');
        views.settings();
      } }, 'امسح بيانات الديمو') : null
    ));

    // access control + data
    const curPass = h('input', { class: 'input', type: 'password', placeholder: 'الكود الحالي', autocomplete: 'current-password' });
    const newPass = h('input', { class: 'input', type: 'password', placeholder: 'كود جديد (6 حروف أو أرقام على الأقل)', autocomplete: 'new-password' });
    wrap.appendChild(h('div', { class: 'panel' },
      h('h3', { text: 'الدخول والصلاحيات' }),
      h('p', { class: 'hint', text: 'المكتب محمي بكود دخول على السيرفر. مفيش بيانات بتوصل لأي حد مش داخل بالكود، ومفيش كود بيتحفظ في الصفحة نفسها.' }),
      h('div', { class: 'field', style: 'margin-top:10px' }, h('label', { text: 'تغيير كود الدخول' }), curPass),
      h('div', { class: 'field' }, newPass),
      h('div', { class: 'field-row', style: 'flex-wrap:wrap' },
        h('button', { class: 'btn gold sm', onclick: async () => {
          if (!curPass.value.trim() || !newPass.value.trim()) { O.toast('اكتب الكود الحالي والجديد'); return; }
          if (newPass.value.trim().length < 6) { O.toast('الكود الجديد لازم 6 حروف أو أرقام على الأقل'); return; }
          try {
            const r = await fetch('./api/passcode', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ current: curPass.value.trim(), next: newPass.value.trim() }),
            });
            if (r.ok) { O.toast('اتغير كود الدخول. أي جهاز تاني هيتطلب الكود الجديد'); curPass.value = ''; newPass.value = ''; }
            else if (r.status === 401) { O.toast('الكود الحالي غلط'); curPass.style.borderColor = '#e05c5c'; }
            else { O.toast('مش قادر أغيّر الكود دلوقتي'); }
          } catch (e) { O.toast('السيرفر مش راد، جرب تاني'); }
        } }, 'حفظ الكود الجديد'),
        h('button', { class: 'btn ghost sm', onclick: () => {
          if (!confirm('تخرج من المكتب على الجهاز ده؟')) return;
          O.logout();
        } }, 'خروج من المكتب')
      ),
      h('div', { class: 'field-row', style: 'margin-top:14px;flex-wrap:wrap' },
        h('button', { class: 'btn ghost sm', onclick: () => {
          const blob = new Blob([JSON.stringify(O.state, null, 2)], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'arkan-office-' + O.todayISO() + '.json';
          a.click();
        } }, 'تصدير نسخة JSON'),
        h('button', { class: 'btn danger sm', onclick: () => {
          if (!confirm('هترجع البيانات التجريبية وتضيع أي تعديلات. متأكد؟')) return;
          O.mutate((st) => {
            const fresh = window.OFFICE_SEED();
            Object.keys(st).forEach((k) => delete st[k]);
            Object.assign(st, fresh);
          }, { log: { type: 'reset.demo' } });
          O.toast('رجعت البيانات التجريبية');
        } }, 'استعادة البيانات التجريبية')
      ),
      h('p', { class: 'hint', style: 'margin-top:12px', text: 'البيانات بتتحفظ على السيرفر تلقائيًا بعد كل تعديل، وبتتزامن مع أي جهاز تفتح منه نفس الرابط.' })
    ));
  };

  // ---------------- numbers (lead hunting) ----------------
  views.numbers = function () {
    const wrap = $('#numbersWrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    const s = O.state;
    const dept = s.departments.find((d) => d.id === 'dep-hunt') || { name: 'البحث عن الأرقام', color: '#d95f8a' };
    const hunt = s.members.filter((m) => m.dept === 'dep-hunt');
    const nums = (s.leads || []).filter((l) => (l.phone || '').trim());
    const withSrc = nums.filter((l) => (l.source || '').trim());
    const noSrc = nums.length - withSrc.length;

    wrap.appendChild(h('div', { class: 'hunt-note' },
      h('b', { text: 'القسم ده بيمسك البحث ويتابعه، مش بيدوّر لوحده' }),
      h('p', { text: 'هدى ورامي شخصيات افتراضية بتنظّم الشغل وتتابعه. مفيش حد فيهم بيدخل على النت ويجيب أرقام لوحده. كل رقم بيتسجل بإيدك مع لينك المصدر، والتطبيق مش بيعتبر رقم موجود غير لما يتكتب مع مصدره. اللي عليه علامة "تجريبي" بيانات توضيحية مش أرقام حقيقية.' })
    ));

    wrap.appendChild(h('div', { class: 'hunt-team' },
      h('h3', {}, h('i', { class: 'swatch', style: 'background:' + dept.color }), dept.name),
      h('div', { class: 'hunt-members' }, hunt.map((m) => h('button', {
        class: 'hunt-member',
        onclick: () => { O.selected = { kind: 'member', id: m.id }; O.openModal(h('div', {}, O.memberCard(m.id))); },
      },
        h('i', { style: 'background:' + m.color }, m.name.slice(0, 1)),
        h('span', {}, h('b', { text: m.name }), h('small', { text: m.title || '' }))
      ))),
      h('div', { class: 'hunt-chips' }, (s.huntTypes || []).map((t) => h('button', {
        class: 'chip',
        onclick: () => views.taskModal(null, { dept: 'dep-hunt', title: t }),
      }, '+ ' + t)))
    ));

    wrap.appendChild(h('div', { class: 'hunt-stats' },
      h('div', { class: 'stat' }, h('b', { text: String(nums.length) }), h('span', { text: 'رقم مسجل' })),
      h('div', { class: 'stat' }, h('b', { text: String(withSrc.length) }), h('span', { text: 'بمصدر مسجل' })),
      h('div', { class: 'stat' }, h('b', { text: String(noSrc) }), h('span', { text: 'بدون مصدر' })),
      h('div', { class: 'stat' }, h('b', { text: String(s.tasks.filter((t) => t.dept === 'dep-hunt' && t.status !== 'done').length) }), h('span', { text: 'مهمة بحث مفتوحة' }))
    ));

    const grid = h('div', { class: 'num-grid' });
    nums.forEach((l) => {
      const who = O.memberById(l.foundBy);
      const proj = O.projectById(l.project);
      grid.appendChild(h('div', { class: 'num-card' },
        h('div', { class: 'num-top' },
          h('b', { class: 'num-phone', text: l.phone }),
          l.source ? h('span', { class: 'tag ok', text: 'مصدر مسجل' }) : h('span', { class: 'tag warn', text: 'بدون مصدر' }),
          l.demo ? h('span', { class: 'tag demo', text: 'تجريبي' }) : null
        ),
        h('div', { class: 'num-name', text: l.name || 'بدون اسم' }),
        h('div', { class: 'num-meta' },
          h('span', { text: proj ? proj.name : 'بدون مشروع' }),
          h('span', { text: 'اتسجل: ' + O.fmtDate(l.addedAt || l.lastContact) }),
          h('span', { text: 'بواسطة: ' + (who ? who.name : 'مش محدد') })
        ),
        h('div', { class: 'field' }, h('label', { text: 'المرحلة' }),
          h('select', { class: 'stage-select', onchange: (e) => {
            O.mutate((st) => { const ll = st.leads.find((x) => x.id === l.id); if (ll) ll.stage = e.target.value; },
              { log: { type: 'number.stage', lead: l.id, value: e.target.value } });
          } }, ...Object.entries(O.STAGES).map(([k, v]) => h('option', { value: k, selected: l.stage === k }, v)))
        ),
        l.source
          ? h('a', { class: 'src-link', href: l.source, target: '_blank', rel: 'noopener', text: 'فتح لينك المصدر' })
          : h('p', { class: 'hint', text: 'مفيش لينك مصدر متسجل للرقم ده.' }),
        h('div', { class: 'task-actions' },
          h('button', { class: 'btn tiny ghost', onclick: () => views.numberModal(l.id) }, 'تعديل'),
          h('button', { class: 'btn tiny ghost', onclick: () => {
            if (!confirm('تحذف الرقم ده؟')) return;
            O.mutate((st) => { st.leads = st.leads.filter((x) => x.id !== l.id); }, { log: { type: 'number.delete', lead: l.id } });
          } }, 'حذف')
        )
      ));
    });
    wrap.appendChild(grid);
    if (!nums.length) wrap.appendChild(h('p', { class: 'empty-line', text: 'مفيش أرقام مسجلة. اضغط "رقم جديد" واكتب الرقم مع لينك المصدر.' }));
  };

  views.numberModal = function (id) {
    const l = id ? O.state.leads.find((x) => x.id === id) : { name: '', phone: '', project: '', stage: 'new', source: '', addedAt: O.todayISO(), foundBy: '' };
    const name = h('input', { class: 'input', value: l.name || '', placeholder: 'اسم العميل' });
    const phone = h('input', { class: 'input', value: l.phone || '', placeholder: 'رقم الموبايل' });
    const proj = h('select', { class: 'select' }, h('option', { value: '' }, 'بدون مشروع'), ...O.state.projects.map((p) => h('option', { value: p.id, selected: l.project === p.id }, p.name)));
    const stage = h('select', { class: 'select' }, ...Object.entries(O.STAGES).map(([k, v]) => h('option', { value: k, selected: l.stage === k }, v)));
    const source = h('input', { class: 'input', value: l.source || '', placeholder: 'لينك البوست أو الصفحة اللي جبت منه الرقم' });
    const addedAt = h('input', { class: 'input', type: 'date', value: l.addedAt || O.todayISO() });
    const foundBy = h('select', { class: 'select' },
      h('option', { value: '' }, 'مش محدد'),
      ...O.state.members.filter((m) => m.dept === 'dep-hunt').map((m) => h('option', { value: m.id, selected: l.foundBy === m.id }, m.name))
    );

    O.openModal(h('div', {},
      h('h3', { text: id ? 'تعديل رقم' : 'رقم جديد' }),
      h('div', { class: 'field' }, h('label', { text: 'الاسم' }), name),
      h('div', { class: 'field' }, h('label', { text: 'الموبايل' }), phone),
      h('div', { class: 'field' }, h('label', { text: 'لينك المصدر (مطلوب)' }), source),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'المشروع' }), proj),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'المرحلة' }), stage)
      ),
      h('div', { class: 'field-row' },
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'تاريخ التسجيل' }), addedAt),
        h('div', { class: 'field', style: 'flex:1' }, h('label', { text: 'اللي سجّله' }), foundBy)
      ),
      h('p', { class: 'hint', text: 'مفيش رقم بيتسجل من غير مصدر. لو الرقم جه من مكالمة أو واتساب، اكتب مصدره بالكلام، مثال: "واتساب - جروب لافيستا".' }),
      h('div', { class: 'task-actions' },
        h('button', { class: 'btn ghost', onclick: () => O.closeModal() }, 'إلغاء'),
        h('button', { class: 'btn gold', onclick: () => {
          const ph = phone.value.trim();
          const src = source.value.trim();
          if (!ph) { O.toast('اكتب الرقم الأول'); phone.style.borderColor = '#e05c5c'; return; }
          if (!src) { O.toast('لازم لينك المصدر. مفيش رقم بيتسجل من غيره'); source.style.borderColor = '#e05c5c'; return; }
          const rec = { name: name.value.trim() || 'بدون اسم', phone: ph, project: proj.value, stage: stage.value, source: src, addedAt: addedAt.value || O.todayISO(), foundBy: foundBy.value };
          O.mutate((st) => {
            if (id) {
              const ll = st.leads.find((x) => x.id === id);
              if (ll) Object.assign(ll, rec);
            } else {
              st.leads.push(Object.assign({ id: 'l-' + Date.now().toString(36), lastContact: rec.addedAt, nextAction: '', nextAt: rec.addedAt }, rec));
            }
          }, { log: { type: id ? 'number.edit' : 'number.add', lead: id || rec.phone } });
          O.closeModal();
          O.toast(id ? 'اتعدّل الرقم' : 'اتسجل الرقم مع مصدره');
        } }, id ? 'حفظ' : 'سجّل الرقم')
      )
    ));
  };

  // ---------------- client portal ----------------
  views.client = function () {
    const wrap = $('#clientWrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    const s = O.state || {};
    const proj = s.project || { name: (s.company && s.company.name) || 'مشروعك' };
    const tasks = s.tasks || [];
    const done = tasks.filter((t) => t.status === 'done').length;
    wrap.appendChild(h('div', { class: 'client-head' },
      h('h2', { text: proj.name }),
      h('p', { text: tasks.length ? done + ' من ' + tasks.length + ' خطوة مكتملة' : 'لسه مفيش خطوات متسجلة على المشروع' })
    ));
    if (!tasks.length) {
      wrap.appendChild(h('p', { class: 'empty-line', text: 'المكتب لسه مسجلش خطوات على مشروعك. أول ما تبدأ هتلاقيها هنا.' }));
      return;
    }
    tasks.forEach((t) => {
      wrap.appendChild(h('div', { class: 'client-task' },
        h('h4', { text: t.title }),
        h('div', { class: 'row' },
          h('span', { class: 'pill', text: (O.STATUS[t.status] || {}).label || t.status }),
          t.due ? h('span', { text: 'الموعد: ' + O.fmtDate(t.due) }) : null,
          t.deptName ? h('span', { text: t.deptName }) : null
        ),
        t.output ? h('div', { class: 'out', text: 'المخرج: ' + t.output }) : null
      ));
    });
  };

  // ---------------- buttons wired once ----------------
  document.addEventListener('DOMContentLoaded', () => {
    const add = $('#addTaskBtn');
    if (add) add.onclick = () => views.taskModal(null);
    const addLead = $('#addLeadBtn');
    if (addLead) addLead.onclick = () => views.leadModal(null);
    const addNum = $('#addNumberBtn');
    if (addNum) addNum.onclick = () => views.numberModal(null);
    const reset = $('#resetDemoBtn');
    if (reset) reset.onclick = () => O.go('settings');
    const exp = $('#exportBtn');
    if (exp) exp.onclick = () => {
      const blob = new Blob([JSON.stringify(O.state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'arkan-office-' + O.todayISO() + '.json';
      a.click();
    };
  });
})();

/* ===== talk.js ===== */
/* Talk to a team member: microphone in, spoken answer out.
   Honest by design: the answer is built from the office data (their tasks, status,
   department) by a small intent matcher - there is no AI model behind it, and nothing
   is sent to a server. Speech input/output use the phone browser's own free APIs. */
(function () {
  'use strict';

  const O = window.OFFICE;
  const h = O.h;
  const $ = O.$;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function norm(t) {
    return (t || '')
      .replace(/[إأآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064Aa-zA-Z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function openTasks(m) {
    return (O.state.tasks || []).filter((t) => t.owner === m.id && t.status !== 'done');
  }
  function projName(id) {
    const p = O.projectById(id);
    return p ? p.name : '';
  }
  function statusWord(s) {
    return (O.STATUS[s] || {}).label || s;
  }

  // The answer: short, spoken, and only from what the office actually holds.
  function answer(memberId, question) {
    const m = O.memberById(memberId);
    if (!m) return 'مش لاقي الشخص ده في المكتب.';
    const q = norm(question);
    const tasks = openTasks(m);
    const dept = O.deptById(m.dept);
    const first = tasks[0];
    const waiting = tasks.filter((t) => t.needsOwner && t.status === 'review');
    const late = tasks.filter((t) => t.due && O.dayDiff(t.due) < 0);
    const mine = (O.state.tasks || []).filter((t) => t.dept === 'dep-hunt' && t.owner === m.id && t.status !== 'done');

    const taskLine = (t) =>
      `${t.title}${projName(t.project) ? ' لمشروع ' + projName(t.project) : ''}، ${statusWord(t.status)}، والموعد ${O.fmtDate(t.due)}`;

    const has = (...words) => words.some((w) => q.includes(norm(w)));

    if (!q) return 'اسمعك، قول تاني.';

    if (has('السلام', 'اهلا', 'ازيك', 'صباح', 'مساء', 'هاي', 'hello', 'hi')) {
      let s = `أهلاً. أنا ${m.name}، ${m.title || ''} في ${dept ? dept.name : 'المكتب'}.`;
      s += first ? ` حالياً شغال على: ${taskLine(first)}.` : ' مفيش عندي مهام مفتوحة دلوقتي.';
      return s;
    }

    if (has('مستني قرار', 'موافقه', 'موافقة', 'قرار', 'محتاج راي', 'تعتمد')) {
      if (waiting.length) return `عندي ${waiting.length} حاجة مستنية قرارك: ${waiting.map((t) => t.title).join('، ')}.`;
      return 'مفيش حاجة مستنية قرار منك عندي دلوقتي.';
    }

    if (has('متاخر', 'متأخر', 'اتاخر', 'فات معاد')) {
      if (late.length) return `أيوه، عندي ${late.length} متأخرة: ${late.map((t) => t.title + ' ' + O.fmtDate(t.due)).join('، ')}.`;
      return 'مفيش حاجة متأخرة عندي.';
    }

    if (has('تسليم', 'هتسلم', 'بنسلم', 'الملف', 'المخرج', 'جاهز امتي', 'هيخلص امتي')) {
      const review = tasks.filter((t) => t.status === 'review');
      const t = review[0] || first;
      if (!t) return 'مفيش تسليم مفتوح عندي دلوقتي.';
      return `التسليم اللي عليه الدور: ${taskLine(t)}. المخرج المطلوب: ${t.output || 'مش محدد في المكتب'}.`;
    }

    if (has('مهام', 'شغل', 'بتعمل', 'بتشتغل', 'شغال', 'ورق', 'task', 'work')) {
      if (!tasks.length) return 'مفيش مهام مفتوحة عليّا دلوقتي.';
      const head = `عندي ${tasks.length} مهمة مفتوحة.`;
      return head + ' ' + tasks.slice(0, 3).map((t, i) => `${i + 1}) ${taskLine(t)}`).join('. ');
    }

    if (has('مشروع', 'مشاريع', 'بتشتغل على ايه')) {
      const names = [...new Set(tasks.map((t) => projName(t.project)).filter(Boolean))];
      if (!names.length) return 'مفيش مشروع مفتوح مرتبط بمهامي دلوقتي.';
      return `شغال على: ${names.join('، ')}.`;
    }

    if (has('متاح', 'فاضي', 'مشغول', 'تقدر', 'ينفع نتكلم')) {
      const st = { available: 'متاح', busy: 'مشغول', away: 'مش موجود' }[m.availability] || 'متاح';
      return `أنا ${st}، وعندي ${tasks.length} مهمة مفتوحة.`;
    }

    if (has('قسمك', 'مديرك', 'بتشتغل مع مين', 'فريقك', 'مسؤوليتك', 'بتعمل ايه بالظبط')) {
      const resp = (m.responsibilities || []).slice(0, 3).join('، ');
      return `أنا ${m.title || 'عضو فريق'} في ${dept ? dept.name : 'المكتب'}. مسؤولياتي: ${resp || 'لسه مش مكتوبة في المكتب'}.`;
    }

    if (has('رقم', 'ارقام', 'عملاء', 'بحث', 'ليدز', 'leads', 'numbers')) {
      const nums = (O.state.leads || []).filter((l) => (l.phone || '').trim());
      const withSrc = nums.filter((l) => (l.source || '').trim());
      let s2 = `مسجل عندنا ${nums.length} رقم، منهم ${withSrc.length} بلينك مصدر.`;
      if (m.dept === 'dep-hunt') {
        s2 += mine.length ? ` وعندي ${mine.length} مهمة بحث مفتوحة، أولها ${mine[0].title}.` : ' ومفيش عندي مهمة بحث مفتوحة دلوقتي.';
      } else {
        s2 += ' البحث عن الأرقام شغل قسم هدى ورامي، وأنا بسجّل اللي بيوصلني.';
      }
      return s2;
    }

    if (has('شكرا', 'تمام', 'ماشي', 'تسلم', 'باي', 'thanks')) {
      return 'تحت أمرك. أي وقت.';
    }

    // default: give the most useful real fact instead of pretending to understand
    if (first) {
      return `مش متأكد إني فهمت السؤال. اللي أقدر أقوله من المكتب: ${taskLine(first)}. تحب أقولك على مهامي كلها؟`;
    }
    return 'مش متأكد إني فهمت. مفيش عندي مهام مفتوحة أقولك عليها دلوقتي.';
  }
  O.talkAnswer = answer;

  // ---------------- voice ----------------
  let voicePick = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    const ar = vs.find((v) => /ar(-|_)?EG/i.test(v.lang)) || vs.find((v) => /^ar/i.test(v.lang));
    return ar || null;
  }
  function speak(text, opts) {
    if (!('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = voicePick || pickVoice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || 'ar-EG';
      u.rate = 1;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => { voicePick = pickVoice(); };
    voicePick = pickVoice();
  }

  // ---------------- sheet ----------------
  let session = null; // {memberId, recognition, listening, muted}

  function bubble(who, text) {
    return h('div', { class: 'talk-bubble ' + who }, h('span', { text }));
  }

  function open(memberId) {
    const m = O.memberById(memberId);
    if (!m) return;
    const dept = O.deptById(m.dept);
    const log = (m.talk || []).slice(-6);

    const transcript = h('div', { class: 'talk-transcript' },
      h('div', { class: 'talk-note', text: 'الردود بتتكوّن من بيانات المكتب (مهامه، حالته، قسمه). مفيش موديل AI ورا الكلام، ومفيش حاجة بتتبعت لأي سيرفر.' }),
      ...log.flatMap((t) => [bubble('me', t.q), bubble('them', t.a)])
    );
    const status = h('div', { class: 'talk-status', text: '' });
    const heard = h('div', { class: 'talk-heard', text: '' });

    const micBtn = h('button', { class: 'talk-mic', type: 'button', title: 'اضغط واتكلم' }, h('span', { text: '🎙' }));
    const muteBtn = h('button', { class: 'btn ghost sm', type: 'button' }, 'الصوت: شغال');
    const typeInput = h('input', { class: 'input', placeholder: 'أو اكتب سؤالك هنا', type: 'text' });
    const sendBtn = h('button', { class: 'btn gold sm', type: 'button' }, 'ابعت');

    session = { memberId, recognition: null, listening: false, muted: false };

    function push(q) {
      const a = answer(memberId, q);
      transcript.appendChild(bubble('me', q));
      transcript.appendChild(bubble('them', a));
      transcript.scrollTop = transcript.scrollHeight;
      if (!session.muted) {
        const ok = speak(a);
        if (!ok) status.textContent = 'الصوت مش متاح في المتصفح ده، الرد مكتوب فوق.';
      }
      // remember it on the member, and log it for the owner (owner only)
      if (O.isOwner) O.mutate((s) => {
        const mm = s.members.find((x) => x.id === memberId);
        mm.talk = (mm.talk || []).concat([{ at: new Date().toISOString(), q, a }]).slice(-10);
        mm.lastUpdate = new Date().toISOString();
      }, { log: { type: 'talk', member: memberId } });
    }

    if (SR) {
      const rec = new SR();
      rec.lang = 'ar-EG';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      session.recognition = rec;

      rec.onstart = () => {
        session.listening = true;
        micBtn.classList.add('is-listening');
        status.textContent = 'بسمعك… اتكلم';
        heard.textContent = '';
      };
      rec.onresult = (e) => {
        let text = '';
        let final = false;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          text += e.results[i][0].transcript;
          if (e.results[i].isFinal) final = true;
        }
        heard.textContent = text;
        if (final && text.trim()) {
          rec.stop();
          push(text.trim());
        }
      };
      rec.onerror = (e) => {
        session.listening = false;
        micBtn.classList.remove('is-listening');
        const map = {
          'not-allowed': 'المتصفح مش سامح بالمايك. افتح صلاحية المايك للموقع من إعدادات المتصفح.',
          'service-not-allowed': 'المتصفح مش سامح بالمايك. افتح صلاحية المايك للموقع من إعدادات المتصفح.',
          'no-speech': 'مسمعتش حاجة. جرب تاني.',
          network: 'الشبكة قطعت التعرف على الصوت. جرب تاني أو اكتب السؤال.',
          'audio-capture': 'مفيش مايك متاح للمتصفح.',
          aborted: '',
        };
        status.textContent = map[e.error] != null ? map[e.error] : 'حصلت مشكلة في المايك: ' + e.error;
      };
      rec.onend = () => {
        session.listening = false;
        micBtn.classList.remove('is-listening');
        if (status.textContent === 'بسمعك… اتكلم') status.textContent = '';
      };
    }

    micBtn.addEventListener('click', () => {
      if (!SR) {
        status.textContent = 'المتصفح ده مش بيدعم المايك في الصفحة. اكتب سؤالك تحت وهيرد عليك بالصوت.';
        typeInput.focus();
        return;
      }
      if (session.listening) {
        session.recognition.stop();
        return;
      }
      if (!session.muted) speak('', {});
      try {
        session.recognition.start();
      } catch (e) {
        status.textContent = 'مش قادر أشغل المايك، جرب تاني.';
      }
    });

    muteBtn.addEventListener('click', () => {
      session.muted = !session.muted;
      muteBtn.textContent = session.muted ? 'الصوت: مقفول' : 'الصوت: شغال';
      if (session.muted && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    });

    function sendTyped() {
      const q = typeInput.value.trim();
      if (!q) return;
      typeInput.value = '';
      push(q);
    }
    sendBtn.addEventListener('click', sendTyped);
    typeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendTyped(); });

    const card = O.openModal(h('div', {},
      h('div', { class: 'talk-head' },
        h('div', { class: 'avatar-chip', style: `background:${m.color}` }, m.name.slice(0, 1)),
        h('div', { style: 'flex:1' },
          h('h3', { text: 'كلّم ' + m.name }),
          h('p', { class: 'muted', style: 'font-size:12.5px;margin:0', text: (m.title || '') + (dept ? ' · ' + dept.name : '') })
        ),
        h('button', { class: 'btn ghost sm', type: 'button', onclick: () => { if (session.recognition && session.listening) session.recognition.stop(); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); O.closeModal(); } }, 'قفل')
      ),
      transcript,
      heard,
      status,
      h('div', { class: 'talk-controls' },
        micBtn,
        h('span', { class: 'talk-hint', text: SR ? 'اضغط المايك واتكلم' : 'المتصفح ده بياخد الكتابة بس' }),
        muteBtn
      ),
      h('div', { class: 'talk-type' }, typeInput, sendBtn),
      h('p', { class: 'hint', text: 'الردود جُمل جاهزة بتتكتب من بيانات المكتب نفسه (مهامه ومواعيده)، مش من موديل ذكاء اصطناعي خارجي. ' + (SR ? 'التعرف على الكلام والقراءة الصوتية من المتصفح نفسه، مجانًا. لو المايك مش شغال، اكتب سؤالك.' : 'المتصفح ده مش بيدعم التعرف على الكلام، فالكتابة هي الطريقة. الرد الصوتي شغال.' ) })
    ), { onClose: () => { if (session && session.recognition && session.listening) session.recognition.stop(); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } });

    setTimeout(() => { if (!SR) typeInput.focus(); }, 60);
  }

  O.talk = { open, answer };
})();
