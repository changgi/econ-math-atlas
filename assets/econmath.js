/* econmath.js — 아틀라스가 그리는 곡면·최적점의 수학.
 *
 * 원칙: 화면(plotly)은 이 파일의 함수만 호출한다. 페이지 안에서 식을 다시 쓰지 않는다.
 *       그래야 곡면과 수치가 어긋나지 않고, tests/econmath.test.mjs 로 검증할 수 있다.
 *
 * 브라우저(전역 EconMath)와 Node(module.exports) 양쪽에서 쓴다.
 */
(function (root) {
  "use strict";

  var EPS = 1e-12;

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  /* ── 효용함수 ─────────────────────────────────────────── */
  // Cobb-Douglas: U = x^a · y^(1-a)
  function cobbDouglas(x, y, a) {
    if (x <= 0 || y <= 0) return 0;
    return Math.pow(x, a) * Math.pow(y, 1 - a);
  }

  // 지복점형(원형) 효용: U = c − (x−a)² − (y−b)²
  function blissUtility(x, y, a, b, c) {
    return (c || 0) - Math.pow(x - a, 2) - Math.pow(y - b, 2);
  }

  // 준선형: U = sqrt(x) + y
  function quasilinear(x, y) {
    return (x > 0 ? Math.sqrt(x) : 0) + y;
  }

  // 완전대체: U = 2x + y
  function perfectSubstitutes(x, y, w) {
    return (w == null ? 2 : w) * x + y;
  }

  // 완전보완(레온티프): U = min(x, y/2)
  function leontief(x, y, ratio) {
    var r = ratio == null ? 2 : ratio;
    return Math.min(x, y / r);
  }

  /* ── 예산·최적점 ───────────────────────────────────────── */
  // 예산선 위 점: y = (m − px·x) / py
  function budgetY(x, px, py, m) { return (m - px * x) / py; }

  // Cobb-Douglas 수요: x* = a·m/px, y* = (1−a)·m/py
  function cobbDouglasDemand(a, px, py, m) {
    var x = (a * m) / px;
    var y = ((1 - a) * m) / py;
    return { x: x, y: y, u: cobbDouglas(x, y, a), spendX: px * x, spendY: py * y };
  }

  // 한계대체율 MRS = (∂U/∂x)/(∂U/∂y) = (a/(1−a))·(y/x)
  function cobbDouglasMRS(x, y, a) {
    if (x <= 0 || y <= 0) return Infinity;
    return ((a / (1 - a)) * y) / x;
  }

  // 지복점 (a,b) 가 예산으로 살 수 있으면 그대로, 아니면 예산선의 최근접점(음수는 0으로 절단)
  function projectBlissToBudget(a, b, px, py, m) {
    var spend = px * a + py * b;
    if (spend <= m) return { x: a, y: b, t: 0, inside: true };
    var denom = px * px + py * py;
    var t = (spend - m) / denom;                // 초과분을 법선 방향으로 당긴다
    var x = a - px * t;
    var y = b - py * t;
    if (y < 0) return { x: m / px, y: 0, t: t, inside: false, corner: "y=0" };
    if (x < 0) return { x: 0, y: m / py, t: t, inside: false, corner: "x=0" };
    return { x: x, y: y, t: t, inside: false };
  }

  /* ── 생산함수 ─────────────────────────────────────────── */
  // Q = A·K^α·L^β
  function production(K, L, A, alpha, beta) {
    if (K <= 0 || L <= 0) return 0;
    return A * Math.pow(K, alpha) * Math.pow(L, beta);
  }

  // 규모수익: α+β > 1 증가, = 1 불변, < 1 감소
  function returnsToScale(alpha, beta) {
    var s = alpha + beta;
    return { sum: s, label: s > 1 + 1e-9 ? "규모수익 체증" : s < 1 - 1e-9 ? "규모수익 체감" : "규모수익 불변" };
  }

  // 등량곡선 K = (Q / (A·L^β))^(1/α)
  function isoquantK(L, Q, A, alpha, beta) {
    if (L <= 0) return NaN;
    return Math.pow(Q / (A * Math.pow(L, beta)), 1 / alpha);
  }

  // 등량곡선 기울기(기술적 한계대체율) = (β/α)·(K/L)
  function mrts(K, L, alpha, beta) { return (beta / alpha) * (K / L); }

  /* ── 수요·탄력성 ───────────────────────────────────────── */
  // Cobb-Douglas 수요의 가격탄력성은 상수 −1, 소득탄력성은 +1
  function demandPriceElasticity() { return -1; }
  function demandIncomeElasticity() { return 1; }

  // 주어진 가격 범위에서 수요 점들
  function demandCurve(a, m, px, n) {
    var out = [];
    var count = n || 40;
    for (var i = 0; i < count; i++) {
      var p = 0.5 + (i * (6 - 0.5)) / (count - 1);
      out.push({ px: p, x: (a * m) / p });
    }
    return out;
  }

  /* ── 곡면 ─────────────────────────────────────────────── */
  var SURFACES = {
    saddle: function (x, y) { return x * x - y * y; },
    bowl: function (x, y) { return x * x + y * y; },
    cross: function (x, y) { return x * y; },
    monkey: function (x, y) { return x * x * x - 3 * x * y * y; }
  };

  // 2D 격자 → plotly surface용 z 행렬
  function grid(fn, x0, x1, y0, y1, n) {
    var xs = [], ys = [], z = [];
    var i, j;
    for (i = 0; i < n; i++) xs.push(x0 + ((x1 - x0) * i) / (n - 1));
    for (j = 0; j < n; j++) ys.push(y0 + ((y1 - y0) * j) / (n - 1));
    for (j = 0; j < n; j++) {
      var row = [];
      for (i = 0; i < n; i++) row.push(fn(xs[i], ys[j]));
      z.push(row);
    }
    return { x: xs, y: ys, z: z };
  }

  /* ── 표기 ─────────────────────────────────────────────── */
  function fmt(v, d) {
    if (v == null || isNaN(v)) return "—";
    return Number(v).toFixed(d == null ? 2 : d);
  }

  var api = {
    EPS: EPS,
    clamp: clamp,
    cobbDouglas: cobbDouglas,
    blissUtility: blissUtility,
    quasilinear: quasilinear,
    perfectSubstitutes: perfectSubstitutes,
    leontief: leontief,
    budgetY: budgetY,
    cobbDouglasDemand: cobbDouglasDemand,
    cobbDouglasMRS: cobbDouglasMRS,
    projectBlissToBudget: projectBlissToBudget,
    production: production,
    returnsToScale: returnsToScale,
    isoquantK: isoquantK,
    mrts: mrts,
    demandPriceElasticity: demandPriceElasticity,
    demandIncomeElasticity: demandIncomeElasticity,
    demandCurve: demandCurve,
    SURFACES: SURFACES,
    grid: grid,
    fmt: fmt
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.EconMath = api;
})(typeof window !== "undefined" ? window : globalThis);
