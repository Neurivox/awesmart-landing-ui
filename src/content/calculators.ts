import {
  emergencyFund,
  emi,
  emiSchedule,
  formatINR,
  formatINRCompact,
  goalPlan,
  lumpsum,
  retirement,
  sip,
  sipDelay,
  stepUpSip,
  wealthBuilder,
  type Point,
} from "@/lib/finance";

export interface Field {
  key: string;
  label: string;
  value: number;
  /** Slider fields */
  min?: number;
  max?: number;
  step?: number;
  format?: (n: number) => string;
  /** Segmented-control fields: renders `options` instead of a slider. */
  options?: { label: string; value: number }[];
  /** Hide this field unless the predicate holds (e.g. step-up % vs ₹). */
  showWhen?: (v: Record<string, number>) => boolean;
}

export interface CalcResult {
  stats: { label: string; value: string; accent?: boolean }[];
  series?: Point[];
  /** Second line on the chart (e.g. delayed start). */
  secondary?: Point[];
  legend?: [string, string];
  split?: { principal: number; interest: number };
  table?: { title: string; head: string[]; rows: string[][] };
}

export type CalcGroup = "Invest" | "Goals" | "Borrow";

export interface CalculatorDef {
  slug: string;
  group: CalcGroup;
  name: string;
  short: string;
  illustration: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  about: string;
  fields: Field[];
  compute: (v: Record<string, number>) => CalcResult;
}

const rupee = formatINR;
const pct = (n: number) => `${n}%`;
const yrs = (n: number) => `${n} ${n === 1 ? "yr" : "yrs"}`;
const age = (n: number) => `${n} yrs`;
const months = (n: number) => `${n} mo`;

const growthStats = (end: Point): CalcResult["stats"] => [
  { label: "Amount invested", value: formatINRCompact(end.invested) },
  { label: "Estimated returns", value: formatINRCompact(end.value - end.invested) },
  { label: "Total value", value: formatINRCompact(end.value), accent: true },
];

const rate = (value = 12): Field => ({ key: "rate", label: "Expected return (p.a.)", min: 1, max: 30, step: 0.5, value, format: pct });
const inflation = (value = 6): Field => ({ key: "inflation", label: "Expected inflation (p.a.)", min: 0, max: 15, step: 0.5, value, format: pct });
const already = (key = "existing", label = "Already saved for this goal"): Field => ({
  key,
  label,
  min: 0,
  max: 10000000,
  step: 5000,
  value: 0,
  format: rupee,
});

/** Shared by every "I need ₹X by a date" goal: today's cost → inflated cost → monthly SIP, net of what is already saved. */
function goalCalculator(c: {
  slug: string;
  name: string;
  short: string;
  illustration: string;
  intro: string;
  about: string;
  costLabel: string;
  cost: number;
  inflation: number;
  rate: number;
  timing: { kind: "ages"; nowLabel: string; nowAge: number; goalLabel: string; goalAge: number } | { kind: "years"; years: number };
}): CalculatorDef {
  const timing: Field[] =
    c.timing.kind === "ages"
      ? [
          { key: "now", label: c.timing.nowLabel, min: 0, max: 30, step: 1, value: c.timing.nowAge, format: age },
          { key: "goal", label: c.timing.goalLabel, min: 5, max: 40, step: 1, value: c.timing.goalAge, format: age },
        ]
      : [{ key: "years", label: "Years to goal", min: 1, max: 40, step: 1, value: c.timing.years, format: yrs }];

  return {
    slug: c.slug,
    group: "Goals",
    name: c.name,
    short: c.short,
    illustration: c.illustration,
    seoTitle: `${c.name} — How Much Should I Save Every Month?`,
    seoDescription: `${c.name}: see what your goal will cost after inflation and the monthly SIP needed to reach it. Illustrative, not a guarantee.`,
    intro: c.intro,
    about: c.about,
    fields: [
      ...timing,
      { key: "cost", label: c.costLabel, min: 50000, max: 50000000, step: 50000, value: c.cost, format: rupee },
      inflation(c.inflation),
      rate(c.rate),
      already(),
    ],
    compute: (v) => {
      const years = c.timing.kind === "ages" ? Math.max(1, v.goal - v.now) : v.years;
      const g = goalPlan({ cost: v.cost, inflationPct: v.inflation, years, returnPct: v.rate, existing: v.existing });
      return {
        series: g.series,
        legend: ["Projected corpus", "Amount you put in"],
        stats: [
          { label: `Goal cost in ${yrs(years)}`, value: formatINRCompact(g.futureCost) },
          { label: "You invest in total", value: formatINRCompact(g.monthlySip * 12 * years) },
          { label: "Monthly SIP needed", value: formatINR(g.monthlySip), accent: true },
        ],
      };
    },
  };
}

export const calculators: CalculatorDef[] = [
  {
    slug: "sip-calculator",
    group: "Invest",
    name: "SIP Calculator",
    short: "SIP",
    illustration: "SIP",
    seoTitle: "SIP Calculator — Estimate Your Mutual Fund Returns",
    seoDescription:
      "Free SIP calculator. See how a monthly mutual fund SIP can grow over time at your expected rate of return. Illustrative, not a guarantee.",
    intro: "A Systematic Investment Plan builds wealth through discipline. See what a fixed monthly amount could become.",
    about:
      "A SIP invests a fixed amount in mutual funds every month. Because you buy at different prices through market ups and downs, discipline matters more than timing. The projection assumes a constant annual return; real returns vary and are not guaranteed.",
    fields: [
      { key: "amount", label: "Monthly investment", min: 500, max: 200000, step: 500, value: 10000, format: rupee },
      rate(),
      { key: "years", label: "Time period", min: 1, max: 50, step: 1, value: 15, format: yrs },
    ],
    compute: (v) => {
      const series = sip(v.amount, v.rate, v.years);
      const end = series.at(-1)!;
      return { series, stats: [...growthStats(end)] };
    },
  },
  {
    slug: "step-up-sip-calculator",
    group: "Invest",
    name: "Step-up SIP Calculator",
    short: "Step-up SIP",
    illustration: "SIPStepUP",
    seoTitle: "Step-up SIP Calculator — Grow Your SIP Every Year",
    seoDescription:
      "Free step-up SIP calculator. Increase your monthly SIP every year, by a percentage or a fixed amount, and see how much faster your corpus can grow. Illustrative, not a guarantee.",
    intro: "Raise your SIP every year as your income grows, and reach your goal even if you start small.",
    about:
      "A step-up SIP increases your monthly instalment every year, either by a percentage or by a fixed rupee amount, in line with your income. Even a modest step-up can add a large amount to the final corpus compared with a flat SIP.",
    fields: [
      { key: "amount", label: "Starting monthly SIP", min: 500, max: 200000, step: 500, value: 10000, format: rupee },
      {
        key: "mode",
        label: "Increase every year by",
        value: 0,
        options: [
          { label: "A percentage", value: 0 },
          { label: "A fixed amount", value: 1 },
        ],
      },
      { key: "pct", label: "Yearly step-up", min: 1, max: 25, step: 1, value: 10, format: pct, showWhen: (v) => v.mode === 0 },
      { key: "amt", label: "Yearly step-up", min: 500, max: 20000, step: 500, value: 1000, format: rupee, showWhen: (v) => v.mode === 1 },
      rate(),
      { key: "years", label: "Time period", min: 1, max: 50, step: 1, value: 15, format: yrs },
    ],
    compute: (v) => {
      const series = v.mode === 1 ? stepUpSip(v.amount, v.rate, v.years, v.amt, "amount") : stepUpSip(v.amount, v.rate, v.years, v.pct, "percent");
      return { series, stats: growthStats(series.at(-1)!) };
    },
  },
  {
    slug: "lumpsum-calculator",
    group: "Invest",
    name: "Lump Sum Calculator",
    short: "Lump sum",
    illustration: "LumpSum",
    seoTitle: "Lump Sum Calculator — One-time Mutual Fund Investment Returns",
    seoDescription:
      "Free lump sum calculator. Estimate what a one-time mutual fund investment could grow to at your expected rate of return. Illustrative, not a guarantee.",
    intro: "Got idle savings? See what a one-shot investment could grow into over time.",
    about:
      "A lump sum invests one amount at the start and lets it compound. It suits surplus money such as a bonus or maturity proceeds. Investors who are wary of market timing often split a large amount into a SIP or STP instead.",
    fields: [
      { key: "amount", label: "Investment amount", min: 5000, max: 10000000, step: 5000, value: 500000, format: rupee },
      rate(),
      { key: "years", label: "Time period", min: 1, max: 50, step: 1, value: 10, format: yrs },
    ],
    compute: (v) => {
      const series = lumpsum(v.amount, v.rate, v.years);
      return { series, stats: growthStats(series.at(-1)!) };
    },
  },
  {
    slug: "sip-delay-calculator",
    group: "Invest",
    name: "SIP Delay Calculator",
    short: "SIP delay",
    illustration: "SIPDelay",
    seoTitle: "SIP Delay Calculator — The Cost of Starting Late",
    seoDescription:
      "Free SIP delay calculator. See how much your final corpus falls if you postpone your SIP by a few months. Illustrative, not a guarantee.",
    intro: "Waiting feels harmless. The numbers say otherwise. Compare starting today with starting a few months later.",
    about:
      "Compounding rewards time more than amount. Both paths invest the same monthly sum and finish on the same date. Only the start differs, and the gap between the lines is the cost of waiting.",
    fields: [
      { key: "amount", label: "Monthly investment", min: 500, max: 200000, step: 500, value: 10000, format: rupee },
      rate(),
      { key: "years", label: "Total horizon", min: 2, max: 50, step: 1, value: 15, format: yrs },
      { key: "delay", label: "Delay in starting", min: 1, max: 60, step: 1, value: 12, format: months },
    ],
    compute: (v) => {
      const d = sipDelay(v.amount, v.rate, v.years, Math.min(v.delay, v.years * 12 - 1));
      return {
        series: d.now,
        secondary: d.delayed,
        legend: ["Start today", `Start after ${months(v.delay)}`],
        stats: [
          { label: "Start today", value: formatINRCompact(d.now.at(-1)!.value) },
          { label: `Start after ${months(v.delay)}`, value: formatINRCompact(d.delayed.at(-1)!.value) },
          { label: "Cost of delay", value: formatINRCompact(d.costOfDelay), accent: true },
        ],
      };
    },
  },
  {
    slug: "retirement-calculator",
    group: "Goals",
    name: "Retirement Calculator",
    short: "Retirement",
    illustration: "Retirement",
    seoTitle: "Retirement Calculator — How Much Corpus Do You Need?",
    seoDescription:
      "Free retirement calculator for India. Estimate the corpus you need after inflation and the monthly SIP required to build it. Illustrative, not a guarantee.",
    intro: "Work out the corpus that keeps your lifestyle intact after the salary stops, and what to invest each month to get there.",
    about:
      "The calculator inflates your current monthly expense to your retirement date, then sizes a corpus that can fund that rising expense through your life expectancy while it earns the post-retirement return. Savings you already have are grown and subtracted. The monthly SIP shown builds the rest.",
    fields: [
      { key: "age", label: "Your age today", min: 18, max: 65, step: 1, value: 30, format: age },
      { key: "retireAge", label: "Retirement age", min: 40, max: 75, step: 1, value: 60, format: age },
      { key: "life", label: "Life expectancy", min: 60, max: 100, step: 1, value: 85, format: age },
      { key: "expense", label: "Monthly expense today", min: 10000, max: 500000, step: 5000, value: 50000, format: rupee },
      inflation(6),
      { key: "pre", label: "Return before retirement", min: 1, max: 20, step: 0.5, value: 12, format: pct },
      { key: "post", label: "Return after retirement", min: 1, max: 15, step: 0.5, value: 8, format: pct },
      already("existing", "Retirement savings so far"),
    ],
    compute: (v) => {
      const retireAge = Math.max(v.retireAge, v.age + 1);
      const r = retirement({
        age: v.age,
        retireAge,
        lifeExpectancy: Math.max(v.life, retireAge + 1),
        monthlyExpense: v.expense,
        inflationPct: v.inflation,
        preReturnPct: v.pre,
        postReturnPct: v.post,
        existing: v.existing,
      });
      return {
        series: r.series,
        legend: ["Projected corpus", "Amount you put in"],
        stats: [
          { label: "Monthly expense at retirement", value: formatINRCompact(r.annualExpenseAtRetirement / 12) },
          { label: "Corpus needed", value: formatINRCompact(r.corpus) },
          { label: "Monthly SIP needed", value: formatINR(r.monthlySip), accent: true },
        ],
      };
    },
  },
  goalCalculator({
    slug: "education-calculator",
    name: "Child Education Calculator",
    short: "Education",
    illustration: "Education",
    costLabel: "Cost of higher education today",
    intro: "Education costs rise faster than almost anything else. Plan the monthly SIP that keeps your child's choices open.",
    about:
      "Enter your child's age and the age they will start higher education, with what the course costs today. The calculator inflates it to that year, subtracts what you have already set aside, and finds the monthly SIP that builds the rest.",
    cost: 1000000,
    inflation: 6,
    rate: 12,
    timing: { kind: "ages", nowLabel: "Child's age today", nowAge: 2, goalLabel: "Age at higher education", goalAge: 18 },
  }),
  goalCalculator({
    slug: "wedding-calculator",
    name: "Wedding Planning Calculator",
    short: "Wedding",
    illustration: "Marriage",
    costLabel: "Wedding budget today",
    intro: "Marriages are made in heaven; the expenses are met here. Spread the cost over years instead of years of loans.",
    about:
      "Enter the age of the person getting married, the age you expect it to happen, and today's budget. The calculator adds inflation to estimate the future cost, then finds the monthly SIP that builds it in time.",
    cost: 1500000,
    inflation: 7,
    rate: 10,
    timing: { kind: "ages", nowLabel: "Age today", nowAge: 2, goalLabel: "Age at marriage", goalAge: 25 },
  }),
  goalCalculator({
    slug: "dream-goal-calculator",
    name: "Dream Goal Calculator",
    short: "Dream goal",
    illustration: "AspireBig",
    costLabel: "Cost of your goal today",
    intro: "A house, a car, a sabbatical. Put a number and a date on it and see the monthly commitment.",
    about:
      "Any goal with a price and a date works here. The calculator inflates today's cost, subtracts anything you have already saved, and shows the monthly SIP required. If the figure feels heavy, lengthen the timeline and watch it fall.",
    cost: 5000000,
    inflation: 6,
    rate: 12,
    timing: { kind: "years", years: 10 },
  }),
  {
    slug: "wealth-creation-calculator",
    group: "Goals",
    name: "Wealth Creation Calculator",
    short: "Get wealthy",
    illustration: "GetWealthy",
    seoTitle: "Wealth Creation Calculator — Lump Sum Plus SIP Projection",
    seoDescription:
      "Free wealth creation calculator. See how a lump sum together with a monthly SIP can grow over time. Illustrative, not a guarantee.",
    intro: "Combine what you have today with what you can add every month, and see the wealth it could build.",
    about:
      "There is no shortcut to being wealthy, only time and consistency. This calculator combines an initial lump sum, which compounds quarterly, with a monthly SIP, which compounds monthly, and shows the total at the end of your horizon.",
    fields: [
      { key: "lump", label: "Lump sum today", min: 0, max: 10000000, step: 10000, value: 100000, format: rupee },
      { key: "amount", label: "Monthly SIP", min: 0, max: 200000, step: 500, value: 10000, format: rupee },
      rate(),
      { key: "years", label: "Time period", min: 1, max: 50, step: 1, value: 15, format: yrs },
    ],
    compute: (v) => {
      const series = wealthBuilder(v.lump, v.amount, v.rate, v.years);
      return { series, stats: growthStats(series.at(-1)!) };
    },
  },
  {
    slug: "emergency-fund-calculator",
    group: "Goals",
    name: "Emergency Fund Calculator",
    short: "Emergency fund",
    illustration: "Emergency",
    seoTitle: "Emergency Fund Calculator — How Much Should You Keep Aside?",
    seoDescription:
      "Free emergency fund calculator. Find the safety net you need for job loss, illness or surprises, and how much to set aside each month.",
    intro: "The future is never certain. Size the safety net that lets you sleep well, and the monthly amount to build it.",
    about:
      "Most planners suggest six months of essential expenses, held somewhere safe and easy to withdraw from, such as a savings account or a liquid fund. Raise the months of cover if your income is irregular or you have dependants.",
    fields: [
      { key: "expense", label: "Essential monthly expenses", min: 10000, max: 500000, step: 5000, value: 50000, format: rupee },
      { key: "cover", label: "Months of cover", min: 3, max: 24, step: 1, value: 6, format: months },
      already("existing", "Already set aside"),
      { key: "rate", label: "Expected return (p.a.)", min: 0, max: 12, step: 0.5, value: 6, format: pct },
      { key: "build", label: "Time to build the fund", min: 3, max: 60, step: 1, value: 12, format: months },
    ],
    compute: (v) => {
      const e = emergencyFund(v.expense, v.cover, v.existing, v.rate, v.build);
      return {
        stats: [
          { label: "Target fund", value: formatINRCompact(e.target) },
          { label: "Time to build", value: months(v.build) },
          { label: "Set aside monthly", value: formatINR(e.monthlySaving), accent: true },
        ],
      };
    },
  },
  {
    slug: "emi-calculator",
    group: "Borrow",
    name: "EMI Calculator",
    short: "Loan EMI",
    illustration: "EMI",
    seoTitle: "EMI Calculator — Home, Personal & Business Loan EMI",
    seoDescription:
      "Free EMI calculator for home, personal and business loans. Find your monthly EMI, total interest, total payment and a year-wise repayment schedule.",
    intro: "Know your monthly outgo before you borrow. Adjust amount, rate and tenure until the EMI feels comfortable.",
    about:
      "EMI is the fixed monthly payment that clears a loan with interest over its tenure. In the early years most of each EMI is interest; over time the share of principal rises. A longer tenure lowers the EMI but raises the total interest, so compare both numbers before choosing.",
    fields: [
      { key: "amount", label: "Loan amount", min: 50000, max: 50000000, step: 50000, value: 5000000, format: rupee },
      { key: "rate", label: "Interest rate (p.a.)", min: 1, max: 24, step: 0.05, value: 8.75, format: pct },
      { key: "years", label: "Loan tenure", min: 1, max: 30, step: 1, value: 20, format: yrs },
    ],
    compute: (v) => {
      const r = emi(v.amount, v.rate, v.years);
      return {
        split: { principal: r.principal, interest: r.interest },
        stats: [
          { label: "Total interest", value: formatINRCompact(r.interest) },
          { label: "Total payment", value: formatINRCompact(r.total) },
          { label: "Monthly EMI", value: formatINR(r.emi), accent: true },
        ],
        table: {
          title: "Year-wise repayment schedule",
          head: ["Year", "Principal paid", "Interest paid", "Balance"],
          rows: emiSchedule(v.amount, v.rate, v.years).map((x) => [String(x.year), formatINR(x.principalPaid), formatINR(x.interestPaid), formatINR(x.balance)]),
        },
      };
    },
  },
];

export const calcGroups: CalcGroup[] = ["Invest", "Goals", "Borrow"];
export const getCalculator = (slug: string) => calculators.find((c) => c.slug === slug);
