/* index.js — 허브 카드의 미리보기 곡선.
 * 각 실험실의 함수를 축소해 그린 작은 SVG 다. 그림과 실험실이 같은 식을 쓴다.
 */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  function sparkline(fn, opts) {
    var o = opts || {};
    var w = 260, h = 92, pad = 6;
    var pts = [];
    var n = 60;
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1);
      var x = -1 + 2 * t;
      var y = fn(x);
      pts.push([pad + t * (w - 2 * pad), h - pad - ((y + 1) / 2) * (h - 2 * pad)]);
    }
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "preview");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("preserveAspectRatio", "none");

    var d = pts.map(function (p, i) {
      return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
    }).join(" ");
    var path = document.createElementNS(NS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", o.color || "#3ED9C6");
    path.setAttribute("stroke-width", o.width || "1.8");
    svg.appendChild(path);
    return svg;
  }

  var PREVIEWS = [
    /* 무차별면: 효용 수준 단면 */ function (x) { return 0.35 * Math.sin(x * 1.6) + x * 0.55; },
    /* 지복점: 위로 볼록한 산 */ function (x) { return 0.9 - 0.85 * x * x; },
    /* 안장면 */ function (x) { return 0.75 * x * x - 0.45; },
    /* 생산면: 오목 증가 */ function (x) { return -0.15 + 0.55 * Math.sqrt(Math.max(0.0001, x + 1)); },
    /* 수요면: 쌍곡 */ function (x) { return 0.75 / (0.45 + Math.abs(x)) - 0.6; }
  ];

  function init() {
    var cards = document.querySelectorAll(".card");
    var idx = 0;
    Array.prototype.forEach.call(cards, function (card) {
      var go = card.querySelector(".go");
      if (!go || !/^(indifference|bliss|hyperbolic|goods|demand)\.html$/.test(go.getAttribute("href"))) return;
      var svg = sparkline(PREVIEWS[idx % PREVIEWS.length], {
        color: idx % 2 ? "#F0A94B" : "#3ED9C6"
      });
      var title = card.querySelector("h3");
      if (title && title.nextSibling) card.insertBefore(svg, title.nextSibling);
      else card.insertBefore(svg, card.firstChild);
      idx++;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
