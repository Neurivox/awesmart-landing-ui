import { describe, expect, it } from "vitest";
import { emergencyFund, emi, emiSchedule, goalPlan, lumpsum, retirement, sip, sipDelay, sipRequired, stepUpSip, wealthBuilder } from "./finance";

/**
 * "Oracle" values were produced by running the formulas from the original Awesmart calculators
 * (Awesmart_UI, dev branch) with their default inputs. Our maths must agree with them.
 */
describe("matches the original Awesmart calculators", () => {
  it("SIP delay: 2,000/mo, 12%, 5 yrs, 12 months late", () => {
    const d = sipDelay(2000, 12, 5, 12);
    expect(d.now.at(-1)!.value).toBeCloseTo(164972.73, 1);
    expect(d.delayed.at(-1)!.value).toBeCloseTo(123669.67, 1);
  });
  it("education goal: age 2→18, 5 L today, 6% inflation, 12% return, 10k already saved", () => {
    const g = goalPlan({ cost: 500_000, inflationPct: 6, years: 16, returnPct: 12, existing: 10_000 });
    expect(g.futureCost).toBeCloseTo(1270175.84, 1);
    expect(g.monthlySip).toBeCloseTo(2079.32, 1);
  });
  it("retirement: 20→60, lives to 80, 20k/mo, 100k saved", () => {
    const r = retirement({ age: 20, retireAge: 60, lifeExpectancy: 80, monthlyExpense: 20_000, inflationPct: 6, preReturnPct: 12, postReturnPct: 8, existing: 100_000 });
    expect(r.corpus).toBeCloseTo(40809168.94, 0);
    expect(r.monthlySip).toBeCloseTo(2651.32, 1);
  });
  it("emergency fund: 6 months of 50k, 10k saved, 8%", () => {
    const e = emergencyFund(50_000, 6, 10_000, 8, 6);
    expect(e.target).toBe(300_000);
    expect(e.monthlySaving).toBeCloseTo(47155.35, 1);
  });
  it("wealth builder: 10k lump (quarterly) + 2k SIP, 12%, 5 yrs", () => {
    expect(wealthBuilder(10_000, 2_000, 12, 5).at(-1)!.value).toBeCloseTo(183033.85, 1);
  });
});

describe("core maths", () => {
  it("SIP 10k/mo @12% for 10y ≈ 23.2 L, invested is 12 × amount × years", () => {
    const end = sip(10_000, 12, 10).at(-1)!;
    expect(end.invested).toBe(1_200_000);
    expect(Math.round(end.value / 1000)).toBe(2323);
  });
  it("0% return returns the invested amount", () => {
    const end = sip(5_000, 0, 5).at(-1)!;
    expect(end.value).toBe(end.invested);
  });
  it("sipRequired inverts sip()", () => {
    expect(sip(sipRequired(5_000_000, 12, 15), 12, 15).at(-1)!.value).toBeCloseTo(5_000_000, 0);
  });
  it("step-up beats a flat SIP, by percent or by rupee amount", () => {
    const flat = sip(10_000, 12, 10).at(-1)!.value;
    expect(stepUpSip(10_000, 12, 10, 10).at(-1)!.value).toBeGreaterThan(flat);
    expect(stepUpSip(10_000, 12, 10, 1000, "amount").at(-1)!.value).toBeGreaterThan(flat);
  });
  it("lumpsum compounds yearly", () => {
    expect(lumpsum(100_000, 10, 2).at(-1)!.value).toBeCloseTo(121_000, 0);
  });
  it("delaying a SIP always costs money and invests less", () => {
    const d = sipDelay(10_000, 12, 20, 24);
    expect(d.costOfDelay).toBeGreaterThan(0);
    expect(d.delayed.at(-1)!.invested).toBe(10_000 * (240 - 24));
  });
  it("goal already funded needs no SIP", () => {
    expect(goalPlan({ cost: 100_000, inflationPct: 0, years: 5, returnPct: 12, existing: 1_000_000 }).monthlySip).toBe(0);
  });
  it("EMI 10L @9% 20y ≈ 8,997 and the schedule clears the loan", () => {
    expect(Math.round(emi(1_000_000, 9, 20).emi)).toBe(8997);
    const rows = emiSchedule(1_000_000, 9, 20);
    expect(rows.at(-1)!.balance).toBeLessThan(1);
    expect(rows.reduce((a, r) => a + r.principalPaid, 0)).toBeCloseTo(1_000_000, 0);
  });
});
