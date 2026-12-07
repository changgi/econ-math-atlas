#!/usr/bin/env python3
"""페이지 품질 하네스 — 3D 아틀라스의 모든 페이지를 실브라우저로 검사한다.

무엇을 보는가 (게이트)
  A1 로드       HTTP 200, 외부 CDN 요청 0
  A2 콘솔       콘솔 오류 0 · 페이지 예외 0
  A3 레이아웃   1920·390 가로 넘침 0px
  A4 구조       <h1> 정확히 1개, <footer>, viewport, canonical, og:image
  A5 렌더       3D 페이지는 Plotly 그래프(.js-plotly-plot)가 실제로 그려졌는가
  A6 터치       390px 상호작용 요소 중 44px 미만 0

사용
  python scripts/check_pages.py                 # 전체
  python scripts/check_pages.py --only goods.html
  python scripts/check_pages.py --shots snapshots

Playwright 가 필요하다: pip install playwright && python -m playwright install chromium
"""
from __future__ import annotations

import argparse
import functools
import http.server
import json
import socket
import socketserver
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index.html", "indifference.html", "bliss.html", "hyperbolic.html",
         "goods.html", "demand.html"]
PLOT_PAGES = [p for p in PAGES if p != "index.html"]


def serve(directory: Path):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(("127.0.0.1", 0),
                                 functools.partial(Quiet, directory=str(directory)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]


def ensure_libs():
    import os
    import platform

    if platform.system() != "Linux":
        return
    cands = [Path("/workspace/.libs/chromium"), Path.home() / "pwlibs", ROOT / "pwlibs"]
    try:
        cands.append(ROOT.parents[2] / ".libs/chromium")
    except IndexError:
        pass
    for cand in cands:
        if Path(cand).is_dir():
            cur = os.environ.get("LD_LIBRARY_PATH", "")
            if str(cand) not in cur:
                os.environ["LD_LIBRARY_PATH"] = f"{cand}:{cur}".strip(":")


def measure(page, url: str, width: int, height: int) -> dict:
    page.set_viewport_size({"width": width, "height": height})
    errors, external = [], []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: external.append(r.url)
            if not r.url.startswith("http://127.0.0.1") and not r.url.startswith("data:") else None)
    page.goto(url, wait_until="load")
    page.wait_for_timeout(1800)
    data = page.evaluate(
        """() => {
          const de = document.documentElement;
          const info = {
            scrollW: de.scrollWidth, innerW: window.innerWidth,
            h1: document.querySelectorAll('h1').length,
            footer: !!document.querySelector('footer'),
            viewport: !!document.querySelector('meta[name=viewport]'),
            canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
            og: (document.querySelector('meta[property="og:image"]')||{}).content || '',
            plots: document.querySelectorAll('.js-plotly-plot').length,
            canvases: document.querySelectorAll('canvas').length,
            small: []
          };
          const els = document.querySelectorAll('a, button, input, select, [role=button]');
          els.forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) return;
            // 본문 속 인라인 링크는 WCAG 2.2 타깃 크기 예외(문장 흐름 안의 링크)라 제외한다
            if (el.tagName === 'A' && el.closest('p, li')) return;
            if (r.height < 44 || r.width < 24) info.small.push({t: (el.textContent||el.id||'').trim().slice(0,24), w: Math.round(r.width), h: Math.round(r.height)});
          });
          return info;
        }"""
    )
    data["overflow"] = max(0, data["scrollW"] - data["innerW"])
    data["errors"] = [e for e in errors if "favicon" not in e][:6]
    data["externalCount"] = len(external)
    data["external"] = sorted(set(external))[:5]
    return data


def main(argv=None):
    ap = argparse.ArgumentParser(description="3D 아틀라스 페이지 하네스")
    ap.add_argument("--only", default="", help="쉼표로 구분한 페이지만")
    ap.add_argument("--shots", default="", help="스크린샷을 저장할 폴더")
    ap.add_argument("--json", default="", help="결과 JSON 경로")
    args = ap.parse_args(argv)

    ensure_libs()
    sem = socket.socket()
    try:
        sem.bind(("127.0.0.1", 0))
    finally:
        sem.close()

    from playwright.sync_api import sync_playwright

    pages = [p for p in PAGES if not args.only or p in args.only.split(",")]
    srv, port = serve(ROOT)
    results, failed = [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for name in pages:
                page = browser.new_page(viewport={"width": 1920, "height": 1080})
                url = f"http://127.0.0.1:{port}/{name}"
                d = measure(page, url, 1920, 1080)
                m = measure(page, url, 390, 844)
                checks = {
                    "h1_single": d["h1"] == 1,
                    "footer": d["footer"],
                    "viewport": d["viewport"],
                    "canonical": d["canonical"].startswith("https://"),
                    "og_image": d["og"].startswith("https://"),
                    "no_console_errors": not d["errors"] and not m["errors"],
                    "no_overflow_1920": d["overflow"] <= 1,
                    "no_overflow_390": m["overflow"] <= 1,
                    "no_external_cdn": d["externalCount"] == 0 and m["externalCount"] == 0,
                    "touch_targets": len(m["small"]) == 0,
                }
                if name in PLOT_PAGES:
                    checks["plot_rendered"] = d["plots"] >= 1 and d["canvases"] >= 1
                if args.shots:
                    out = ROOT / args.shots
                    out.mkdir(parents=True, exist_ok=True)
                    try:
                        page.set_viewport_size({"width": 1920, "height": 1080})
                        page.goto(url, wait_until="load")
                        page.wait_for_timeout(1400)
                        page.screenshot(path=str(out / f"{Path(name).stem}-1920.png"),
                                        full_page=False, timeout=15000)
                        page.set_viewport_size({"width": 390, "height": 844})
                        page.goto(url, wait_until="load")
                        page.wait_for_timeout(1400)
                        page.screenshot(path=str(out / f"{Path(name).stem}-390.png"),
                                        full_page=False, timeout=15000)
                    except Exception as exc:  # 스크린샷은 게이트가 아니다
                        print(f"  (스크린샷 생략: {name} — {exc.__class__.__name__})")
                ok = all(checks.values())
                if not ok:
                    failed.append(name)
                results.append({"page": name, "ok": ok, "checks": checks,
                                "overflow1920": d["overflow"], "overflow390": m["overflow"],
                                "errors": d["errors"] + m["errors"],
                                "small": m["small"][:4], "plots": d["plots"],
                                "external": d["external"]})
                page.close()
            browser.close()
    finally:
        srv.shutdown()

    print("\n=== 3D 아틀라스 페이지 하네스 ===")
    for r in results:
        mark = "PASS" if r["ok"] else "FAIL"
        bad = [k for k, v in r["checks"].items() if not v]
        print(f"[{mark}] {r['page']:<20} 3D plot {r['plots']} · "
              f"넘침 {r['overflow1920']}/{r['overflow390']}px"
              + (f" · 실패 {bad}" if bad else ""))
        for e in r["errors"]:
            print(f"       ! {e[:120]}")
        for s in r["small"]:
            print(f"       · 작은 타깃 {s['w']}×{s['h']} “{s['t']}”")

    report = {"pages": results, "ok": not failed, "failed": failed}
    if args.json:
        out = ROOT / args.json
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"\n리포트: {out.relative_to(ROOT)}")
    print(f"\n결과: {len(results) - len(failed)}/{len(results)} 페이지 통과")
    return 0 if not failed else 1


if __name__ == "__main__":
    raise SystemExit(main())
