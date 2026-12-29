// Languages the site can show. Brand names stay in English everywhere.
export type Lang = 'en' | 'th' | 'zh'

export const LANGS: { id: Lang; label: string; html: string }[] = [
  { id: 'en', label: 'EN', html: 'en' },
  { id: 'th', label: 'ไทย', html: 'th' },
  { id: 'zh', label: '中文', html: 'zh-Hant' },
]

export const UI: Record<
  Lang,
  {
    scroll: string
    role: string
    based: string
    connect: string
    email: string
    resume: string
    offClock: string
    switchLabel: string
  }
> = {
  en: {
    scroll: 'SCROLL',
    role: 'Strategic Planner',
    based: 'Bangkok-based · Chicago-bound',
    connect: "Let's connect.",
    email: 'Email',
    resume: 'Résumé (PDF)',
    offClock: 'Off the clock',
    switchLabel: 'Language',
  },
  th: {
    scroll: 'เลื่อนลง',
    role: 'นักวางแผนกลยุทธ์',
    based: 'อยู่กรุงเทพฯ · กำลังย้ายไปชิคาโก',
    connect: 'มาคุยกัน',
    email: 'อีเมล',
    resume: 'เรซูเม่ (PDF)',
    offClock: 'นอกเวลางาน',
    switchLabel: 'ภาษา',
  },
  zh: {
    scroll: '向下滾動',
    role: '策略企劃',
    based: '現居曼谷 · 即將前往芝加哥',
    connect: '保持聯繫',
    email: '電郵',
    resume: '履歷 (PDF)',
    offClock: '工作以外',
    switchLabel: '語言',
  },
}

export function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'en' || q === 'th' || q === 'zh') return q
    const s = window.localStorage.getItem('lang')
    if (s === 'en' || s === 'th' || s === 'zh') return s
  } catch {
    /* storage can be unavailable */
  }
  return 'en'
}
