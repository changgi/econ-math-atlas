/* atlas.js — 페이지 공용 도구.
 *
 * plotly 설정을 페이지마다 복사하면 색·축·모션이 금방 어긋난다. 한 곳에 모은다.
 * Plotly 는 vendor/plotly.min.js 로컬 사본만 쓴다(CDN 의존·콘솔 오류 방지).
 */
(function (root) {
  "use strict";

  var THEME = {
    ink: "#EDF2F7",
    soft: "#A9BAC8",
    dim: "#7C8E9C",
    rule: "#24333F",
    grid: "#1D2B36",
    teal: "#3ED9C6",
    amber: "#F0A94B",
    rose: "#E8737E",
    panel: "#0E1720",
    paper: "rgba(0,0,0,0)"
  };

  var reduceMotion = root.matchMedia
    ? root.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  /* ── 숫자·문자 ─────────────────────────────────────── */
  function num(v, d) {
    if (v === null || v === undefined || isNaN(v)) return "—";
    return Number(v).toFixed(d === undefined ? 2 : d);
  }
  function pct(v, d) { return num(v * 100, d === undefined ? 1 : d) + "%"; }

  /* ── 슬라이더 ──────────────────────────────────────── */
  // <input type=range data-out="out-id" data-fmt="2"> 를 읽어 출력과 콜백을 묶는다.
  function sliders(scope, onChange) {
    var inputs = (scope || document).querySelectorAll("input[type=range]");
    Array.prototype.forEach.call(inputs, function (input) {
      var out = input.getAttribute("data-out")
        ? document.getElementById(input.getAttribute("data-out"))
        : null;
      var digits = parseInt(input.getAttribute("data-fmt") || "2", 10);
      function paint() {
        if (out) out.textContent = Number(input.value).toFixed(digits);
      }
      paint();
      input.addEventListener("input", function () {
        paint();
        if (onChange) onChange(input.id, Number(input.value));
      });
    });
  }

  // 현재 값 읽기
  function val(id) {
    var el = document.getElementById(id);
    return el ? Number(el.value) : 0;
  }

  /* ── plotly 3D ─────────────────────────────────────── */
  function scene(overrides) {
    var base = {
      bgcolor: THEME.panel,
      xaxis: axis("x"),
      yaxis: axis("y"),
      zaxis: axis("z"),
      camera: { eye: { x: 1.55, y: -1.75, z: 1.05 } },
      aspectmode: "cube"
    };
    return Object.assign(base, overrides || {});
  }
  function axis(name) {
    return {
      title: { text: name, font: { color: THEME.soft, size: 11 } },
      color: THEME.dim,
      gridcolor: THEME.grid,
      zerolinecolor: THEME.rule,
      tickfont: { color: THEME.dim, size: 10 },
      backgroundcolor: THEME.panel,
      showbackground: true
    };
  }

  function layout(overrides) {
    var base = {
      paper_bgcolor: THEME.paper,
      plot_bgcolor: THEME.paper,
      font: { family: "SF Mono, ui-monospace, Menlo, monospace", color: THEME.soft, size: 12 },
      margin: { l: 0, r: 0, t: 8, b: 0 },
      showlegend: true,
      legend: {
        x: 0.01, y: 0.99, bgcolor: "rgba(14,23,32,0.75)",
        bordercolor: THEME.rule, borderwidth: 1,
        font: { color: THEME.ink, size: 11 }
      },
      hoverlabel: { bgcolor: THEME.panel, bordercolor: THEME.rule, font: { color: THEME.ink } },
      scene: scene(),
      uirevision: "atlas"          // 슬라이더 조작 때 카메라가 튀지 않게
    };
    var merged = Object.assign({}, base, overrides || {});
    if (overrides && overrides.scene) merged.scene = scene(overrides.scene);
    return merged;
  }

  // 툴바(모드바)는 숨긴다 — 모바일에서 44px 미만 버튼이 생기고, 읽는 사람에게 필요 없다.
  var CONFIG = {
    responsive: true,
    displayModeBar: false,
    displaylogo: false,
    scrollZoom: false
  };

  function plot(divId, traces, overrides) {
    var el = document.getElementById(divId);
    if (!el || !root.Plotly) return null;
    return root.Plotly.react(el, traces, layout(overrides), CONFIG);
  }

  /* ── 곡면 trace ────────────────────────────────────── */
  function surface(z, x, y, opts) {
    var o = opts || {};
    return {
      type: "surface",
      x: x, y: y, z: z,
      colorscale: o.colorscale || [
        [0, "#14454A"], [0.3, "#1E6F66"], [0.6, "#3ED9C6"],
        [0.85, "#F0A94B"], [1, "#FCE3BC"]
      ],
      showscale: !!o.showscale,
      opacity: o.opacity === undefined ? 0.92 : o.opacity,
      contours: {
        z: { show: !!o.contours, usecolormap: true, highlightcolor: THEME.ink, project: { z: !!o.project } }
      },
      hovertemplate: (o.name || "z") + ": %{z:.2f}<extra></extra>",
      name: o.name || "곡면"
    };
  }

  /* ── 공통 초기화 ───────────────────────────────────── */
  function init() {
    // 현재 페이지 표시
    var path = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav a");
    Array.prototype.forEach.call(links, function (a) {
      var href = a.getAttribute("href");
      if (href === path) a.setAttribute("aria-current", "page");
    });
    // 배포 연도
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  var Atlas = {
    THEME: THEME,
    reduceMotion: reduceMotion,
    num: num,
    pct: pct,
    sliders: sliders,
    val: val,
    plot: plot,
    layout: layout,
    scene: scene,
    surface: surface,
    init: init
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Atlas;
  else root.Atlas = Atlas;

  if (root.document) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})(typeof window !== "undefined" ? window : globalThis);
