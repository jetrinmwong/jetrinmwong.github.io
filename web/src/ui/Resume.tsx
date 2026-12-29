import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'
import type { Lang } from '../i18n'

const SOCIAL_LINKS: { id: string; label: string; href: string }[] = []
void SOCIAL_LINKS

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  kind?: 'edu' | 'work'
  doc?: { label: string; href: string }
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const LEO = { src: `${import.meta.env.BASE_URL}images/logos/leoburnett.png`, alt: 'Leo Burnett' }
const UIC = { src: `${import.meta.env.BASE_URL}images/logos/uic.png`, alt: 'University of Illinois Chicago' }
const CHULA = { src: `${import.meta.env.BASE_URL}images/logos/chula.png`, alt: 'Chulalongkorn University' }
const BBDO = { src: `${import.meta.env.BASE_URL}images/logos/bbdo.png`, alt: 'BBDO' }

const KIND: Record<Lang, Record<'edu' | 'work', string>> = {
  en: { edu: 'Education', work: 'Experience' },
  th: { edu: 'การศึกษา', work: 'ประสบการณ์' },
  zh: { edu: '學歷', work: '工作經歷' },
}

const RESUME: Record<Lang, { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: "Résumé",
    entries: [
      { period: "2020 – 2024", kind: 'edu', place: "University of Illinois Chicago · Chicago", logo: UIC, role: "BSc Psychology", points: ["Research Study Assistant · analyzed data from a 350-participant study", "Also: student org board member (content & social) / campus operations attendant"] },
      { period: "2021", kind: 'work', place: "Leo Burnett · Hong Kong", logo: LEO, role: "Strategic Planning Intern", points: ["Key client: AXA", "Work: competitor analysis / primary quantitative study / consumer insight"] },
      { period: "2025 – 2026", kind: 'edu', place: "Chulalongkorn University · Bangkok", logo: CHULA, role: "MA Strategic Communication Management", points: ["Independent study: what drives Thai consumers to buy functional beverages", "Work: consumer behavior research / statistical analysis"], doc: { label: "Read my independent study (PDF)", href: `${import.meta.env.BASE_URL}files/Jetrin_Michael_Wong_Independent_Study.pdf` } },
      { period: "2026", kind: 'work', place: "BBDO · Bangkok", logo: BBDO, role: "Strategic Planning Intern", points: ["Key clients: Suntory PepsiCo / Honda / Bangkok Bank", "Work: focus groups / social listening / competitor analysis / pitch strategy"] },
    ],
  },
  th: {
    title: "ประวัติ",
    entries: [
      { period: "2020 – 2024", kind: 'edu', place: "University of Illinois Chicago · ชิคาโก", logo: UIC, role: "ปริญญาตรี จิตวิทยา", points: ["ผู้ช่วยวิจัย · วิเคราะห์ข้อมูลงานวิจัยที่มีผู้เข้าร่วม 350 คน", "นอกจากนี้: กรรมการชมรมนักศึกษา (คอนเทนต์และโซเชียล) / เจ้าหน้าที่ฝ่ายปฏิบัติการในมหาวิทยาลัย"] },
      { period: "2021", kind: 'work', place: "Leo Burnett · ฮ่องกง", logo: LEO, role: "นักศึกษาฝึกงาน Strategic Planning", points: ["ลูกค้าหลัก: AXA", "งาน: วิเคราะห์คู่แข่ง / วิจัยเชิงปริมาณ / อินไซต์ผู้บริโภค"] },
      { period: "2025 – 2026", kind: 'edu', place: "จุฬาลงกรณ์มหาวิทยาลัย · กรุงเทพฯ", logo: CHULA, role: "ปริญญาโท การจัดการการสื่อสารเชิงกลยุทธ์", points: ["สารนิพนธ์: อะไรทำให้ผู้บริโภคไทยซื้อเครื่องดื่มฟังก์ชัน", "งาน: วิจัยพฤติกรรมผู้บริโภค / การวิเคราะห์ทางสถิติ"], doc: { label: "อ่านสารนิพนธ์ (PDF)", href: `${import.meta.env.BASE_URL}files/Jetrin_Michael_Wong_Independent_Study.pdf` } },
      { period: "2026", kind: 'work', place: "BBDO · กรุงเทพฯ", logo: BBDO, role: "นักศึกษาฝึกงาน Strategic Planning", points: ["ลูกค้าหลัก: Suntory PepsiCo / Honda / Bangkok Bank", "งาน: โฟกัสกรุ๊ป / Social Listening / วิเคราะห์คู่แข่ง / กลยุทธ์สำหรับงานพิตช์"] },
    ],
  },
  zh: {
    title: "履歷",
    entries: [
      { period: "2020 – 2024", kind: 'edu', place: "University of Illinois Chicago · 芝加哥", logo: UIC, role: "心理學學士", points: ["研究助理 · 分析 350 名參與者的研究數據", "另外：學生組織理事（內容及社交媒體）／校園營運助理"] },
      { period: "2021", kind: 'work', place: "Leo Burnett · 香港", logo: LEO, role: "策略企劃實習生", points: ["主要客戶：AXA", "工作：競爭對手分析／定量研究／消費者洞察"] },
      { period: "2025 – 2026", kind: 'edu', place: "朱拉隆功大學 · 曼谷", logo: CHULA, role: "策略傳播管理碩士", points: ["獨立研究：是甚麼驅使泰國消費者購買功能性飲品", "工作：消費者行為研究／統計分析"], doc: { label: "閱讀獨立研究 (PDF)", href: `${import.meta.env.BASE_URL}files/Jetrin_Michael_Wong_Independent_Study.pdf` } },
      { period: "2026", kind: 'work', place: "BBDO · 曼谷", logo: BBDO, role: "策略企劃實習生", points: ["主要客戶：Suntory PepsiCo／Honda／Bangkok Bank", "工作：焦點小組／社交聆聽／競爭對手分析／比稿策略"] },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index, lang }: { entry: ResumeEntry; index: number; lang: Lang }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
          {entry.kind && <span className={`tl-kind tl-kind-${entry.kind}`}>{KIND[lang][entry.kind]}</span>}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.doc && (
          <motion.a className="tl-doc" variants={itemV} href={entry.doc.href} target="_blank" rel="noopener noreferrer">
            {entry.doc.label} <span aria-hidden="true">→</span>
          </motion.a>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} lang={lang} />
        ))}
      </div>
    </section>
  )
}
