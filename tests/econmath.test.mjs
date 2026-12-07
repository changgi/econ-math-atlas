import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const M = require("../assets/econmath.js");

const near = (a, b, tol = 1e-9) =>
  assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);

test("Cobb-Douglas 효용은 동차 1차(비례 증가)다", () => {
  const a = 0.4;
  const u1 = M.cobbDouglas(2, 3, a);
  const u2 = M.cobbDouglas(4, 6, a);
  near(u2, 2 * u1);
});

test("Cobb-Douglas 최적점은 예산을 모두 쓰고 MRS = 가격비를 만족한다", () => {
  const a = 0.35, px = 3, py = 5, m = 120;
  const d = M.cobbDouglasDemand(a, px, py, m);
  near(px * d.x + py * d.y, m, 1e-9);
  near(M.cobbDouglasMRS(d.x, d.y, a), px / py, 1e-9);
});

test("Cobb-Douglas 지출 비중은 a : (1−a) 로 고정된다", () => {
  const d = M.cobbDouglasDemand(0.25, 2, 4, 200);
  near(d.spendX / 200, 0.25);
  near(d.spendY / 200, 0.75);
});

test("Cobb-Douglas 수요의 가격탄력성은 −1, 소득탄력성은 +1", () => {
  const a = 0.5, m = 100;
  const x1 = M.cobbDouglasDemand(a, 2, 3, m).x;
  const x2 = M.cobbDouglasDemand(a, 4, 3, m).x;
  near(x2 / x1, 0.5);                    // 가격 2배 → 수요 절반
  near(M.demandPriceElasticity(), -1);
  const x3 = M.cobbDouglasDemand(a, 2, 3, 2 * m).x;
  near(x3 / x1, 2);                      // 소득 2배 → 수요 2배
  near(M.demandIncomeElasticity(), 1);
});

test("지복점 사영점은 예산선 위에 있고, (a,b)→사영점 벡터는 예산선 법선과 평행하다", () => {
  const a = 9, b = 4, px = 2, py = 3, m = 16;
  const p = M.projectBlissToBudget(a, b, px, py, m);
  near(px * p.x + py * p.y, m, 1e-9);
  const dx = a - p.x, dy = b - p.y;
  near(dx / dy, px / py, 1e-9);          // 법선 (px, py) 방향
});

test("사영점이 축 밖으로 나가면 코너해(m/px, 0)로 잘린다", () => {
  const p = M.projectBlissToBudget(9, 4, 2, 3, 12);   // 사영하면 y < 0
  near(p.y, 0);
  near(p.x, 6);                                        // m/px
});

test("지복점이 예산 안쪽이면 사영점은 지복점 자신이다", () => {
  const p = M.projectBlissToBudget(1, 1, 1, 1, 10);
  near(p.x, 1); near(p.y, 1);
});

test("생산함수는 규모수익 α+β 를 따른다", () => {
  const A = 2, alpha = 0.6, beta = 0.3;
  const q1 = M.production(3, 5, A, alpha, beta);
  const q2 = M.production(6, 10, A, alpha, beta);
  near(q2 / q1, Math.pow(2, alpha + beta), 1e-9);
  assert.equal(M.returnsToScale(0.6, 0.3).label, "규모수익 체감");
  assert.equal(M.returnsToScale(0.6, 0.4).label, "규모수익 불변");
  assert.equal(M.returnsToScale(0.8, 0.5).label, "규모수익 체증");
});

test("등량곡선 위의 점은 같은 생산량을 낸다", () => {
  const A = 1.5, alpha = 0.5, beta = 0.5, Q = 10, L = 4;
  const K = M.isoquantK(L, Q, A, alpha, beta);
  near(M.production(K, L, A, alpha, beta), Q, 1e-9);
});

test("기술적 한계대체율은 β/α · K/L 이다", () => {
  near(M.mrts(8, 2, 0.5, 0.5), 4);      // K/L = 4, β/α = 1
  near(M.mrts(8, 2, 0.25, 0.75), 12);   // β/α = 3
});

test("네 가지 곡면은 정의식과 같다", () => {
  near(M.SURFACES.saddle(2, 1), 3);
  near(M.SURFACES.bowl(2, 1), 5);
  near(M.SURFACES.cross(2, 3), 6);
  near(M.SURFACES.monkey(1, 1), -2);     // x³ − 3xy² = 1 − 3
  near(M.SURFACES.monkey(1, -1), -2);    // y 부호에 대칭
  near(M.SURFACES.monkey(-1, 1), 2);     // x 부호에는 반대칭
});

test("안장면은 원점에서 두 방향의 부호가 갈린다(안장점)", () => {
  const f = M.SURFACES.saddle;
  near(f(1, 0), 1);
  near(f(0, 1), -1);
});

test("격자 생성은 요청한 크기와 경계를 지킨다", () => {
  const g = M.grid(M.SURFACES.bowl, -2, 2, -1, 1, 5);
  assert.equal(g.x.length, 5);
  assert.equal(g.y.length, 5);
  assert.equal(g.z.length, 5);
  assert.equal(g.z[0].length, 5);
  near(g.x[0], -2);
  near(g.x[4], 2);
  near(g.y[0], -1);
  near(g.y[4], 1);
  near(g.z[0][0], 5);                    // (−2)² + (−1)²
});

test("완전대체·완전보완·준선형 효용의 성질", () => {
  near(M.perfectSubstitutes(1, 1, 2), 3);
  near(M.leontief(3, 6, 2), 3);          // min(3, 6/2)
  near(M.leontief(3, 2, 2), 1);          // min(3, 1)
  near(M.quasilinear(4, 1), 3);
});

test("수요곡선은 가격이 오르면 감소한다(단조성)", () => {
  const curve = M.demandCurve(0.5, 100, 2, 20);
  for (let i = 1; i < curve.length; i++) {
    assert.ok(curve[i].x < curve[i - 1].x);
  }
});

test("fmt 는 NaN·null 을 — 로 표기한다", () => {
  assert.equal(M.fmt(NaN), "—");
  assert.equal(M.fmt(null), "—");
  assert.equal(M.fmt(3.14159, 2), "3.14");
});
