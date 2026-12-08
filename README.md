# 3D 경제·수학 아틀라스 · econ-math-atlas

**교과서의 곡선을 곡면으로 되돌린다.** 효용·예산·생산·수요의 함수를 3차원에서 직접 돌려 보고,
슬라이더로 모수를 흔들어 결론이 어디서 바뀌는지 확인하는 교육용 아틀라스입니다.

- 라이브: <https://changgi.github.io/econ-math-atlas/> (GitHub Pages)
- 미러: <https://econ-math-atlas.vercel.app/> (Vercel 무과금 prebuilt)
- 다섯 실험실 + 허브 = 6쪽 · design-17 **100.0 A+**(6/6) · UI Craft strict **100.0 A+**
- 1920/390 가로 넘침 **0px** · 콘솔 오류 **0** · 외부 CDN 요청 **0**

| 실험실 | 무엇을 만지나 | 수식 |
| --- | --- | --- |
| `indifference.html` | 효용 곡면 위의 최적점·예산 벽 | `U = x^a·y^(1−a)`, `px·x + py·y = m` |
| `bliss.html` | 지복점과 예산선 사영(수선) | `U = c − (x−a)² − (y−b)²` |
| `hyperbolic.html` | 안장·그릇·쌍곡·원숭이안장 4종 | `x²−y²`, `x²+y²`, `xy`, `x³−3xy²` |
| `goods.html` | 생산면과 등량곡선·규모수익 | `Q = A·K^α·L^β` |
| `demand.html` | 수요 쌍곡면과 상수 탄력성 | `x* = a·m/p`, `ε_p = −1` |

## 1. 이 저장소의 원칙

1. **곡면의 식과 화면의 숫자는 같은 파일에서 온다.** `assets/econmath.js` 하나뿐입니다.
   페이지 스크립트는 그 함수를 호출하고, 테스트는 그 함수를 검증합니다.
2. **외부 CDN 을 쓰지 않는다.** Plotly 2.27.0 을 `vendor/` 에 고정해 두었습니다.
   네트워크가 막힌 교실·폐쇄망에서도 그대로 뜨고, 콘솔에 CDN 오류가 남지 않습니다.
3. **수치는 손으로 쓰지 않는다.** 표·판정 문구·상태(내부해/모서리 해)는 모두 실시간 계산입니다.
4. **모바일이 먼저다.** 390px 에서 가로 스크롤이 생기면 그 변경은 되돌립니다.

## 2. 구조

```
econ-math-atlas/
├── index.html               # 허브 — 실험실 카드 5 + 미리보기 곡선(SVG)
├── indifference.html        # 실험실 01
├── bliss.html               # 실험실 02
├── hyperbolic.html          # 실험실 03 (곡면 4종 전환)
├── goods.html               # 실험실 04
├── demand.html              # 실험실 05 (3D + 2D 곡선)
├── assets/
│   ├── atlas.css            # 디자인 시스템(색·타이포·계기판·푸터)
│   ├── atlas.js             # plotly 설정·슬라이더·readout 공용 도구
│   ├── econmath.js          # 모든 수식 (브라우저 + Node 양용)
│   └── index.js             # 허브 미리보기 곡선
├── vendor/plotly.min.js     # 시각화 엔진 로컬 사본 (MIT)
├── scripts/
│   ├── check_pages.py       # 페이지 하네스 A1~A6 (Playwright)
│   └── make_og.py           # 공유 카드 1200×630
├── tests/econmath.test.mjs  # 수식 테스트 16건 (node --test)
├── skill/SKILL.md           # 새 실험실을 추가하는 절차
├── snapshots/               # 1920/390 대표 화면
└── og.png
```

## 3. 실행

```bash
# 그냥 열기(파일 직접 열기도 동작한다 — CDN 이 없기 때문)
python3 -m http.server 8080      # http://localhost:8080

# 수식 테스트
node --test tests/econmath.test.mjs

# 페이지 하네스 (Playwright 필요)
pip install playwright && python -m playwright install chromium
python scripts/check_pages.py --json reports/harness.json
```

## 4. 하네스가 보는 것

| 게이트 | 조건 |
| --- | --- |
| A1 로드 | HTTP 200 · 외부 CDN 요청 0 |
| A2 콘솔 | 콘솔 오류 0 · 페이지 예외 0 |
| A3 레이아웃 | 1920·390 가로 넘침 ≤ 1px |
| A4 구조 | `<h1>` 1개 · `<footer>` · viewport · canonical · og:image |
| A5 렌더 | 3D 페이지는 `.js-plotly-plot` + `<canvas>` 가 실제로 존재 |
| A6 터치 | 390px 상호작용 요소 44px 미만 0 (본문 인라인 링크는 WCAG 예외) |

현재 결과: **6/6 페이지 통과**. 디자인 감사(design-17)는 6쪽 모두 100.0 A+,
UI Craft(strict)는 100.0 A+ 입니다.

## 5. 수식 테스트가 고정한 것

`tests/econmath.test.mjs` 는 그림이 아니라 **경제학의 성질**을 검사합니다.

- Cobb-Douglas 최적점은 예산을 모두 쓰고, MRS 가 가격비와 같다
- 지출 비중이 a : (1−a) 로 고정된다 → 가격탄력성 −1, 소득탄력성 +1
- 지복점 사영점은 예산선 위에 있고, (a,b)→사영점 벡터는 예산선 법선과 평행하다
- 사영점이 축을 벗어나면 코너해 `(m/px, 0)` 로 잘린다
- 생산함수는 `α+β` 에 따라 규모수익이 갈리고, 등량곡선 위의 점은 같은 생산량을 낸다
- 안장면은 원점에서 방향에 따라 부호가 갈린다

## 6. 스킬

`skill/SKILL.md` — 새 실험실을 추가하거나 곡면을 바꿀 때의 절차(수식 → 테스트 → 페이지 → 하네스 → 배포).

## 7. 출처

- 시각화: [Plotly.js](https://plotly.com/javascript/) 2.27.0 (MIT, 로컬 사본)
- 수식·코드·글: 송창기 · MIT
- 원형: 2026-07-26 세션의 3D 시각화 6종(`경제·수학 3D 시각화 아틀라스`)을 디자인 시스템과
  수식 테스트, 페이지 하네스를 갖춘 프로젝트로 다시 세운 것입니다.

## 8. 라이선스

MIT (`LICENSE`). 교재·강의에서 자유롭게 쓰되, 화면 수치를 인용할 때는
`assets/econmath.js` 의 함수와 설정(모수)을 함께 적어 주세요.

<!-- handoff:start -->
## 이어서 분석 — 제품군 연계 (`hub-nav` · `?q=` · `?inspect=`)

이 사이트는 `hub/hub-nav.js`(제품군 **G4**)를 쓰고, 아래 형제 도구로 맥락을 넘긴다.
수요·탄력성 곡면 → 미분양 수요 · 지역 사업.

| 도구 | 주소 | 넘기는 값 |
|---|---|---|
| unsold-housing-analyzer | https://changgi.github.io/unsold-housing-analyzer/ | `-` |
| regional-balance-finder | https://regional-balance-finder.archives.ai.kr/ | `-` |

받는 쪽 규칙은 같다 — `?q=<문구>`는 120자로 자르고 제어문자를 지운 뒤 화면에는 `textContent`로만 넣는다.
검색·필터가 있는 도구는 그 문구로 바로 좁히고, 없으면 「이어받은 질의」로만 남긴다.
`?inspect=<값>`은 그 도구의 특정 구역·샘플·실험실을 바로 연다.
<!-- handoff:end -->
