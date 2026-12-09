'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import styles from './page.module.css'
import app from './app.module.css'
import { quizzes, calendar, grading } from './microQuizzes'
import { goBack, haptic, pushBack } from './appNav'

const BASE = '/assets/material/microeconomia'
const VIDEO = '/assets/video/microeconomia'
const STORE = 'micro2026'

// Sections are shown in this order. Inside each section, materials are
// listed by `order` (ascending) so learners can follow them in sequence.
const sections = [
  { id: 'aula', number: 1, title_pt: 'Material para aula', title_en: 'Class materials', icon: 'bi-easel2' },
  { id: 'exercicios', number: 2, title_pt: 'Exercícios e provas', title_en: 'Exercises and exams', icon: 'bi-pencil-square' },
  { id: 'programa', number: 3, title_pt: 'Programa e instruções', title_en: 'Syllabus and instructions', icon: 'bi-journal-text' },
  { id: 'consulta', number: 4, title_pt: 'Outros materiais de consulta', title_en: 'Other reference materials', icon: 'bi-bookmarks' },
]

const materials = [
  // 1. Material para aula
  {
    id: 'plano-aula-1',
    section: 'aula',
    order: 1,
    title_pt: 'Plano de Aula – Fundamentos da análise microeconómica',
    title_en: 'Lesson Plan – Foundations of microeconomic analysis',
    subtitle_pt: 'Paradoxo do valor e modelos de concorrência',
    subtitle_en: 'The paradox of value and models of competition',
    type: 'pdf',
    file: `${BASE}/PLANO_DE_AULA_MICRO_2026.pdf`,
    downloadName: 'Plano de Aula - Microeconomia 2026.pdf',
    size: '392 KB',
    pages: 18,
    topics_pt: [
      'Introdução à Microeconomia: conceito, objecto e problemas fundamentais',
      'Microeconomia e Macroeconomia',
      'O paradoxo do valor: água e diamantes',
      'Surgimento da Microeconomia',
      'Modelo de concorrência perfeita',
      'Modelo de concorrência pura e perfeita',
      'Aligeiramento das hipóteses de base: abordagens alternativas',
      'Actividades de aprendizagem e aplicações à economia angolana',
      'Tarefas para os estudantes',
    ],
    topics_en: [
      'Introduction to Microeconomics: concept, scope and fundamental problems',
      'Microeconomics and Macroeconomics',
      'The paradox of value: water and diamonds',
      'The emergence of Microeconomics',
      'The perfect competition model',
      'The pure and perfect competition model',
      'Relaxing the base assumptions: alternative approaches',
      'Learning activities and applications to the Angolan economy',
      'Student assignments',
    ],
  },
  {
    id: 'cap4',
    section: 'aula',
    order: 2,
    chapter: 4,
    title_pt: 'Preferências e Utilidades',
    title_en: 'Preferences and Utility',
    subtitle_pt: 'Axiomas da escolha racional',
    subtitle_en: 'Axioms of rational choice',
    type: 'pptx',
    file: `${BASE}/CAP2_PREFERENCIAS_E_UTILIDADES.pptx`,
    downloadName: 'Capitulo 4 - Preferencias e Utilidades.pptx',
    size: '1,1 MB',
    slides: 9,
    topics_pt: [
      'Axiomas da escolha racional: plenitude, transitividade e continuidade',
      'Características da função de utilidade',
      'Curvas de indiferença e taxa marginal de substituição (TMS)',
      'Exemplo prático: U(x,y) = x·y',
      'Função de utilidade Cobb-Douglas',
      'Substitutos perfeitos (função linear)',
      'Complementos perfeitos: U(x,y) = min(αx, βy)',
      'Utilidade CES (elasticidade de substituição constante)',
    ],
    topics_en: [
      'Axioms of rational choice: completeness, transitivity and continuity',
      'Properties of the utility function',
      'Indifference curves and the marginal rate of substitution (MRS)',
      'Worked example: U(x,y) = x·y',
      'Cobb-Douglas utility function',
      'Perfect substitutes (linear function)',
      'Perfect complements: U(x,y) = min(αx, βy)',
      'CES utility (constant elasticity of substitution)',
    ],
  },

  {
    id: 'cap5',
    section: 'aula',
    order: 3,
    chapter: 5,
    title_pt: 'Maximização das Utilidades e Escolhas',
    title_en: 'Utility Maximisation and Choice',
    subtitle_pt: 'Restrição orçamental e escolha óptima do consumidor',
    subtitle_en: 'Budget constraint and the consumer’s optimal choice',
    type: 'pptx',
    file: `${BASE}/CAP5_MAXIMIZACAO_DAS_UTILIDADES_E_ESCOLHAS.pptx`,
    video: 'cap5',
    downloadName: 'Capitulo 5 - Maximizacao das Utilidades e Escolhas.pptx',
    size: '315 KB',
    slides: 5,
    topics_pt: [
      'Restrição orçamental para dois bens: Px·X + Py·Y ≤ I',
      'Interceptos (I/Px e I/Py) e declive da linha de orçamento (−Px/Py)',
      'Altruísmo e escolhas que vão além da satisfação pessoal',
      'Condição de maximização da utilidade: TMS = Px/Py',
      'Condição de primeira ordem e condição de tangência',
      'Solução interior e solução de canto',
    ],
    topics_en: [
      'Budget constraint for two goods: Px·X + Py·Y ≤ I',
      'Intercepts (I/Px and I/Py) and slope of the budget line (−Px/Py)',
      'Altruism and choices beyond personal satisfaction',
      'Utility-maximisation condition: MRS = Px/Py',
      'First-order condition and tangency condition',
      'Interior and corner solutions',
    ],
  },
  {
    id: 'cap5b',
    section: 'aula',
    order: 4,
    chapter: 5,
    title_pt: 'Maximização das Utilidades e Escolhas (2.ª parte)',
    title_en: 'Utility Maximisation and Choice (part 2)',
    subtitle_pt: 'Utilidade indirecta, princípio do pagamento único e minimização da despesa',
    subtitle_en: 'Indirect utility, the lump-sum principle and expenditure minimisation',
    type: 'pptx',
    file: `${BASE}/CAP5_MAXIMIZACAO_DAS_UTILIDADES_E_ESCOLHAS_PARTE2.pptx`,
    downloadName: 'Capitulo 5 - Maximizacao das Utilidades e Escolhas (2a parte).pptx',
    size: '279 KB',
    slides: 5,
    isNew: true,
    topics_pt: [
      'Procura: exercícios com Cobb-Douglas, CES e complementos perfeitos (método de Lagrange)',
      'Função de utilidade indirecta: V(Px, Py, I)',
      'Estática comparativa: princípio do pagamento único (lump sum)',
      'Exemplo: imposto sobre um bem vs. imposto sobre o rendimento',
      'Minimização da despesa: o problema dual',
      'Função de despesa E(Px, Py, U) como inversa da utilidade indirecta',
      'Tarefa para casa: U(x, y) = min(x, 4y)',
    ],
    topics_en: [
      'Demand: exercises with Cobb-Douglas, CES and perfect complements (Lagrange method)',
      'Indirect utility function: V(Px, Py, I)',
      'Comparative statics: the lump-sum principle',
      'Example: tax on one good vs. income tax',
      'Expenditure minimisation: the dual problem',
      'Expenditure function E(Px, Py, U) as the inverse of indirect utility',
      'Homework: U(x, y) = min(x, 4y)',
    ],
  },

  // 3. Programa e instruções
  {
    id: 'programa-geral',
    section: 'programa',
    order: 1,
    title_pt: 'Programa Geral – Fundamentos de Microeconomia',
    title_en: 'General Syllabus – Fundamentals of Microeconomics',
    subtitle_pt: 'Capítulos, avaliação e calendário (actualizado a 4/12/2026)',
    subtitle_en: 'Chapters, assessment and calendar (updated 4/12/2026)',
    type: 'doc',
    file: `${BASE}/FUNDAMENTOS_DE_MICROECONOMIA_PROGRAMA_GERAL_4.12.26.doc`,
    downloadName: 'Fundamentos de Microeconomia - Programa Geral.doc',
    size: '209 KB',
    topics_pt: [
      'Parte I – Introdução (Cap. 1–3)',
      'Parte II – Escolha e Procura (Cap. 4–6)',
      'Parte III – Oferta e Produção (Cap. 7–9)',
      'Parte IV – Mercados Competitivos (Cap. 10–11)',
      'Parte V – Poder de Mercado (Cap. 12–13)',
      'Parte VI – Falhas do Mercado, Estratégias e Teoria dos Jogos (Cap. 14–16)',
      'Procedimento de avaliação',
      'Calendário das avaliações e do projecto individual',
    ],
    topics_en: [
      'Part I – Introduction (Ch. 1–3)',
      'Part II – Choice and Demand (Ch. 4–6)',
      'Part III – Supply and Production (Ch. 7–9)',
      'Part IV – Competitive Markets (Ch. 10–11)',
      'Part V – Market Power (Ch. 12–13)',
      'Part VI – Market Failures, Strategy and Game Theory (Ch. 14–16)',
      'Assessment procedure',
      'Assessment and individual project calendar',
    ],
  },
]

const typeInfo = {
  doc: { icon: 'bi-file-earmark-word-fill', color: '#2b579a', tint: '#e8effa', label: 'Word' },
  pptx: { icon: 'bi-file-earmark-slides-fill', color: '#d24726', tint: '#fcece6', label: 'PowerPoint' },
  pdf: { icon: 'bi-file-earmark-pdf-fill', color: '#c62828', tint: '#fdeaea', label: 'PDF' },
}

function previewUrl(m) {
  // Browsers display PDFs natively; Office files go through the Office web viewer.
  if (m.type === 'pdf') return encodeURI(m.file)
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(`${window.location.origin}${encodeURI(m.file)}`)}`
}

// ---------- local progress (kept in the student's browser) ----------
function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || {}
  } catch {
    return {}
  }
}
function save(state) {
  try {
    localStorage.setItem(STORE, JSON.stringify(state))
  } catch {}
}
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
function updateStreak(state, today) {
  const t = dayKey(today)
  if (state.lastVisit === t) return state
  const y = new Date(today)
  y.setDate(y.getDate() - 1)
  const streak = state.lastVisit === dayKey(y) ? (state.streak || 0) + 1 : 1
  return { ...state, lastVisit: t, streak, best: Math.max(streak, state.best || 0) }
}
const daysUntil = (iso, today) => Math.ceil((new Date(`${iso}T23:59:00`) - today) / 86400000)
const fmtDay = (iso, pt) => {
  const d = new Date(`${iso}T12:00:00`)
  return { day: d.getDate(), mon: d.toLocaleDateString(pt ? 'pt-PT' : 'en-GB', { month: 'short' }).replace('.', ''), wd: d.toLocaleDateString(pt ? 'pt-PT' : 'en-GB', { weekday: 'long' }) }
}
const metaLine = (m, pt) =>
  [
    m.chapter ? (pt ? `Capítulo ${m.chapter}` : `Chapter ${m.chapter}`) : null,
    typeInfo[m.type].label,
    m.slides ? `${m.slides} ${pt ? 'diapositivos' : 'slides'}` : m.pages ? `${m.pages} ${pt ? 'páginas' : 'pages'}` : m.size,
  ].filter(Boolean).join(' · ')

// ---------- bottom sheet (swipe down or Back to close) ----------
function Sheet({ title, full, onBack, children, right }) {
  const [dy, setDy] = useState(0)
  const start = useRef(null)
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])
  const onStart = (e) => (start.current = e.touches[0].clientY)
  const onMove = (e) => start.current !== null && setDy(Math.max(0, e.touches[0].clientY - start.current))
  const onEnd = () => {
    if (dy > 110) goBack()
    setDy(0)
    start.current = null
  }
  return (
    <>
      <div className={app.backdrop} onClick={goBack}></div>
      <div
        className={`${app.sheet} ${full ? app.sheetFull : ''}`}
        style={dy ? { transform: `translateY(${dy}px)`, transition: 'none' } : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}>
          <div className={app.handle}></div>
          <div className={app.sheetHead}>
            <button type="button" className={app.iconBtn} onClick={onBack || goBack} aria-label="Fechar">
              <i className="bi bi-x-lg"></i>
            </button>
            <strong className="flex-grow-1 text-truncate">{title}</strong>
            {right}
          </div>
        </div>
        <div className={app.sheetBody}>{children}</div>
      </div>
    </>
  )
}

// ---------- quiz ----------
function Quiz({ id, pt, best, onFinish }) {
  const quiz = quizzes[id]
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const total = quiz.questions.length
  const q = quiz.questions[i]

  const choose = (k) => {
    if (picked !== null) return
    setPicked(k)
    if (k === q.answer) {
      setScore((s) => s + 1)
      haptic(12)
    } else haptic([25, 40, 25])
  }
  const next = () => {
    if (i + 1 < total) {
      setI(i + 1)
      setPicked(null)
    } else {
      setDone(true)
      onFinish(score)
    }
  }
  const restart = () => {
    setI(0)
    setPicked(null)
    setScore(0)
    setDone(false)
  }

  if (done) {
    const ratio = score / total
    const stars = Math.round(ratio * 3)
    return (
      <div className={app.result}>
        <div style={{ fontSize: '3rem' }}>{ratio === 1 ? '🏆' : ratio >= 0.6 ? '🎉' : '📚'}</div>
        <div className={app.resultScore}>{score}/{total}</div>
        <div className={app.stars}>{'★'.repeat(stars)}<span style={{ color: '#d7dde6' }}>{'★'.repeat(3 - stars)}</span></div>
        <p className="fw-semibold mb-1">
          {ratio === 1 ? (pt ? 'Perfeito! Domina esta matéria.' : 'Perfect! You master this topic.')
            : ratio >= 0.6 ? (pt ? 'Bom trabalho! Reveja as que falhou.' : 'Good work! Review the ones you missed.')
            : (pt ? 'Reveja o material e tente de novo.' : 'Review the material and try again.')}
        </p>
        <small className="text-muted d-block mb-4">{pt ? 'Melhor resultado' : 'Best score'}: {Math.max(best ?? 0, score)}/{total}</small>
        <button type="button" className={app.primaryBtn} onClick={restart}>
          <i className="bi bi-arrow-repeat me-2"></i>{pt ? 'Repetir' : 'Try again'}
        </button>
        <button type="button" className="btn btn-link mt-2 text-decoration-none" onClick={goBack}>{pt ? 'Fechar' : 'Close'}</button>
      </div>
    )
  }

  return (
    <div>
      <div className="d-flex justify-content-between small text-muted mb-1">
        <span>{pt ? 'Pergunta' : 'Question'} {i + 1} {pt ? 'de' : 'of'} {total}</span>
        <span>✔ {score}</span>
      </div>
      <div className={app.quizProgress}><div style={{ width: `${((i + (picked !== null ? 1 : 0)) / total) * 100}%` }}></div></div>
      <div className={app.question}>{q.q}</div>
      {q.options.map((o, k) => {
        let cls = app.option
        if (picked !== null && k === q.answer) cls += ` ${app.optRight}`
        else if (picked === k) cls += ` ${app.optWrong}`
        return (
          <button type="button" key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null}>
            <span className={app.letter}>{picked !== null && k === q.answer ? <i className="bi bi-check-lg"></i> : picked === k ? <i className="bi bi-x-lg"></i> : 'ABCD'[k]}</span>
            {o}
          </button>
        )
      })}
      {picked !== null && (
        <div className={`${app.feedback} ${picked === q.answer ? app.feedbackRight : app.feedbackWrong}`}>
          <strong>{picked === q.answer ? (pt ? 'Certo! ' : 'Correct! ') : (pt ? 'Ainda não. ' : 'Not quite. ')}</strong>
          {q.why}
          <button type="button" className={`${app.primaryBtn} mt-3`} onClick={next}>
            {i + 1 < total ? (pt ? 'Seguinte' : 'Next') : (pt ? 'Ver resultado' : 'See result')}
            <i className="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
      )}
    </div>
  )
}

// ---------- lesson video (landscape on desktop, portrait on phones) ----------
function LessonVideo({ name, pt }) {
  return (
    <div className="mb-3">
      <div className="d-flex align-items-center gap-2 mb-2 small fw-semibold text-muted">
        <i className="bi bi-play-circle-fill" style={{ color: '#2563eb' }}></i>
        {pt ? 'Vídeo-aula · 3 min' : 'Video lesson · 3 min (Portuguese)'}
      </div>
      <div className={`d-none d-md-block ${styles.microVideoWide}`}>
        <video controls preload="metadata" poster={`${VIDEO}/${name}-landscape.jpg`} playsInline>
          <source src={`${VIDEO}/${name}-landscape.mp4`} type="video/mp4" />
        </video>
      </div>
      <div className={`d-md-none ${styles.microVideoTall}`} style={{ maxWidth: 'min(360px, 34vh)' }}>
        <video controls preload="metadata" poster={`${VIDEO}/${name}-portrait.jpg`} playsInline>
          <source src={`${VIDEO}/${name}-portrait.mp4`} type="video/mp4" />
        </video>
      </div>
    </div>
  )
}

// ---------- intro video ----------
function IntroVideo({ pt }) {
  return (
    <div className={styles.microHero}>
      <div className="row g-4 align-items-center">
        <div className="col-lg-7">
          <div className={`d-none d-md-block ${styles.microVideoWide}`}>
            <video controls preload="metadata" poster={`${VIDEO}/intro-landscape.jpg`} playsInline>
              <source src={`${VIDEO}/intro-landscape.mp4`} type="video/mp4" />
            </video>
          </div>
          <div className={`d-md-none ${styles.microVideoTall}`}>
            <video controls preload="metadata" poster={`${VIDEO}/intro-portrait.jpg`} playsInline>
              <source src={`${VIDEO}/intro-portrait.mp4`} type="video/mp4" />
            </video>
          </div>
        </div>
        <div className="col-lg-5">
          <span className={styles.microHeroKicker}>{pt ? 'Comece aqui' : 'Start here'}</span>
          <h2 className="fw-bold text-white mt-2 mb-2 h4">{pt ? 'Bem-vindo a Fundamentos de Microeconomia' : 'Welcome to Fundamentals of Microeconomics'}</h2>
          <p className={`${styles.microHeroText} d-none d-md-block`}>
            {pt
              ? 'Porque é que a água é barata e os diamantes são caros? Veja o vídeo de apresentação e descubra o que vamos estudar ao longo do semestre.'
              : 'Why is water cheap and diamonds expensive? Watch the introduction and find out what we will study this semester.'}
          </p>
          <div className={styles.microHeroTeacher}>
            <i className="bi bi-person-video3"></i>
            <div>
              <small>{pt ? 'Leccionado por' : 'Taught by'}</small>
              <strong>Lucombo Luveia, PhD</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------- "install the app" hint ----------
function InstallCard({ pt }) {
  const [prompt, setPrompt] = useState(null)
  const [ios, setIos] = useState(false)
  const [hidden, setHidden] = useState(true)
  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
    if (standalone || localStorage.getItem('teach.installDismissed')) return
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent)
    setIos(isIos)
    setHidden(!isIos)
    const h = (e) => {
      e.preventDefault()
      setPrompt(e)
      setHidden(false)
    }
    window.addEventListener('beforeinstallprompt', h)
    return () => window.removeEventListener('beforeinstallprompt', h)
  }, [])
  if (hidden) return null
  const dismiss = () => {
    localStorage.setItem('teach.installDismissed', '1')
    setHidden(true)
  }
  return (
    <div className={`${app.installCard} mt-3`}>
      <span className={app.avatar} style={{ background: 'linear-gradient(145deg,#2c4fa8,#0d1a4a)', color: '#ffca3a' }}>LL</span>
      <div className="flex-grow-1">
        <strong className="d-block">{pt ? 'Instale a app' : 'Install the app'}</strong>
        <small className="text-muted">
          {ios
            ? (pt ? 'Toque em Partilhar ⎋ e depois "Adicionar ao ecrã principal".' : 'Tap Share ⎋ then "Add to Home Screen".')
            : (pt ? 'Abra o curso directamente do ecrã principal.' : 'Open the course straight from your home screen.')}
        </small>
      </div>
      {prompt && (
        <button type="button" className="btn btn-primary btn-sm rounded-pill px-3" onClick={async () => { prompt.prompt(); await prompt.userChoice; dismiss() }}>
          {pt ? 'Instalar' : 'Install'}
        </button>
      )}
      <button type="button" className="btn btn-sm text-muted" onClick={dismiss} aria-label={pt ? 'Dispensar' : 'Dismiss'}><i className="bi bi-x-lg"></i></button>
    </div>
  )
}

// ---------- page ----------
const TABS = [
  { id: 'inicio', icon: 'bi-house-door', iconOn: 'bi-house-door-fill', pt: 'Início', en: 'Home' },
  { id: 'aulas', icon: 'bi-collection-play', iconOn: 'bi-collection-play-fill', pt: 'Aulas', en: 'Lessons' },
  { id: 'testes', icon: 'bi-lightning-charge', iconOn: 'bi-lightning-charge-fill', pt: 'Testes', en: 'Quizzes' },
  { id: 'agenda', icon: 'bi-calendar-event', iconOn: 'bi-calendar-event-fill', pt: 'Agenda', en: 'Calendar' },
]

export default function MicroEconomiaMaterials({ language }) {
  const pt = language === 'pt'
  const [tab, setTab] = useState('inicio')
  const [sheets, setSheets] = useState([]) // stack of open sheets: { kind: 'lesson' | 'quiz' | 'viewer', id }
  const [state, setState] = useState({})
  const [today, setToday] = useState(null)

  useEffect(() => {
    const now = new Date()
    setToday(now)
    const s = updateStreak(load(), now)
    save(s)
    setState(s)
    const t = sessionStorage.getItem('micro.tab')
    if (t && TABS.some((x) => x.id === t)) setTab(t)
  }, [])

  const update = (fn) =>
    setState((prev) => {
      const s = fn(prev)
      save(s)
      return s
    })
  const toggleDone = (id) => {
    haptic(10)
    update((s) => ({ ...s, done: { ...s.done, [id]: !s.done?.[id] } }))
  }
  const finishQuiz = (id, score) =>
    update((s) => ({ ...s, quiz: { ...s.quiz, [id]: Math.max(score, s.quiz?.[id] ?? 0) }, done: { ...s.done, [id]: true } }))

  const open = (kind, id) => {
    haptic()
    setSheets((st) => [...st, { kind, id }])
    pushBack(() => setSheets((st) => st.slice(0, -1)))
  }
  const switchTab = (id) => {
    haptic()
    setTab(id)
    sessionStorage.setItem('micro.tab', id)
    window.scrollTo(0, 0)
  }

  const learn = useMemo(() => materials.filter((m) => m.section === 'aula').sort((a, b) => a.order - b.order), [])
  const nextItem = learn.find((m) => !state.done?.[m.id])
  const doneCount = learn.filter((m) => state.done?.[m.id]).length
  const pct = learn.length ? Math.round((doneCount / learn.length) * 100) : 0
  const upcoming = today ? calendar.filter((c) => daysUntil(c.date, today) >= 0) : []
  const nextEvent = upcoming[0]
  const quizIds = Object.keys(quizzes)
  const quizDone = quizIds.filter((q) => state.quiz?.[q] !== undefined).length
  const newCount = materials.filter((m) => m.isNew && !state.done?.[m.id]).length
  const hour = today ? today.getHours() : 12
  const hello = pt ? (hour < 12 ? 'Bom dia' : hour < 19 ? 'Boa tarde' : 'Boa noite') : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  const LessonCell = ({ m }) => {
    const info = typeInfo[m.type]
    const isDone = !!state.done?.[m.id]
    const best = state.quiz?.[m.id]
    return (
      <button type="button" className={app.cell} onClick={() => open('lesson', m.id)}>
        <span className={app.lessonIcon} style={{ background: info.tint, color: info.color }}>
          <i className={`bi ${info.icon}`}></i>
          {isDone && <span className={app.doneBadge}><i className="bi bi-check-lg"></i></span>}
        </span>
        <span className={app.cellBody}>
          <span className={app.cellTitle}>
            {m.isNew && !isDone && <span className={app.pill} style={{ background: '#dcfce7', color: '#15803d' }}>{pt ? 'NOVO' : 'NEW'}</span>}
            {m.video && <span className={app.pill} style={{ background: '#dbeafe', color: '#1d4ed8' }}><i className="bi bi-play-fill"></i> {pt ? 'VÍDEO' : 'VIDEO'}</span>}
            {nextItem?.id === m.id && <span className={app.pill} style={{ background: '#fef3c7', color: '#a16207' }}>{pt ? 'A SEGUIR' : 'UP NEXT'}</span>}
            {pt ? m.title_pt : m.title_en}
          </span>
          <span className={app.cellSub}>{metaLine(m, pt)}</span>
        </span>
        {best !== undefined && (
          <span className="badge rounded-pill text-bg-light border"><i className="bi bi-trophy-fill text-warning me-1"></i>{best}/{quizzes[m.id].questions.length}</span>
        )}
        <i className={`bi bi-chevron-right ${app.chevron}`}></i>
      </button>
    )
  }

  // ---------- tabs ----------
  const Home = (
    <div className={app.tabPane}>
      <div className={app.greeting}>
        <h2>{hello} 👋</h2>
        <p>{pt ? 'Pronto para continuar a aprender?' : 'Ready to keep learning?'}</p>
      </div>
      <div className={`${app.pad} mt-3`}>
        {nextItem ? (
          <button type="button" className={app.continueCard} onClick={() => open('lesson', nextItem.id)}>
            <span className={app.playCircle}><i className="bi bi-play-fill"></i></span>
            <span className="flex-grow-1">
              <small>{doneCount === 0 ? (pt ? 'Comece por aqui' : 'Start here') : (pt ? 'Continuar' : 'Continue')}</small>
              <strong>{pt ? nextItem.title_pt : nextItem.title_en}</strong>
              <span style={{ opacity: 0.85, fontSize: '0.85rem' }}>{metaLine(nextItem, pt)}</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </button>
        ) : (
          <button type="button" className={app.continueCard} onClick={() => switchTab('testes')} style={{ background: 'linear-gradient(135deg,#16a34a,#0891b2)' }}>
            <span className={app.playCircle}><i className="bi bi-trophy-fill"></i></span>
            <span className="flex-grow-1">
              <small>{pt ? 'Parabéns' : 'Well done'}</small>
              <strong>{pt ? 'Concluiu todas as aulas! Teste os seus conhecimentos.' : 'All lessons done! Test your knowledge.'}</strong>
            </span>
            <i className="bi bi-chevron-right"></i>
          </button>
        )}
      </div>

      <div className={app.sectionLabel}>{pt ? 'O seu resumo' : 'Your summary'}</div>
      <div className={`${app.pad} ${app.statGrid}`}>
        <button type="button" className={app.stat} onClick={() => switchTab('aulas')}>
          <div className={styles.microRing} style={{ '--pct': pct, width: 44, height: 44 }}><span style={{ width: 34, height: 34, fontSize: '0.7rem' }}>{pct}%</span></div>
          <span className={app.statValue}>{doneCount}/{learn.length}</span>
          <span className={app.statLabel}>{pt ? 'aulas concluídas' : 'lessons done'}</span>
        </button>
        <div className={app.stat}>
          <span className={app.statIcon} style={{ background: 'linear-gradient(135deg,#ff9a3c,#ff5e3a)' }}><i className="bi bi-fire"></i></span>
          <span className={app.statValue}>{state.streak || 1} {(state.streak || 1) === 1 ? (pt ? 'dia' : 'day') : (pt ? 'dias' : 'days')}</span>
          <span className={app.statLabel}>{pt ? 'seguidos · recorde' : 'in a row · best'} {state.best || 1}</span>
        </div>
        <button type="button" className={app.stat} onClick={() => switchTab('agenda')}>
          <span className={app.statIcon} style={{ background: 'linear-gradient(135deg,#6a3df0,#2f6bff)' }}><i className="bi bi-calendar-event"></i></span>
          <span className={app.statValue}>{nextEvent ? (daysUntil(nextEvent.date, today) === 0 ? (pt ? 'Hoje' : 'Today') : `${daysUntil(nextEvent.date, today)} ${pt ? 'dias' : 'days'}`) : '—'}</span>
          <span className={app.statLabel}>{nextEvent ? nextEvent.title : (pt ? 'sem avaliações' : 'no assessments')}</span>
        </button>
        <button type="button" className={app.stat} onClick={() => switchTab('testes')}>
          <span className={app.statIcon} style={{ background: 'linear-gradient(135deg,#20c997,#16a34a)' }}><i className="bi bi-lightning-charge-fill"></i></span>
          <span className={app.statValue}>{quizDone}/{quizIds.length}</span>
          <span className={app.statLabel}>{pt ? 'testes rápidos feitos' : 'quick quizzes done'}</span>
        </button>
      </div>

      <div className={app.sectionLabel}>{pt ? 'Vídeo de apresentação' : 'Introduction video'}</div>
      <div className={app.pad}><IntroVideo pt={pt} /></div>

      {newCount > 0 && (
        <>
          <div className={app.sectionLabel}>{pt ? 'Novidades' : 'What’s new'}</div>
          <div className={app.group}>
            {materials.filter((m) => m.isNew && !state.done?.[m.id]).map((m) => <LessonCell key={m.id} m={m} />)}
          </div>
        </>
      )}
      <div className={app.pad}><InstallCard pt={pt} /></div>
    </div>
  )

  const Lessons = (
    <div className={app.tabPane}>
      <div className={`${app.greeting} d-md-none`}>
        <h2>{pt ? 'Aulas' : 'Lessons'}</h2>
        <p>{pt ? 'Siga os materiais pela ordem indicada.' : 'Follow the materials in order.'}</p>
      </div>
      {sections.map((section) => {
        const items = materials.filter((m) => m.section === section.id).sort((a, b) => a.order - b.order)
        return (
          <div key={section.id}>
            <div className={app.sectionLabel}>{section.number} · {pt ? section.title_pt : section.title_en}</div>
            <div className={app.group}>
              {items.length === 0 ? (
                <div className={app.emptyCell}><i className="bi bi-hourglass-split"></i>{pt ? 'Materiais disponíveis em breve.' : 'Materials coming soon.'}</div>
              ) : (
                items.map((m) => <LessonCell key={m.id} m={m} />)
              )}
            </div>
          </div>
        )
      })}
      <p className="text-muted small px-3 mt-3"><i className="bi bi-info-circle me-1"></i>{pt ? 'O seu progresso fica guardado neste dispositivo.' : 'Your progress is saved on this device.'}</p>
    </div>
  )

  const Tests = (
    <div className={app.tabPane}>
      <div className={app.greeting}>
        <h2>{pt ? 'Testes rápidos' : 'Quick quizzes'}</h2>
        <p>{pt ? 'Verifique o que aprendeu em menos de 2 minutos.' : 'Check what you learned in under 2 minutes.'}</p>
      </div>
      <div className={`${app.group} mt-3`}>
        {quizIds.map((qid) => {
          const m = materials.find((x) => x.id === qid)
          const total = quizzes[qid].questions.length
          const best = state.quiz?.[qid]
          return (
            <button type="button" key={qid} className={app.cell} onClick={() => open('quiz', qid)}>
              <span className={app.avatar} style={{ background: best === total ? 'linear-gradient(135deg,#f59e0b,#eab308)' : 'linear-gradient(135deg,#20c997,#16a34a)' }}>
                <i className={`bi ${best === total ? 'bi-trophy-fill' : 'bi-lightning-charge-fill'}`}></i>
              </span>
              <span className={app.cellBody}>
                <span className={app.cellTitle}>{quizzes[qid].title}</span>
                <span className={app.cellSub}>
                  {m?.chapter ? `${pt ? 'Capítulo' : 'Chapter'} ${m.chapter} · ` : ''}{total} {pt ? 'perguntas' : 'questions'}
                  {best !== undefined ? ` · ${pt ? 'melhor' : 'best'} ${best}/${total}` : ''}
                </span>
                {best !== undefined && (
                  <span className={app.quizProgress} style={{ display: 'block', marginTop: 6, marginBottom: 0, height: 4 }}><div style={{ width: `${(best / total) * 100}%` }}></div></span>
                )}
              </span>
              <span className="badge rounded-pill text-bg-primary">{best === undefined ? (pt ? 'Começar' : 'Start') : (pt ? 'Repetir' : 'Retry')}</span>
            </button>
          )
        })}
      </div>
    </div>
  )

  const Agenda = (
    <div className={app.tabPane}>
      <div className={app.greeting}>
        <h2>{pt ? 'Agenda' : 'Calendar'}</h2>
        <p>{pt ? 'Provas e entregas do projecto individual.' : 'Exams and individual project deadlines.'}</p>
      </div>
      {nextEvent && today && (
        <div className={`${app.pad} mt-3`}>
          <div className={app.countdown}>
            <div className={app.countNum}>{daysUntil(nextEvent.date, today)}<small>{daysUntil(nextEvent.date, today) === 1 ? (pt ? 'dia' : 'day') : (pt ? 'dias' : 'days')}</small></div>
            <div>
              <small style={{ color: '#bed2ff', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.72rem' }}>{pt ? 'Próxima avaliação' : 'Next assessment'}</small>
              <strong className="d-block fs-5">{nextEvent.title}</strong>
              <span style={{ color: '#bed2ff' }}>{fmtDay(nextEvent.date, pt).wd}, {fmtDay(nextEvent.date, pt).day} {fmtDay(nextEvent.date, pt).mon}{nextEvent.weight ? ` · ${nextEvent.weight}` : ''}</span>
            </div>
          </div>
        </div>
      )}
      <div className={app.sectionLabel}>{pt ? 'Calendário' : 'Calendar'}</div>
      <div className={app.group}>
        {calendar.map((c, k) => {
          const d = today ? daysUntil(c.date, today) : 1
          const f = fmtDay(c.date, pt)
          return (
            <div key={k} className={`${app.event} ${d < 0 ? app.eventPast : ''} ${c === nextEvent ? app.eventNext : ''}`}>
              <div className={app.eventDate}><b>{f.day}</b><span>{f.mon}</span></div>
              <div className="flex-grow-1">
                <div className="fw-semibold">{c.title}</div>
                <small className="text-muted">
                  <span className={app.pill} style={c.kind === 'prova' ? { background: '#fee2e2', color: '#b91c1c' } : { background: '#dbeafe', color: '#1d4ed8' }}>
                    {c.kind === 'prova' ? (pt ? 'PROVA' : 'EXAM') : (pt ? 'PROJECTO' : 'PROJECT')}
                  </span>
                  {c.weight}
                </small>
              </div>
              {d >= 0 && d <= 7 && <span className="badge rounded-pill text-bg-warning">{d === 0 ? (pt ? 'hoje' : 'today') : `${d}d`}</span>}
            </div>
          )
        })}
      </div>
      <div className={app.sectionLabel}>{pt ? 'Como é avaliado' : 'How you are graded'}</div>
      <div className={app.pad}>
        <div className={app.card}>
          <div className={app.gradeBar}>
            {grading.map((g) => <div key={g.label} style={{ width: `${g.value}%`, background: g.color }}></div>)}
          </div>
          {grading.map((g) => (
            <div key={g.label} className="d-flex align-items-center gap-2 py-1">
              <span style={{ width: 12, height: 12, borderRadius: 4, background: g.color, display: 'inline-block' }}></span>
              <span className="flex-grow-1">{g.label}</span>
              <strong>{g.value}%</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // ---------- sheets ----------
  const renderSheet = (sh, idx) => {
    const m = materials.find((x) => x.id === sh.id)
    if (sh.kind === 'quiz') {
      return (
        <Sheet key={idx} full title={`${pt ? 'Teste rápido' : 'Quick quiz'} · ${quizzes[sh.id].title}`}>
          <Quiz id={sh.id} pt={pt} best={state.quiz?.[sh.id]} onFinish={(sc) => finishQuiz(sh.id, sc)} />
        </Sheet>
      )
    }
    if (sh.kind === 'viewer') {
      return (
        <Sheet
          key={idx}
          full
          title={pt ? m.title_pt : m.title_en}
          right={<a href={m.file} download={m.downloadName} className={app.iconBtn} aria-label={pt ? 'Baixar' : 'Download'}><i className="bi bi-download"></i></a>}
        >
          <iframe className={app.viewer} src={previewUrl(m)} title={pt ? m.title_pt : m.title_en} allowFullScreen></iframe>
          <small className="text-muted d-block mt-2">{pt ? 'Se a pré-visualização não carregar, use o botão de download.' : 'If the preview does not load, use the download button.'}</small>
        </Sheet>
      )
    }
    const info = typeInfo[m.type]
    const isDone = !!state.done?.[m.id]
    const topics = pt ? m.topics_pt : m.topics_en
    const hasQuiz = !!quizzes[m.id]
    const best = state.quiz?.[m.id]
    return (
      <Sheet key={idx} title={pt ? m.title_pt : m.title_en}>
        <div className="d-flex align-items-center gap-3 mb-3">
          <span className={app.lessonIcon} style={{ background: info.tint, color: info.color, width: 60, height: 60, fontSize: '1.9rem', borderRadius: 18 }}>
            <i className={`bi ${info.icon}`}></i>
          </span>
          <div className="min-w-0">
            <div className="small text-muted">{metaLine(m, pt)} · {m.size}</div>
            <div className="fw-bold fs-5 lh-sm">{pt ? m.title_pt : m.title_en}</div>
            {m.subtitle_pt && <div className="text-muted small">{pt ? m.subtitle_pt : m.subtitle_en}</div>}
          </div>
        </div>
        {m.video && <LessonVideo name={m.video} pt={pt} />}
        <div className={app.actionGrid}>
          <button type="button" className={app.action} onClick={() => open('viewer', m.id)}>
            <i className="bi bi-eye"></i>{pt ? 'Ver' : 'View'}
          </button>
          <a className={app.action} href={m.file} download={m.downloadName} onClick={() => haptic()}>
            <i className="bi bi-download"></i>{pt ? 'Baixar' : 'Download'}
          </a>
          {hasQuiz ? (
            <button type="button" className={app.action} onClick={() => open('quiz', m.id)}>
              <i className="bi bi-lightning-charge-fill"></i>{best !== undefined ? `${best}/${quizzes[m.id].questions.length}` : (pt ? 'Teste' : 'Quiz')}
            </button>
          ) : (
            <button
              type="button"
              className={app.action}
              onClick={() => {
                const url = `${window.location.origin}${encodeURI(m.file)}`
                if (navigator.share) navigator.share({ title: pt ? m.title_pt : m.title_en, url }).catch(() => {})
                else navigator.clipboard?.writeText(url)
              }}
            >
              <i className="bi bi-share"></i>{pt ? 'Partilhar' : 'Share'}
            </button>
          )}
        </div>
        {topics.length > 0 && (
          <>
            <div className={app.sectionLabel} style={{ margin: '0.5rem 0.25rem 0.5rem' }}>{pt ? 'Conteúdo' : 'Contents'}</div>
            <div className={`${app.card} mb-3`}>
              <ol className={app.topicList}>{topics.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          </>
        )}
        {m.section === 'aula' && (
          <button type="button" className={`${app.doneBtn} ${isDone ? app.doneBtnOn : ''}`} onClick={() => toggleDone(m.id)} aria-pressed={isDone}>
            <i className={`bi ${isDone ? 'bi-check-circle-fill' : 'bi-circle'} me-2`}></i>
            {isDone ? (pt ? 'Aula concluída' : 'Lesson done') : (pt ? 'Marcar como concluída' : 'Mark as done')}
          </button>
        )}
      </Sheet>
    )
  }

  return (
    <div>
      <div className="d-none d-md-flex justify-content-center">
        <div className={app.segmented} role="tablist">
          {TABS.map((t) => (
            <button type="button" key={t.id} role="tab" aria-selected={tab === t.id} className={`${app.segment} ${tab === t.id ? app.segmentOn : ''}`} onClick={() => switchTab(t.id)}>
              <i className={`bi ${tab === t.id ? t.iconOn : t.icon} me-2`}></i>{pt ? t.pt : t.en}
            </button>
          ))}
        </div>
      </div>

      <div key={tab}>
        {tab === 'inicio' && Home}
        {tab === 'aulas' && Lessons}
        {tab === 'testes' && Tests}
        {tab === 'agenda' && Agenda}
      </div>

      <nav className={`${app.tabbar} d-md-none`} role="tablist">
        {TABS.map((t) => (
          <button type="button" key={t.id} role="tab" aria-selected={tab === t.id} className={`${app.tabItem} ${tab === t.id ? app.tabOn : ''}`} onClick={() => switchTab(t.id)}>
            <i className={`bi ${tab === t.id ? t.iconOn : t.icon}`}></i>
            {pt ? t.pt : t.en}
            {t.id === 'aulas' && newCount > 0 && <span className={app.tabDot}>{newCount}</span>}
          </button>
        ))}
      </nav>

      {sheets.map(renderSheet)}
    </div>
  )
}
