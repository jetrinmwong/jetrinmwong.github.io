import { Suspense, useEffect, useRef, useState } from 'react'
import { LANGS, UI, initialLang, type Lang } from './i18n'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import { useStore } from './store'

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}


const COPY: Record<Lang, { title: string; paragraphs: string[] }> = {
  "en": {
    "title": "About Michael",
    "paragraphs": [
      "Born in Thailand, raised in Hong Kong, but my passport says I'm American.",
      "Cultural identity crisis aside, I'm a strategic thinker with a background in psychology who enjoys understanding what makes people tick, and using data to find creative ways to change behavior."
    ]
  },
  "th": {
    "title": "รู้จัก Michael",
    "paragraphs": [
      "เกิดที่ไทย โตที่ฮ่องกง แต่พาสปอร์ตบอกว่าเป็นคนอเมริกัน",
      "พักเรื่องวิกฤตอัตลักษณ์ทางวัฒนธรรมไว้ก่อน ผมเป็นนักคิดเชิงกลยุทธ์ที่มีพื้นฐานด้านจิตวิทยา ชอบทำความเข้าใจว่าอะไรทำให้คนคิดและทำแบบที่เป็น และใช้ข้อมูลหาวิธีสร้างสรรค์เพื่อเปลี่ยนพฤติกรรม"
    ]
  },
  "zh": {
    "title": "關於 Michael",
    "paragraphs": [
      "在泰國出生，在香港長大，但護照上寫的是美國人。",
      "撇開文化身份的迷惘，我是一名有心理學背景的策略思考者，喜歡了解人們行為背後的動機，並運用數據尋找具創意的方法去改變行為。"
    ]
  }
}

// Interests shown under the contact photo. Add one object per photo (image goes in public/images/).
// Interests under the contact photo, per language. Add one object per photo (image in public/images/).
const INTERESTS: Record<Lang, { title: string; img: string; alt: string; text: string }[]> = {
  "en": [
    {
      "title": "Bouldering",
      "img": "images/climbing.jpg",
      "alt": "Michael bouldering on an indoor climbing wall",
      "text": "To me, bouldering is similar to strategy. You need to carefully plan each step and find creative ways to solve problems."
    },
    {"title": "Personal thoughts", "img": "", "alt": "", "text": "I’ve always believed good brands become an integral part of consumers’ lifestyles. Now that consumer behavior is shifting and we rely on AI for even the most mundane tasks, brands need to show up there too. That’s why I think GEO (generative engine optimization) will be the next skill every marketer will need."}
  ],
  "th": [
    {
      "title": "โบลเดอริ่ง",
      "img": "images/climbing.jpg",
      "alt": "Michael กำลังปีนผนังโบลเดอริ่งในร่ม",
      "text": "สำหรับผม โบลเดอริ่งก็เหมือนการวางกลยุทธ์ ต้องวางแผนทุกก้าวอย่างรอบคอบ และหาวิธีแก้ปัญหาอย่างสร้างสรรค์"
    },
    {"title": "ความคิดส่วนตัว", "img": "", "alt": "", "text": "ผมเชื่อมาตลอดว่าแบรนด์ที่ดีจะกลายเป็นส่วนสำคัญในไลฟ์สไตล์ของผู้บริโภค ตอนนี้พฤติกรรมผู้บริโภคกำลังเปลี่ยนไป เราพึ่งพา AI แม้แต่กับเรื่องเล็ก ๆ ในชีวิตประจำวัน แบรนด์จึงต้องปรากฏอยู่ตรงนั้นด้วย ผมจึงคิดว่า GEO (Generative Engine Optimization) จะเป็นทักษะต่อไปที่นักการตลาดทุกคนต้องมี"}
  ],
  "zh": [
    {
      "title": "抱石",
      "img": "images/climbing.jpg",
      "alt": "Michael 在室內攀石牆上抱石",
      "text": "對我來說，抱石和策略很相似：你需要仔細計劃每一步，並找出有創意的方法去解決問題。"
    },
    {"title": "個人想法", "img": "", "alt": "", "text": "我一直相信，好的品牌會成為消費者生活方式中不可或缺的一部分。如今消費者行為正在轉變，我們連最瑣碎的小事都依賴 AI，品牌也必須出現在那裡。所以我認為 GEO（生成式引擎優化）將會是每個行銷人下一個必備的技能。"}
  ]
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs } = COPY[lang]
  const aboutRef = useRef(null)
  // 触发起点提前：about 顶部位于视口 60% 处即开始（offset[0] 进度 0），到达顶部为进度 1
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start 0.42', 'start start'],
  })
  // 透明度在 about 顶部升到约 30vh 时归 0：起点 60%→进度 p 时顶部在 0.6×(1−p)，
  // 令 =0.3 解得 p=0.5，故 opacity 区间 [0, 0.5]
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  // 视差：标题上升更快、字距随滚动拉开；正文上升慢一点
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        ref={aboutRef}
        style={{ filter: blur, opacity }}
      >
        {/* 入场动画放内层，避免其 fill 锁住 opacity 覆盖外层滚动 opacity */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{UI[lang].scroll}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="lang-switch" role="group" aria-label={UI[lang].switchLabel}>
      {LANGS.map((l) => (
        <button key={l.id} className={l.id === lang ? 'is-on' : ''} aria-pressed={l.id === lang} onClick={() => onChange(l.id)}>
          {l.label}
        </button>
      ))}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.id === lang)!.html
    try {
      window.localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])
  const { scrollY } = useScroll()
  // 作品区蒙层：以作品区顶部从视口底进入到视口中部的进度，驱动 3D 渐暗 + 模糊
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)'] // 压暗减半（原 0.82）
  )
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  // 滚动渐暗：离开首屏后压暗 3D 场景，保证履历文字可读
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // 首屏滚动提示随之淡出
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // 首屏底部渐变底色：开始滑动后淡出
  const heroGradientOpacity = useTransform(scrollY, [0, 240], [1, 0])
  // 磨砂右轨：进入履历区后淡入（首屏不磨砂）
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // 首屏装饰画框/角标：滚动后淡出
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      {/* 加载遮罩：模型全部加载完成前覆盖全屏，完成后淡出 */}
      <LoadingScreen />

      {/* 固定的 3D 背景 */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* 滚动渐暗蒙层 */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* 作品区固定蒙层：仅压暗（减半），模糊先注释掉 */}
      <motion.div
        className="stage-fog"
        style={{ background: fogBg /* , backdropFilter: fogBlur, WebkitBackdropFilter: fogBlur */ }}
        aria-hidden="true"
      />

      {/* 固定磨砂右轨（进入履历区淡入） */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* 首屏底部渐变底色，滚动后淡出 —— 暂时注释查看效果 */}
      {/* <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      /> */}

      {/* 中英切换暂时隐藏，默认中文 */}
      <LangToggle lang={lang} onChange={setLang} />

      {/* 首屏装饰：发丝内框 + 四角定位标 + 角标元数据（随滚动淡出） */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Jetrin Michael Wong</span>
          <span>{UI[lang].role}</span>
        </div>
                <div className="hero-meta hm-right">{UI[lang].based}</div>
      </motion.div>

      {/* 全屏胶片噪点蒙层（multiply 混合） */}
      <NoiseOverlay />

      {/* 可滚动内容 */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
        <footer className="site-credit">
          <h2 className="contact-title">{UI[lang].connect}</h2>
          <figure className="me-photo">
            <img src={`${import.meta.env.BASE_URL}images/me-neon.jpg`} alt="Michael at night in front of a neon hot dog sign" loading="lazy" />
          </figure>
          <p className="contact-mail">wongjetrinmichael@gmail.com</p>
          <p className="contact-links"><a href="mailto:wongjetrinmichael@gmail.com">{UI[lang].email}</a> · <a href="https://www.linkedin.com/in/jetrin-michael-wong/" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={`${import.meta.env.BASE_URL}files/Jetrin_Michael_Wong_Resume.pdf`} target="_blank" rel="noopener">{UI[lang].resume}</a></p>
          <h3 className="off-title">{UI[lang].offClock}</h3>
          <div className="interests">
            {INTERESTS[lang].map((it) => (
              <figure className={it.img ? 'interest' : 'interest interest-text'} key={it.title}>
                {it.img && <img src={`${import.meta.env.BASE_URL}${it.img}`} alt={it.alt} loading="lazy" />}
                <figcaption><b>{it.title}</b>{it.text}</figcaption>
              </figure>
            ))}
          </div>
          <small className="made-by">3D résumé code by <a href="https://about.senbuzy.com" target="_blank" rel="noopener noreferrer">Sen Zheng</a> (MIT licence) · Built with <a href="https://github.com/nextwork-projects/3d-portfolio-tools" target="_blank" rel="noopener noreferrer">NextWork's 3D portfolio tools</a></small>
        </footer>
      </main>
    </>
  )
}
