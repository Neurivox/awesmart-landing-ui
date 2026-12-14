/**
 * Pure finance maths. No UI, no side effects — unit tested.
 * Conventions follow the original Awesmart calculators: SIP payments at the start of each
 * month with monthly compounding; lump sums and inflation compound yearly.
 */

export interface Point {
  year: number;
  invested: number;
  value: number;
}

const monthlyRate = (annualPct: number) => annualPct / 12 / 100;

/** Future value of `monthly` paid at the start of each month for `months` months. */
export function sipFv(monthly: number, annualPct: number, months: number): number {
  if (months <= 0) return 0;
  const i = monthlyRate(annualPct);
  return i === 0 ? monthly * months : monthly * (((1 + i) ** months - 1) / i) * (1 + i);
}

/** Future value of a monthly SIP, year by year. */
export function sip(monthly: number, annualPct: number, years: number): Point[] {
  return Array.from({ length: years + 1 }, (_, year) => ({
    year,
    invested: monthly * year * 12,
    value: sipFv(monthly, annualPct, year * 12),
  }));
}

export type StepMode = "percent" | "amount";

/** SIP that steps up every year, either by a percentage or by a fixed rupee amount. */
export function stepUpSip(monthly: number, annualPct: number, years: number, step: number, mode: StepMode = "percent"): Point[] {
  const i = monthlyRate(annualPct);
  const points: Point[] = [{ year: 0, invested: 0, value: 0 }];
  let value = 0;
  let invested = 0;
  let amount = monthly;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      value = (value + amount) * (1 + i);
      invested += amount;
    }
    points.push({ year: y, invested, value });
    amount = mode === "percent" ? amount * (1 + step / 100) : amount + step;
  }
  return points;
}

export function lumpsum(amount: number, annualPct: number, years: number): Point[] {
  return Array.from({ length: years + 1 }, (_, year) => ({
    year,
    invested: amount,
    value: amount * (1 + annualPct / 100) ** year,
  }));
}

/** Monthly SIP needed to reach `target` in `years`. */
export function sipRequired(target: number, annualPct: number, years: number): number {
  if (target <= 0) return 0;
  return target / (sipFv(1, annualPct, years * 12) || 1);
}

/** Value of `amount` after `years` of inflation at `pct` p.a. */
export const inflate = (amount: number, pct: number, years: number) => amount * (1 + pct / 100) ** years;

export interface DelayResult {
  now: Point[];
  delayed: Point[];
  costOfDelay: number;
}

/** Same monthly SIP, same end date; one path starts `delayMonths` later. */
export function sipDelay(monthly: number, annualPct: number, years: number, delayMonths: number): DelayResult {
  const mk = (lag: number): Point[] =>
    Array.from({ length: years + 1 }, (_, year) => {
      const n = Math.max(0, year * 12 - lag);
      return { year, invested: monthly * n, value: sipFv(monthly, annualPct, n) };
    });
  const now = mk(0);
  const delayed = mk(delayMonths);
  return { now, delayed, costOfDelay: now.at(-1)!.value - delayed.at(-1)!.value };
}

/* ---------- Goal planning (education, wedding, dream goal) ---------- */

export interface GoalInput {
  cost: number; // today's cost
  inflationPct: number;
  years: number;
  returnPct: number;
  existing?: number; // lump sum already set aside
}

export interface GoalResult {
  futureCost: number;
  existingFuture: number;
  shortfall: number;
  monthlySip: number;
  series: Point[]; // existing lump sum + required SIP, year by year
}

export function goalPlan({ cost, inflationPct, years, returnPct, existing = 0 }: GoalInput): GoalResult {
  const futureCost = inflate(cost, inflationPct, years);
  const existingFuture = existing * (1 + returnPct / 100) ** years;
  const shortfall = Math.max(0, futureCost - existingFuture);
  const monthlySip = sipRequired(shortfall, returnPct, years);
  const series = Array.from({ length: years + 1 }, (_, year) => ({
    year,
    invested: existing + monthlySip * year * 12,
    value: existing * (1 + returnPct / 100) ** year + sipFv(monthlySip, returnPct, year * 12),
  }));
  return { futureCost, existingFuture, shortfall, monthlySip, series };
}

/* ---------- Retirement ---------- */

export interface RetirementInput {
  age: number;
  retireAge: number;
  lifeExpectancy: number;
  monthlyExpense: number; // today's money
  inflationPct: number;
  preReturnPct: number; // return while saving
  postReturnPct: number; // return after retiring
  existing?: number; // retirement savings already made
}

export interface RetirementResult {
  yearsToRetire: number;
  yearsInRetirement: number;
  annualExpenseAtRetirement: number;
  corpus: number;
  existingFuture: number;
  monthlySip: number;
  series: Point[];
}

export function retirement(x: RetirementInput): RetirementResult {
  const yearsToRetire = Math.max(1, x.retireAge - x.age);
  const yearsInRetirement = Math.max(1, x.lifeExpectancy - x.retireAge);
  const annualExpenseAtRetirement = inflate(x.monthlyExpense * 12, x.inflationPct, yearsToRetire);
  // Real (inflation-adjusted) return after retirement; the corpus funds a growing expense for `yearsInRetirement`.
  const real = (1 + x.postReturnPct / 100) / (1 + x.inflationPct / 100) - 1;
  const corpus =
    Math.abs(real) < 1e-9
      ? annualExpenseAtRetirement * yearsInRetirement
      : annualExpenseAtRetirement * ((1 - (1 + real) ** -yearsInRetirement) / real);
  const plan = goalPlan({ cost: corpus, inflationPct: 0, years: yearsToRetire, returnPct: x.preReturnPct, existing: x.existing });
  return {
    yearsToRetire,
    yearsInRetirement,
    annualExpenseAtRetirement,
    corpus,
    existingFuture: plan.existingFuture,
    monthlySip: plan.monthlySip,
    series: plan.series,
  };
}

/* ---------- Wealth builder: lump sum + SIP together ---------- */

/** The lump sum compounds quarterly, the SIP monthly (as in the original calculator). */
export function wealthBuilder(lump: number, monthly: number, annualPct: number, years: number): Point[] {
  return Array.from({ length: years + 1 }, (_, year) => ({
    year,
    invested: lump + monthly * year * 12,
    value: lump * (1 + annualPct / 4 / 100) ** (4 * year) + sipFv(monthly, annualPct, year * 12),
  }));
}

/* ---------- Emergency fund ---------- */

export interface EmergencyResult {
  target: number;
  existingFuture: number;
  monthlySaving: number;
}

export function emergencyFund(monthlyExpense: number, coverMonths: number, existing: number, annualPct: number, buildMonths: number): EmergencyResult {
  const target = monthlyExpense * coverMonths;
  const existingFuture = existing * (1 + annualPct / 100) ** (buildMonths / 12);
  const monthlySaving = Math.max(0, target - existingFuture) / (sipFv(1, annualPct, buildMonths) || 1);
  return { target, existingFuture, monthlySaving };
}

/* ---------- Loans ---------- */

export interface Emi {
  emi: number;
  total: number;
  interest: number;
  principal: number;
}

export function emi(principal: number, annualPct: number, years: number): Emi {
  const n = years * 12;
  const r = monthlyRate(annualPct);
  const payment = r === 0 ? principal / n : (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const total = payment * n;
  return { emi: payment, total, interest: total - principal, principal };
}

export interface ScheduleRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
}

/** Year-wise amortisation built from the month-by-month schedule. */
export function emiSchedule(principal: number, annualPct: number, years: number): ScheduleRow[] {
  const { emi: payment } = emi(principal, annualPct, years);
  const r = monthlyRate(annualPct);
  let balance = principal;
  const rows: ScheduleRow[] = [];
  for (let y = 1; y <= years; y++) {
    let p = 0;
    let int = 0;
    for (let m = 0; m < 12; m++) {
      const interest = balance * r;
      const princ = payment - interest;
      balance -= princ;
      p += princ;
      int += interest;
    }
    rows.push({ year: y, principalPaid: p, interestPaid: int, balance: Math.max(0, balance) });
  }
  return rows;
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹1,23,456 */
export const formatINR = (n: number) => `₹${inr.format(Math.round(n))}`;

/** Compact Indian units: ₹1.2 Cr, ₹45.3 L, ₹12.5 K */
export function formatINRCompact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  if (abs >= 1e3) return `₹${(n / 1e3).toFixed(1)} K`;
  return formatINR(n);
}
