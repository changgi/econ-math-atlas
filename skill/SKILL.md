---
name: econ-math-atlas
description: 3D 경제·수학 아틀라스(econ-math-atlas)에 실험실(3D 곡면 페이지)을 추가하거나 곡면·수식·슬라이더·표를 바꾸고, 페이지 하네스 또는 디자인 감사를 돌릴 때 쓴다. 효용·예산·생산·수요의 3D 시각화를 만들거나 고칠 때 이 절차를 따른다.
---

# econ-math-atlas 스킬

이 저장소의 계약은 하나다. **화면의 곡면과 숫자는 `assets/econmath.js` 의 함수에서만 나온다.**
페이지 안에서 식을 다시 쓰지 않는다. 그래야 그림이 틀렸을 때 수식 하나만 고치면 된다.

## 0. 절대 규칙

1. 새 수식은 `assets/econmath.js` 에 추가하고 `tests/econmath.test.mjs` 에 성질 테스트를 붙인다.
2. 페이지의 인라인 스크립트는 `EconMath` 와 `Atlas` 만 호출한다(plotly 옵션은 `Atlas.plot` 경유).
3. 외부 CDN 을 추가하지 않는다. 새 라이브러리가 필요하면 `vendor/` 에 고정한다.
4. 색·간격·글자 크기는 `assets/atlas.css` 변수만 쓴다.
5. 커밋 전에 `node --test tests/econmath.test.mjs` 와 `python scripts/check_pages.py` 가 통과해야 한다.

## 1. 새 실험실 추가 (10단계)

1. **경제학적 질문 한 문장** — "무엇을 흔들면 결론이 바뀌는가?" 예: "α+β 가 1을 넘으면 생산면이 어떻게 달라지는가".
2. **수식 정의** — `assets/econmath.js` 에 순수 함수로 추가한다. 입력은 숫자, 출력은 숫자(또는 작은 객체).
3. **성질 테스트** — 정답 값을 외우지 말고 성질을 쓴다(동차성, 예산 소진, 법선 평행, 단조성).
   `node --test tests/econmath.test.mjs` 로 확인.
4. **페이지 골격 복제** — 가장 가까운 기존 페이지를 복사하고 `<title>`, canonical, og:* 를 새 파일에 맞춘다.
5. **plotly trace** — `A.surface(grid.z, grid.x, grid.y, {...})` + 관심점 marker + 안내선.
   카메라는 `scene.camera.eye` 를 페이지마다 조금씩 달리해 같은 그림이 되지 않게 한다.
6. **컨트롤** — `<input type=range data-out="out-x" data-fmt="2">` + `A.sliders(document, draw)`.
7. **readout** — `dl.readout` 안의 `dd` 를 `draw()` 에서 갱신한다. 값은 `EconMath.fmt` 로.
8. **표·판정 문구** — 표도 `draw()` 에서 다시 만든다. 손으로 쓴 숫자를 남기지 않는다.
9. **네비게이션** — 6쪽 모두의 `.nav` 에 링크를 추가하고 `index.html` 카드도 갱신한다.
10. **하네스** — `python scripts/check_pages.py --only 새파일.html` → PASS, 이어서 전체.

## 2. 페이지 셸 체크리스트 (감사가 보는 것)

- `<html lang="ko">`, viewport, theme-color, favicon(data:image/svg+xml — 접두사 한 번)
- canonical + `og:image` **절대 URL** + `og:image:width/height` 1200×630 + `og:url`
- `<h1>` 정확히 1개, `h2`/`h3` 위계
- `<footer>` 3열: 소개 / 링크 5개 이상 / 출처·버전·연도 + ©
- 본문 16px 이상(감사는 `p, li, dd, td` 의 중앙값을 본다)
- 모든 버튼·슬라이더 44px 이상, `:focus-visible` 표시
- `transition: all` 금지, `prefers-reduced-motion` 에서 애니메이션 제거
- `html { overflow-x: clip }`, 표는 `overflow-x:auto` 컨테이너 안
- 스크립트는 모두 `defer`

## 3. 하네스 실행

```bash
node --test tests/econmath.test.mjs                    # 수식 16건
python scripts/check_pages.py --json reports/harness.json
python scripts/check_pages.py --shots snapshots        # 대표 화면 저장(느림)
```

실패 시 판단 순서:

| 증상 | 원인 후보 | 처치 |
| --- | --- | --- |
| `touch_targets` 실패 | plotly 모드바 버튼, 작은 링크 | `displayModeBar:false` 유지, 본문 인라인 링크만 예외 |
| `no_console_errors` 실패 | CDN 404, `EconMath` 미정의 | `vendor/` 경로·함수명 확인 |
| `plot_rendered` 실패 | 데이터에 NaN/null 만 있음 | 슬라이더 기본값에서 곡면이 실제로 그려지는지 |
| 390 넘침 | 표 `min-width`, 긴 수식 문자열 | 표는 `.tablewrap`, 수식은 `overflow-wrap` |
| 대비 실패 | `--ink-dim` 을 더 어둡게 바꿈 | 어두운 배경에서는 **밝게** 가야 대비가 오른다 |

## 4. 디자인 감사 (100점 기준)

`design-17-harness`(1920/390 실브라우저)와 `ui-craft-harness`(정적 규칙)를 함께 돌린다.
현재 6쪽 모두 100.0 A+ 이므로, **점수를 깎는 변경은 되돌린다**. 점수를 올리려고
새 폰트·라이브러리를 넣지 않는다(로딩이 늘면 60fps 가 먼저 죽는다).

## 5. 배포

- GitHub Pages: 저장소 루트 `main` 브랜치(`index.html` 이 루트에 있다).
- Vercel: 정적 파일만 `--prebuilt` 로 올린다(빌드 머신 0원). `vendor/` 포함, `tests/`·`scripts/` 제외.
- 배포 후 확인: `curl -I` 200, `python scripts/check_pages.py --only index.html`(로컬), 그리고
  라이브에서 design-17 감사 1회.
