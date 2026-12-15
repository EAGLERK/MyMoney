/**
 * Every number, word and colour in the video. Client revisions should be one-line changes here.
 */
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 60;

/** Scene lengths in frames (60 fps). They must add up to TOTAL. */
export const SCENES = {
  hook: 240, //    0–4 s
  problem: 300, // 4–9 s
  dashboard: 420, // 9–16 s
  goals: 360, //   16–22 s
  payoff: 240, //  22–26 s
  logo: 240, //    26–30 s
} as const;
export const TOTAL = Object.values(SCENES).reduce((a, b) => a + b, 0);

/** MyMoney's own tokens (src/styles.css). */
export const C = {
  page: '#ffffff',
  surface2: '#f5f5f5',
  border: '#e5e5e5',
  text: '#0a0a0a',
  text2: '#525252',
  muted: '#666666',
  accent: '#0d7a4e',
  deep: '#006300',
  mid: '#1a8e00',
  light: '#4fd1a1',
  mint: '#e8f7f0',
  warn: '#b45309',
} as const;

export const SANS = 'Inter, sans-serif';
export const SERIF = "'Instrument Serif', serif";

export const COPY = {
  hookHeadline: ['Where', 'did', 'it', 'all', 'go?'],
  spentLabel: 'Spent this month',
  spent: 84320,
  problemWords: ['Statements.', 'Spreadsheets.', 'Guesswork.'],
  dashCaption: 'Import a statement. See everything.',
  income: 124000,
  savingsRate: 32,
  categories: [
    ['Rent', 18000],
    ['Food', 14200],
    ['Shopping', 11800],
    ['Travel', 7400],
    ['Bills', 6900],
    ['Fun', 5100],
  ] as [string, number][],
  goalsCaption: 'Plan the car. The house. The bike.',
  goalDownPayment: 500000,
  goalMonthly: 18500,
  goalReady: 'Ready by March 2029',
  payoffTicks: ['Your currency', 'Stays on your device', 'Free'],
  tagline: 'Know where it goes. Know when you can.',
  cta: 'Coming soon',
};

/** Indian grouping, as the app shows rupees: 1,24,000. */
export const rupees = (n: number) => '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));
