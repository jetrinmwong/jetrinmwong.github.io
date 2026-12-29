import type { Lang } from '../i18n'
// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  anchor?: number // which ## heading of the case to jump to (0 = first)
  primary?: boolean
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<Lang, WorksLang> = {
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit',
    detailPlaceholder: 'Case study coming soon',
    phImageLabel: 'Image',
    phButtonLabel: 'Link',
    countLabel: (n) => `${n} parts`,
    sections: [
      {
        id: 'brands',
        no: '01',
        title: 'Brands I’ve helped',
        tagline: '',
        groups: [
          { heading: 'Beverages', items: ['Suntory PepsiCo', 'ThaiBev', 'Singha'] },
          { heading: 'Automotive', items: ['Honda', 'Honda Big Bike'] },
          { heading: 'Financial services', items: ['AXA', 'Bangkok Bank'] },
        ],
      },
      { id: 'tea', no: '02', title: 'Tea+ Oolong Fruit Tea', tagline: 'Suntory PepsiCo · BBDO Bangkok · 2026', items: [
          { name: 'Problem · Insight · Strategy', meta: 'The thinking', slug: 'tea-plus' },
          { name: 'What came to life', meta: 'Campaign activation', slug: 'tea-plus', anchor: 3 },
          { name: 'A peek behind the curtain', meta: 'Research & planning', slug: 'tea-plus', anchor: 4 },
          { name: 'Read the full case', slug: 'tea-plus', primary: true },
        ] },
      { id: 'click', no: '03', title: 'Honda Click 160', tagline: 'Honda Thailand · BBDO Bangkok · 2026', items: [
          { name: 'Problem · Insight · Strategy', meta: 'The thinking', slug: 'click-160' },
          { name: 'What came to life', meta: 'Campaign activation', slug: 'click-160', anchor: 3 },
          { name: 'A peek behind the curtain', meta: 'Research & planning', slug: 'click-160', anchor: 4 },
          { name: 'Read the full case', slug: 'click-160', primary: true },
        ] },
    ],
  },
  th: {
    title: 'ผลงาน',
    closeLabel: 'กลับ',
    openLabel: 'ดูผลงาน',
    hint: 'เลื่อนต่อ',
    awardsLabel: 'รางวัล',
    visitLabel: 'เยี่ยมชม',
    detailPlaceholder: 'กรณีศึกษาเร็ว ๆ นี้',
    phImageLabel: 'รูปภาพ',
    phButtonLabel: 'ลิงก์',
    countLabel: (n) => `${n} ส่วน`,
    sections: [
      {
        id: 'brands',
        no: '01',
        title: 'แบรนด์ที่เคยร่วมงาน',
        tagline: '',
        groups: [
          { heading: 'เครื่องดื่ม', items: ['Suntory PepsiCo', 'ThaiBev', 'Singha'] },
          { heading: 'ยานยนต์', items: ['Honda', 'Honda Big Bike'] },
          { heading: 'บริการทางการเงิน', items: ['AXA', 'Bangkok Bank'] },
        ],
      },
      { id: 'tea', no: '02', title: 'Tea+ Oolong Fruit Tea', tagline: 'Suntory PepsiCo · BBDO Bangkok · 2026', items: [
          { name: 'ปัญหา · อินไซต์ · กลยุทธ์', meta: 'วิธีคิด', slug: 'tea-plus' },
          { name: 'สิ่งที่เกิดขึ้นจริง', meta: 'การทำแคมเปญ', slug: 'tea-plus', anchor: 3 },
          { name: 'เบื้องหลังการทำงาน', meta: 'วิจัยและวางแผน', slug: 'tea-plus', anchor: 4 },
          { name: 'อ่านเคสฉบับเต็ม', slug: 'tea-plus', primary: true },
        ] },
      { id: 'click', no: '03', title: 'Honda Click 160', tagline: 'Honda Thailand · BBDO Bangkok · 2026', items: [
          { name: 'ปัญหา · อินไซต์ · กลยุทธ์', meta: 'วิธีคิด', slug: 'click-160' },
          { name: 'สิ่งที่เกิดขึ้นจริง', meta: 'การทำแคมเปญ', slug: 'click-160', anchor: 3 },
          { name: 'เบื้องหลังการทำงาน', meta: 'วิจัยและวางแผน', slug: 'click-160', anchor: 4 },
          { name: 'อ่านเคสฉบับเต็ม', slug: 'click-160', primary: true },
        ] },
    ],
  },
  zh: {
    title: '作品',
    closeLabel: '返回',
    openLabel: '查看',
    hint: '繼續向下',
    awardsLabel: '獎項',
    visitLabel: '瀏覽',
    detailPlaceholder: '案例即將推出',
    phImageLabel: '圖片',
    phButtonLabel: '連結',
    countLabel: (n) => `${n} 部分`,
    sections: [
      {
        id: 'brands',
        no: '01',
        title: '合作過的品牌',
        tagline: '',
        groups: [
          { heading: '飲品', items: ['Suntory PepsiCo', 'ThaiBev', 'Singha'] },
          { heading: '汽車', items: ['Honda', 'Honda Big Bike'] },
          { heading: '金融服務', items: ['AXA', 'Bangkok Bank'] },
        ],
      },
      { id: 'tea', no: '02', title: 'Tea+ Oolong Fruit Tea', tagline: 'Suntory PepsiCo · BBDO Bangkok · 2026', items: [
          { name: '問題 · 洞察 · 策略', meta: '思考', slug: 'tea-plus' },
          { name: '落地執行', meta: '活動執行', slug: 'tea-plus', anchor: 3 },
          { name: '幕後花絮', meta: '研究與規劃', slug: 'tea-plus', anchor: 4 },
          { name: '閱讀完整案例', slug: 'tea-plus', primary: true },
        ] },
      { id: 'click', no: '03', title: 'Honda Click 160', tagline: 'Honda Thailand · BBDO Bangkok · 2026', items: [
          { name: '問題 · 洞察 · 策略', meta: '思考', slug: 'click-160' },
          { name: '落地執行', meta: '活動執行', slug: 'click-160', anchor: 3 },
          { name: '幕後花絮', meta: '研究與規劃', slug: 'click-160', anchor: 4 },
          { name: '閱讀完整案例', slug: 'click-160', primary: true },
        ] },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const BRAND_LOGOS: Record<string, string> = {
  'Suntory PepsiCo': 'suntory', ThaiBev: 'thaibev', Singha: 'singha', Honda: 'honda',
  'Honda Big Bike': 'honda', AXA: 'axa', 'Bangkok Bank': 'bangkokbank',
}

export const SECTION_COVERS: Record<string, string> = {
  tea: `${import.meta.env.BASE_URL}works/covers/tea.jpg`,
  click: `${import.meta.env.BASE_URL}works/covers/click.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
