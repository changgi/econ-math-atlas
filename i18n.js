/*!
 * KO/EN bilingual switch — dictionary overlay, zero network requests. (v3)
 *
 *   <script src="i18n.js" data-theme="light" data-slot=".topbar__inner" defer></script>
 *
 * Language choice, in order:
 *   1) ?lang=ko|en
 *   2) localStorage pick of a manual toggle
 *   3) automatic: Asia/Seoul timezone or a Korean browser locale -> ko, otherwise en
 * Writes <html lang="en" data-lang="en"> so hub-nav.js follows.
 * The KO/EN control sits in the page header (data-slot) and falls back to a fixed pill.
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 */
(function () {
  'use strict';

  var DICT = {
")가 같아지는 자리에서 곡면이 예산선에 접합니다.": ") are equal — there the surface touches the budget line.",
")으로 매번 다시 계산합니다.": ") every time.",
". α+β 가 1을 넘으면 규모수익 체증, 아래면 체감. 슬라이더로 그 경계를 직접 넘겨 봅니다.": ". Above 1 the returns increase, below 1 they decrease. Push across that boundary with the slider.",
"01 — 실험실": "01 — Labs",
"02 — 네 곡면": "02 — Four surfaces",
"02 — 등량곡선": "02 — Isoquants",
"02 — 사영의 기하": "02 — Geometry of projection",
"02 — 왜 접하는가": "02 — Why it touches",
"02 — 읽는 법": "02 — How to read it",
"02 — 탄력성": "02 — Elasticity",
"0바이트 분석기": "Zero-byte analyzer",
"16건으로 검사합니다 — 최적점이 예산을 모두 쓰는지, MRS 가 가격비와 같은지, 생산함수가 규모수익을 따르는지, 사영점이 예산선 위에 있는지. 화면을 고치기 전에 수식 시험이 먼저 통과해야 합니다.": "16 tests — does the optimum spend the whole budget, does MRS equal the price ratio, does the production function follow returns to scale, does the projection sit on the budget line. The formula tests must pass before the screen is touched.",
"1920 / 390 실브라우저 검증": "Verified in a real browser at 1920 / 390",
"2026 · 송창기": "2026 · Song Chang-gi",
"2D 무차별곡선은 효용 수준 하나를 잘라 본 단면입니다. 곡면으로 보면 단면이 여러 장 겹쳐 있고, 예산이라는 평면이 그것을 가로지르는 모습이 보입니다.": "A 2D indifference curve is one slice through a single utility level. Seen as a surface, many slices are stacked and the budget plane cuts across them.",
"3D 경제·수학": "3D Economics & Mathematics",
"3D 경제·수학 아틀라스": "3D Economics & Mathematics Atlas",
"Cobb-Douglas 수요는": "Cobb-Douglas demand is",
"GitHub 저장소": "GitHub repository",
"Interactive 3D · Economics & Mathematics": "Interactive 3D · Economics & Mathematics",
"K 를 1.1 로 줄이면 같은 생산량": "Cut K to 1.1 to keep the same output",
"K 를 6.4 로 줄이면 같은 생산량": "Cut K to 6.4 to keep the same output",
"K·L 조합 비용(가격 1)": "Cost of the K·L bundle (price 1)",
"MRS / 가격비": "MRS / price ratio",
"Plotly 로컬 사본 · 외부 CDN 0": "Local Plotly copy · zero external CDN",
"a (x 좌표)": "a (x coordinate)",
"a 는 소득 중 x 에 쓰는 몫입니다. 0.5 면 균등, 0.8 이면 x 중심.": "a is the share of income spent on x. 0.5 is even; 0.8 leans toward x.",
"a 를 바꿀 때 최적점 (현재 가격·소득 기준)": "Optimum as a changes (current price and income)",
"a(선호의 무게), 가격, 소득을 바꾸면 최적점이 움직입니다. 슬라이더는 그 움직임을 손으로 확인하는 장치입니다.": "Change a (the preference weight), the price or income and the optimum moves. The sliders are how you feel that movement by hand.",
"b (y 좌표)": "b (y coordinate)",
"det H < 0 → 원점은 안장. 어떤 방향은 오르고 어떤 방향은 내려갑니다.": "det H < 0 → a saddle at the origin: up in one direction, down in another.",
"x 지출": "x spending",
"x 지출 비중": "x budget share",
"x 지출 비중이 a 와 정확히 같아지는 것은 Cobb-Douglas 효용의 성질입니다. 슬라이더로 a 를 0.7 로 올리면 x 지출이 소득의 70%가 되고, 곡면 위 최적점은 x 축 쪽으로 기웁니다. 이 표는 화면의 수식(": "The x budget share equalling a is a property of Cobb-Douglas utility. Raise a to 0.7 with the slider and x spending becomes 70% of income, while the optimum on the surface leans toward the x axis. This table recomputes with the page's own function (",
"x*(p, m) = a·m/p": "x*(p, m) = a·m/p",
"x*(p, m) = a·m/p 는 가격–소득 평면 위의 쌍곡면입니다. 가격을 두 배로 하면 수요가 정확히 절반이 되는 이유를 곡면으로.": "x*(p, m) = a·m/p is a hyperbolic surface over the price–income plane. See in surface form why doubling the price exactly halves demand.",
"x²−y² 계열 네 곡면": "Four surfaces in the x²−y² family",
"y = m. 최적점은 언제나 예산선 위에 있습니다. 덜 쓰면 더 살 수 있기 때문입니다.": "y = m. The optimum always lies on the budget line, because spending less would buy more.",
"y 지출": "y spending",
"가격 p": "Price p",
"가격 변화에 따른 수요 (현재 a·m)": "Demand against price (current a·m)",
"가격과 소득에 따른 수요를 보여 주는 3D 쌍곡면": "3D hyperbolic surface of demand against price and income",
"가격에 따른 수요곡선": "Demand curve against price",
"가격을 두 배로 하면 수요는 15.00 — 정확히 절반입니다. 지출 비중은 50% 로 변하지 않습니다.": "Double the price and demand becomes 15.00 — exactly half. The budget share stays at 50%.",
"가격을 바꿀 때": "When price changes",
"가격이 두 배면 수요는 절반": "Double the price, halve the demand",
"가격탄력성": "Price elasticity",
"가장 좋은 점(bliss point)이 예산으로 살 수 없는 곳에 있으면, 최선은 예산선 위 가장 가까운 점입니다. 사영의 기하를 3D 로.": "When the best point (bliss point) is unaffordable, the best you can do is the closest point on the budget line. The geometry of projection, in 3D.",
"같은 생산량을 만드는 조합": "Combinations that produce the same output",
"같은 자리, 다른 운명": "Same point, different fates",
"거리": "Distance",
"검증.": "Verification.",
"격자 해상도": "Grid resolution",
"경계해": "Corner solution",
"경제·수학 아틀라스": "Economics & Mathematics Atlas",
"경제학 교과서의 곡선은 대부분 2차원 그림으로 배웁니다. 하지만 효용은 두 재화의 함수이고, 생산은 자본과 노동의 함수입니다. 여기서는 그 함수를 돌려 보고, 기울이고, 슬라이더로 흔들어 무엇이 결론을 바꾸는지 확인합니다.": "Textbooks teach most economic curves as two-dimensional drawings. But utility is a function of two goods, and production is a function of capital and labour. Here you rotate that function, tilt it and shake it with sliders to see what actually changes the answer.",
"경제학에서.": "In economics.",
"곡면": "Surface",
"곡면 5개 · 실험실 5개": "5 surfaces · 5 labs",
"곡면 = 살 수 있는 조합의 효용 · 벽 = 예산 · 봉우리 = 최적 소비": "Surface = utility of affordable bundles · wall = budget · peak = best consumption",
"곡면 = 생산함수 · 바닥 곡선 = 등량곡선": "Surface = production function · floor curve = isoquants",
"곡면 = 수요 x*(가격, 소득) · 단면 = 수요곡선": "Surface = demand x*(price, income) · slice = demand curve",
"곡면 선택": "Surface",
"곡면 실험실에서 이어가기": "Continue in the surface labs",
"곡면 위에 예산선을 얹고, 최적 소비점이 어디에 닿는지 봅니다. a 를 움직이면 최적점이 곡면을 타고 미끄러집니다.": "Lay the budget line onto the surface and watch where the optimal bundle lands. Move a and the optimum slides along the surface.",
"곡면 위에서 무슨 일이 일어나는가": "What happens on the surface",
"곡면과 곡선.": "Surface and curve.",
"곡면과 예산이 만나는 한 점": "The point where surface and budget meet",
"관찰 조건": "View condition",
"규모수익": "Returns to scale",
"규모수익을 넘겨 보세요.": "Push past the boundary of returns to scale.",
"규모수익을 넘겨 보세요. β 를 올려 α+β 를 1 위로 만들면 같은 비율의 투입 증가가 더 큰 산출을 냅니다. 곡면이 위로 볼록해지는 것이 아니라 높이의 증가율이 커지는 것이므로, 수치 판정(α+β)과 곡면을 함께 봐야 합니다.": "Push past the boundary. Raise β so that α+β passes 1 and the same proportional increase in inputs yields more output. The surface does not turn convex — the rate of increase in height grows — so read the numeric verdict (α+β) together with the surface.",
"규모수익의 경계": "The boundary of returns to scale",
"그릇면": "Bowl surface",
"그릇면 x²+y²": "Bowl x²+y²",
"극소 (det H > 0)": "Minimum (det H > 0)",
"기록물 무결성 검사": "Records integrity check",
"기울기가 같다": "Equal slopes",
"내부": "Interior",
"내부해": "Interior solution",
"내부해: 수선의 발이 예산선 안쪽에 떨어집니다. 이 점에서 무차별곡선이 예산선에 접합니다.": "Interior solution: the perpendicular foot lands inside the budget line, where the indifference curve touches it.",
"노동 탄력성 β": "Labour elasticity β",
"높이 배율": "Height scale",
"높이의 증가율이 커지는 것": "the rate of increase in height grows",
"다섯 개의 곡면": "Five surfaces",
"돌려 보고, 기울이고, 슬라이더로 흔들어": "rotate it, tilt it and shake it with sliders",
"동심원": "Concentric rings",
"두 조건이 한 점을 정한다": "Two conditions fix one point",
"등고선": "Contours",
"등량곡선": "Isoquant",
"등량곡선 Q=6.0": "Isoquant Q=6.0",
"등량곡선은 생산면을 수평으로 자른 단면을 바닥에 비춘 것입니다. 곡선 위 어느 점에서도 생산량이 같으므로, 기업은 이 곡선을 따라 자본과 노동을 바꿔 쓸 수 있습니다. 그 교환비가 기술적 한계대체율(MRTS)입니다.": "An isoquant is the shadow on the floor of a horizontal slice of the production surface. Output is equal at every point on it, so a firm can trade capital for labour along the curve. That exchange rate is the marginal rate of technical substitution (MRTS).",
"만질 수 있는 곡면": "Surfaces you can hold",
"모든 수치는 같은 수식 파일에서": "Every figure comes from the same function file",
"모서리 해": "Corner solution",
"모서리 해: 수선의 발이": "Corner solution: the perpendicular foot leaves ",
"모수": "Parameters",
"모수가 결론을 바꾼다": "Parameters change the answer",
"목표 생산량 Q": "Target output Q",
"목표 생산량별 등량곡선 (L = 5 기준 필요한 K)": "Isoquants by target output (K required at L = 5)",
"무엇이 결론을 바꾸는지 확인합니다.": "to see what changes the answer.",
"무차별곡선은 효용 곡면을 수평으로 자른 단면입니다.": "An indifference curve is a horizontal slice of the utility surface.",
"무차별곡선은 효용 곡면을 수평으로 자른 단면입니다. 곡면 전체를 세우고 예산선을 바닥에 얹으면, 최적점이": "An indifference curve is a horizontal slice of the utility surface. Stand the whole surface up and lay the budget line on the floor, and you see that the optimum",
"무차별곡선의 기울기(MRS)와 예산선의 기울기(p": "The slope of the indifference curve (MRS) and the slope of the budget line (p",
"무차별면": "Indifference surface",
"무차별면과 예산면": "Indifference surface and budget plane",
"미분양 분석 스튜디오": "Unsold housing studio",
"밖으로 나가 예산선 끝에서 멈춥니다.": " and stops at the end of the budget line.",
"반도체 대시보드": "Semiconductor dashboard",
"버전:": "Version:",
"본문으로 건너뛰기": "Skip to content",
"봉우리 = 지복점 · 바닥 점 = 예산 위 최선 지복점은 예산 밖": "Peak = bliss point · floor point = best affordable  ·  the bliss point lies outside the budget",
"사영": "Projection",
"사영점의 y 가 음수로 계산되면 살 수 있는 최선은": "If the projection's y comes out negative, the best affordable point is",
"살 수 없는 최선": "The unaffordable best",
"상수 탄력성이라는 특별함": "The special case of constant elasticity",
"상태": "Status",
"생산 기술": "Production technology",
"생산면": "Production surface",
"생산면과 등량곡선": "Production surface and isoquants",
"생산함수 곡면과 등량곡선, 목표 생산량 선을 보여 주는 3D 그래프": "3D chart of the production function, its isoquants and the target output line",
"생산함수·비용함수의 2계 조건, 위험–수익 평면의 효용 곡면, 게임의 균형 안정성 모두 이 판정을 씁니다. 안장점은 \"한쪽으로는 좋아지고 다른 쪽으로는 나빠지는\" 상태이므로, 최적화에서는 극값이 아니라": "Second-order conditions for production and cost functions, utility surfaces on the risk–return plane and the stability of game equilibria all use this test. A saddle improves in one direction and worsens in another, so in optimisation it is not an extremum but",
"선택한 곡면과 그 등고선을 보여 주는 3D 그래프": "3D chart of the selected surface and its contours",
"선호의 무게 a": "Weight on x, a",
"선호의 정점": "Peak of preference",
"선호의 정점이 예산 밖에 있으면 어떻게 될까요. 가장 좋은 점은 살 수 없고, 대신": "What if the peak of preference lies outside the budget? The best point is unaffordable, so instead",
"설명 읽기": "Read the explanation",
"설문 다지표 분석": "Survey metrics",
"세 가지만 기억하면 나머지는 그림이 설명합니다. 높이가 효용(또는 생산량)이고, 바닥의 선이 예산(또는 등량선)이며, 최적점은 두 조건이 만나는 자리입니다.": "Three things are enough; the picture explains the rest. Height is utility (or output), the line on the floor is the budget (or an isoquant), and the optimum is where the two conditions meet.",
"세 갈래 직선이 만나는 점": "Where three lines meet",
"소득 m": "Income m",
"소득 중 x 몫 a": "Share of income on x, a",
"소득을 바꿀 때 (현재 선호·가격)": "When income changes (current preference, price)",
"소득탄력성": "Income elasticity",
"송창기 · 기록관리 × AI": "Song Chang-gi · records × AI",
"수선의 발이 축을 벗어나면": "When the perpendicular foot leaves the axis",
"수요 x*": "Demand x*",
"수요면": "Demand surface",
"수요면과 탄력성": "Demand surface and elasticity",
"수직으로 내리면 답이 된다": "Drop a perpendicular and the answer appears",
"수치는 수식 파일에서 실시간 계산 · 외부 추적 스크립트 0": "Figures computed live from the formula file · zero external trackers",
"시각화: Plotly.js 2.27.0 (MIT, 로컬 사본)": "Visualisation: Plotly.js 2.27.0 (MIT, local copy)",
"실험실": "Labs",
"실험실 01 · 효용": "Lab 01 · Utility",
"실험실 02 · 선호": "Lab 02 · Preference",
"실험실 03 · 곡면": "Lab 03 · Surfaces",
"실험실 04 · 생산": "Lab 04 · Production",
"실험실 05 · 수요": "Lab 05 · Demand",
"쌍곡 xy": "Hyperbolic xy",
"쌍곡면": "Hyperbolic surface",
"쌍곡선": "Hyperbola",
"아틀라스": "Atlas",
"안장 (det H < 0)": "Saddle (det H < 0)",
"안장 (축을 45° 돌린 형태)": "Saddle (axis rotated 45°)",
"안장면": "Saddle surface",
"안장면 x²−y²": "Saddle x²−y²",
"안장면 네 가지": "Four saddle surfaces",
"안장면·그릇면·쌍곡포물면·원숭이안장. 같은 2차 형식에서 출발해 임계점의 성격이 어떻게 갈리는지 봅니다.": "Saddle, bowl, hyperbolic paraboloid and monkey saddle. Starting from the same quadratic form, see how the nature of the critical point splits.",
"업무 영어 단어장": "Work English vocabulary",
"여기서는 그 함수를": "here",
"열기": "Open",
"예산": "Budget",
"예산 위 최선": "Best affordable point",
"예산 위 최선 (바닥)": "Best affordable point (floor)",
"예산 위 효용의 봉우리": "The peak of utility on the budget",
"예산선 (바닥)": "Budget line (floor)",
"예산선 위에서 그 점에 가장 가까운 곳": "the closest point to it on the budget line",
"예산선은 평면 위의 직선입니다.": "The budget line is a straight line on the plane.",
"예산선은 평면 위의 직선입니다. 지복점에서 그 직선에 수선을 내리면 발이 최근접점이 됩니다. 원형 효용은 거리가 가까울수록 효용이 높으므로, 거리를 최소화하는 점이 효용을 최대화하는 점과 같습니다.": "The budget line is a straight line on the plane. Drop a perpendicular from the bliss point and its foot is the nearest affordable point. Circular utility rises as distance falls, so minimising distance maximises utility.",
"예산을 다 쓴다": "Spend the whole budget",
"왜 3D 인가": "Why 3D",
"왼쪽 위에서 시점을 돌리고, 오른쪽 슬라이더로 모수를 바꿉니다. 곡면은": "Drag in the top-left to rotate the view, and use the sliders on the right to change parameters. Each surface is drawn from",
"원숭이안장": "Monkey saddle",
"원점 (임계점)": "Origin (critical point)",
"원점 판정": "Verdict at the origin",
"원점에서 기울기가 0인 곡면은 여러 가지입니다. 위로 솟는 그릇, 한쪽은 오르고 한쪽은 내려가는 안장, 네 방향이 엇갈리는 원숭이안장. 헤시안 행렬식의 부호 하나가 이들을 구분합니다.": "Many surfaces have zero slope at the origin: a bowl rising in every direction, a saddle rising one way and falling another, a monkey saddle where four directions cross. A single sign — the Hessian determinant — tells them apart.",
"원점의 성격": "Nature of the origin",
"원형 효용 곡면과 지복점, 예산선 위 최근접점을 보여 주는 3D 그래프": "3D chart of the circular utility surface, the bliss point and the nearest affordable point",
"위의 3D 곡면은 가격과 소득을 동시에 바꿀 때 수요가 어떻게 변하는지 보여 주고, 아래 2D 곡선은 소득을 고정한 단면입니다. 같은 함수의 두 시점입니다.": "The 3D surface above shows how demand moves when price and income change together; the 2D curve below is a slice with income held fixed. Two views of the same function.",
"의 함수 하나에서 나옵니다.": " — one function.",
"이 기술로는 L=5 만으로 만들 수 없음": "This technology cannot reach the target with L = 5 alone",
"이 되고, 그 단면이 우리가 아는 수요곡선입니다.": ", and that slice is the demand curve we know.",
"이 사이트의 수식은": "The formulas on this site are checked by",
"이 최선이 됩니다. 사영(projection)이라는 초등 기하가 소비 선택의 답이 됩니다.": " becomes the best you can do. An elementary geometry — projection — turns out to be the answer to consumer choice.",
"이고, 무차별곡선이 예산선에 접하지 않습니다. 슬라이더로 a 를 오른쪽 끝까지 밀면 이 상태를 볼 수 있습니다.": ", and the indifference curve does not touch the budget line. Push a to the far right with the slider to see this state.",
"이라는 것이 눈에 보입니다.": " — and there it is, visible.",
"이므로, 수치 판정(α+β)과 곡면을 함께 봐야 합니다.": ", so read the numeric verdict (α+β) together with the surface.",
"이어서 분석": "Continue analysis",
"인지 알려 줍니다.": ".",
"일반 수요곡선은 구간마다 탄력성이 다릅니다. Cobb-Douglas 는 다릅니다. 가격이 어디에 있든, 소득이 얼마든": "An ordinary demand curve has different elasticities in different ranges. Cobb-Douglas does not. Wherever the price sits and whatever the income,",
"읽는 법.": "How to read it.",
"읽을거리": "Further reading",
"임계점은 어떻게 갈리는가": "How critical points split",
"입니다. 소득에 비례하고 가격에 반비례합니다. 가격–소득 평면 위에 이 함수를 세우면": ". It rises with income and falls with price. Stand that function on the price–income plane and it becomes",
"입니다. 이때는 접점이 아니라": ". Here it is not a tangency but",
"입니다. 지출 비중이 고정되기 때문입니다.": ". The budget share is fixed.",
"자본 탄력성 α": "Capital elasticity α",
"자본과 노동을 두 배로 늘리면 생산량은 몇 배가 될까요. α+β 가 1이면 두 배, 1보다 크면 두 배 이상, 작으면 두 배 미만입니다. 곡면의 모양이 그 답을 보여 줍니다.": "Double capital and labour — how many times does output grow? With α+β equal to 1 it doubles, above 1 it more than doubles, below 1 it less than doubles. The shape of the surface shows the answer.",
"전 구간 대비": "Across the range",
"접조건 성립: 무차별곡선의 기울기(MRS)와 가격비가 같습니다.": "Tangency holds: the slope of the indifference curve (MRS) equals the price ratio.",
"정의": "Definition",
"정의역 반폭": "Domain half-width",
"정책 공지 찾기": "Policy notice finder",
"조건 1": "Condition 1",
"조건 2": "Condition 2",
"조건 3": "Condition 3",
"주요 페이지": "Main pages",
"지금 계산": "Computed now",
"지나가는 점": "a point on the way",
"지복점": "Bliss point",
"지복점 (a, b) — 살 수 없음": "Bliss point (a, b) — unaffordable",
"지복점과 예산": "Bliss point and budget",
"지복점은 예산 밖": "Bliss point lies outside the budget",
"지역균형 사업검색": "Regional balance project search",
"지출 p·x*": "Spending p·x*",
"지하철 실시간": "Live subway",
"처럼 하나의 함수에서 그려지고, 아래 수치와 같은 식을 씁니다. 화면과 숫자가 어긋나지 않도록 수식은": " — one function — and the table below uses the same equation. So the numbers never drift from the picture, all formulas live in",
"처럼 하나의 함수에서 그려지고, 아래 수치와 같은 식을 줍니다. 화면과 숫자가 어긋나지 않도록 수식은": " — one function — and the table below uses the same equation. So the numbers never drift from the picture, all formulas live in",
"처리방침 신·구 대조": "Privacy policy redline",
"체감": "decreasing",
"총요소생산성 A": "Total factor productivity A",
"최선 x": "Best x",
"최선 y": "Best y",
"최선의 효용": "Utility at the optimum",
"최적점": "Optimum",
"최적점 x*, y*": "Optimum x*, y*",
"최적점은 예산을 모두 쓰면서(제약) 무차별곡선의 기울기가 예산선의 기울기와 같아지는(접조건) 자리입니다. 슬라이더를 움직이면 두 조건이 동시에 성립하는 점이 곡면 위를 따라 이동합니다.": "The optimum spends the whole budget (constraint) at the point where the indifference curve has the same slope as the budget line (tangency). Move a slider and the point satisfying both conditions travels along the surface.",
"출처 · 라이선스": "Source & licence",
"코드·수식: MIT ·": "Code & formulas: MIT ·",
"퇴화 (det H = 0, 세 골짜기)": "Degenerate (det H = 0, three valleys)",
"투입을 두 배로 하면 산출은 1.74배 — 체감 구간입니다.": "Double the inputs and output grows 1.74× — the decreasing region.",
"판정": "Verdict",
"필요 K": "Required K",
"하나가 이들을 구분합니다.": " distinguishes them.",
"한 곳에만 있습니다.": " only.",
"해석": "Reading",
"헤시안 행렬식의 부호": "Sign of the Hessian determinant",
"헤시안의 행렬식이 양수면 극값(위로 볼록이면 극대, 아래로 볼록이면 극소), 음수면 안장, 0이면 판정 불가(고차 항을 봐야 합니다). 원숭이안장은 이 판정이 0이 되는 자리이고, 실제로는 세 개의 골짜기가 만나는 점입니다.": "A positive Hessian determinant means an extremum (maximum if concave up, minimum if concave down); negative means a saddle; zero means inconclusive and higher-order terms decide. The monkey saddle is where this test returns zero, and three valleys meet.",
"현재 (p, m)": "Current (p, m)",
"현재 소득에서의 수요곡선": "Demand curve at current income",
"화면의 상태 문구가": "The status line tells you whether the view is",
"효용": "Utility",
"효용 U*": "Utility U*",
"효용 곡면 위의 최적점": "Optimum on the utility surface",
"효용 곡면과 예산선, 최적 소비점을 보여 주는 3D 그래프": "3D chart of the utility surface, the budget line and the optimal bundle",
"효용·예산·생산·수요의 함수를 3차원에서 만지는 교육용 아틀라스. 모든 곡면은": "An educational atlas for handling utility, budget, production and demand in three dimensions. Every surface comes from",
"🏚️ 미분양 수요 분석 ↗": "🏚️ Unsold housing demand analysis ↗",
"🔗 이어서": "🔗 Continue",
"🗺️ 지역균형 사업 검색 ↗": "🗺️ Regional balance project search ↗"
};
  var RULES = [["^\\s*입니다\\.\\s*$", "", "."], ["^\\s*인지\\s*$", "", "or"]];
  var TITLE_EN = "3D Economics & Mathematics Atlas — surfaces you can hold";
  var META_EN = {"description": "An educational atlas for handling utility, budget, production and demand in three dimensions. Every surface comes from one function file; all figures are computed live, with a local Plotly copy and no external CDN.", "og:title": "3D Economics & Mathematics Atlas — surfaces you can hold", "og:description": "Five surfaces, five labs. Rotate, tilt and slide the parameters to see what changes the answer.", "og:locale": "en_US"};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var theme = ds.theme || 'light';
  var slotSel = ds.slot || '';
  var LS_KEY = ds.ls || 'pickle-lang';

  var params;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function stored() {
    try {
      var v = localStorage.getItem(LS_KEY);
      return v === 'ko' || v === 'en' ? v : '';
    } catch (e) { return ''; }
  }
  function remember(l) { try { localStorage.setItem(LS_KEY, l); } catch (e) {} }

  function detect() {
    var p = params && String(params.get('lang') || '').toLowerCase();
    if (p === 'ko' || p === 'en') return { lang: p, source: 'url' };
    var s = stored();
    if (s) return { lang: s, source: 'stored' };
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
      var nl = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || /^ko\b/.test(nl) || /^ko-/.test(nl)) return { lang: 'ko', source: 'auto' };
    } catch (e) {}
    return { lang: 'en', source: 'auto' };
  }

  var pick = detect();
  var isEN = pick.lang === 'en';

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    /* the DOM may use non-breaking spaces; rules are written with plain ones */
    s = String(s).replace(/[\u00a0\u2007\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else if (fmt === 'map') {
          /* replacement $n pulls capture n through the dictionary (station names…) */
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function () {
            var caps = Array.prototype.slice.call(arguments, 1, -2);
            return String(r[2]).replace(/\$(\d)/g, function (_, d) {
              var g = caps[Number(d) - 1];
              if (g == null) return '';
              var t = lookup(g);
              return t != null ? t : g;
            });
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null && t !== v) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var p = n.parentElement;
      if (p && p.closest('script,style,noscript')) continue;
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      var node = jobs[i][0], val;
      if (jobs[i][2]) {
        var raw = node.nodeValue;
        var lead = (raw.match(/^\s*/) || [''])[0];
        var trail = (raw.match(/\s*$/) || [''])[0];
        val = lead + jobs[i][1] + trail;
      } else {
        val = jobs[i][1];
      }
      /* writing the same text back would still queue a mutation and spin the observer */
      if (val !== node.nodeValue) node.nodeValue = val;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Interactive or media descendants are never replaced unless the EN edition carries
     its own matching markup, so links, buttons, images and players keep working. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      /* never throw away ids, tables, lists, lists of charts or media — the page's own
         scripts look these up after load */
      if (el.querySelector('[id],table,ul,ol,svg,canvas,pre,img,video,iframe,audio,input,select,textarea')
          && t.indexOf('id=') < 0) continue;
      /* idempotent: a translation that still holds Korean (a source filename, a hanja cell)
         must not be re-applied on every pass, or the observer would spin forever */
      if (el.getAttribute('data-ls-en') === t) continue;
      el.setAttribute('data-ls-en', t);
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  function applyAll() {
    applyBlocks(document.body);
    applyTextNodes(document.body);
    applyAttrs(document.body);
    setMeta();
    document.documentElement.lang = 'en';
    document.documentElement.setAttribute('data-lang', 'en');
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.30);--ls-hover:rgba(255,255,255,.12);--ls-on:rgba(255,255,255,.18)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.86);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.32);' +
    '--ls-hover:rgba(255,255,255,.14);--ls-on:rgba(255,255,255,.22);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.92);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.18);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '#ls-fixed{box-sizing:border-box}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(lang) {
    var u;
    try { u = new URL(location.href); } catch (e) { return lang === 'en' ? '?lang=en' : '?lang=ko'; }
    u.searchParams.set('lang', lang);
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set-lang="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set-lang="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' hreflang="' + (isEN ? 'ko' : 'en') + '" data-set-lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' + (isEN ? 'KO' : 'EN') + '</a>';

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }
    if (host) host.appendChild(box);
    else { box.id = 'ls-fixed'; document.body.appendChild(box); }

    box.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('[data-set-lang]') : null;
      if (a) remember(a.getAttribute('data-set-lang'));
    });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    /* run as soon as the page rewrites itself (live dashboards redraw every tick), but
       never re-enter from our own edits */
    /* Re-apply from a macrotask, never from a microtask: a page that redraws itself must be
       allowed to paint, and a cheap periodic sweep covers live dashboards that rewrite text
       between mutations. */
    var timer = null;
    function pass() {
      timer = null;
      try { applyAll(); } catch (e) { /* noop */ }
    }
    function schedule() { if (!timer) timer = setTimeout(pass, 24); }
    var obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    var sweeps = 0;
    var sweep = setInterval(function () {
      pass();
      if (++sweeps > 24) clearInterval(sweep);   /* ~10 s of cover for live redraws */
    }, 400);
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.__lsPick = pick;
})();
