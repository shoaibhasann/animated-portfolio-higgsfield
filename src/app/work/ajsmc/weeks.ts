/* How often Google showed ajsmc.in in each week of seven days.
   Search Console, web search, 20 August to 30 December 2026, read on 1 January 2027. */
export const WEEKS = [
  ['20 August', 2739],
  ['27 August', 3745],
  ['3 September', 4313],
  ['10 September', 6221],
  ['17 September', 3390],
  ['24 September', 3028],
  ['1 October', 1650],
  ['8 October', 1844],
  ['15 October', 1588],
  ['22 October', 2436],
  ['29 October', 3070],
  ['5 November', 1866],
  ['12 November', 3938],
  ['19 November', 5148],
  ['26 November', 5797],
  ['3 December', 5039],
  ['10 December', 4595],
  ['17 December', 6628],
  ['24 December', 5535],
] as const

export const MOST = Math.max(...WEEKS.map(([, shown]) => shown))
export const LEAST = Math.min(...WEEKS.map(([, shown]) => shown))
