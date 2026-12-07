# 변경 이력

## v1.0.0 — 2026-12-08 · 프로젝트화

2026-07-26 세션의 `경제·수학 3D 시각화 아틀라스`(독립 HTML 6개, Plotly CDN)를
디자인 시스템·수식 테스트·페이지 하네스를 갖춘 사이트로 다시 세웠다.

### 추가
- 허브 1쪽 + 실험실 5쪽: 무차별면·지복점·안장면 4종·생산면·수요면.
- `assets/econmath.js` — 모든 수식을 한 파일로 모음(브라우저 + Node 양용).
- `assets/atlas.css` / `assets/atlas.js` — 다크 계기판 디자인 시스템, plotly 설정·슬라이더·readout 공용 도구.
- `tests/econmath.test.mjs` — 수식 16건(예산 소진·MRS=가격비·사영 법선·코너해·규모수익·등량곡선·탄력성).
- `scripts/check_pages.py` — 페이지 하네스 A1~A6(콘솔 0·넘침 0·CDN 0·h1 1·3D 렌더·44px).
- `scripts/make_og.py` — 공유 카드 1200×630(matplotlib 셰이딩).
- `skill/SKILL.md` — 새 실험실 추가 절차 10단계.
- `snapshots/` — 1920/390 대표 화면.

### 수정 (회수본 대비)
- Plotly CDN → `vendor/plotly.min.js` 로컬 고정(외부 요청 0, 폐쇄망 동작).
- 페이지마다 흩어져 있던 인라인 식을 `EconMath` 로 통합 — 그림과 수치가 어긋날 수 없게.
- 지복점 페이지: 예산선을 곡면 위에 그려 관통하던 표현을 바닥 예산선 + 수선으로 바로잡음.
- 무차별면: 예산 밖 영역을 `null` 로 잘라 "살 수 있는 조합의 효용"만 그리도록 변경.
- plotly 모드바 숨김(모바일 44px 미만 버튼 제거).

### 검증
- design-17 100.0 A+ × 6쪽(로컬·라이브), P0 발행 게이트 OK
- UI Craft strict 100.0 A+ (6/6)
- 페이지 하네스 6/6 PASS · 노드 테스트 16/16 PASS
