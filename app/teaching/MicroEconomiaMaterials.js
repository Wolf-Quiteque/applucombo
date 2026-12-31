'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'
import app from './app.module.css'
import { quizzes } from './microQuizzes'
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
    downloadName: 'Capitulo 5 - Maximizacao das Utilidades e Escolhas.pptx',
    size: '440 KB',
    slides: 6,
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
  {
    id: 'cap6',
    section: 'aula',
    order: 5,
    chapter: 6,
    title_pt: 'Efeitos de Substituição e Efeitos de Rendimento',
    title_en: 'Substitution and Income Effects',
    subtitle_pt: 'Como os preços e o rendimento moldam a função de procura',
    subtitle_en: 'How prices and income shape the demand function',
    type: 'pptx',
    file: `${BASE}/CAP6_EFEITOS_DE_SUBSTITUICAO_E_RENDIMENTO.pptx`,
    downloadName: 'Capitulo 6 - Efeitos de Substituicao e Rendimento.pptx',
    size: '921 KB',
    slides: 10,
    isNew: true,
    topics_pt: [
      'Efeitos de um aumento do rendimento sobre a procura',
      'Exemplo Cobb-Douglas: efeito do rendimento (I) sobre a procura',
      'Bens normais e bens inferiores',
      'Efeitos de uma mudança no preço sobre as escolhas',
      'Efeito de substituição e efeito de rendimento',
      'Paradoxo de Giffen',
      'Procura compensada (Hicksiana) e não compensada (Marshalliana)',
      'Demonstração matemática do efeito de substituição e de rendimento',
    ],
    topics_en: [
      'Effects of an increase in income on demand',
      'Cobb-Douglas example: the income effect on demand',
      'Normal goods and inferior goods',
      'Effects of a price change on choices',
      'Substitution effect and income effect',
      'The Giffen paradox',
      'Compensated (Hicksian) and uncompensated (Marshallian) demand',
      'Mathematical derivation of the substitution and income effects',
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

// ---------- intro video (landscape on desktop, portrait on phones) ----------
function IntroVideo() {
  return (
    <>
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
    </>
  )
}

// ---------- page ----------
// Learning order: first get oriented (intro video, then the syllabus with
// grading and dates), then the lessons in chapter order. Each lesson has a
// quick quiz, listed in the same order under "Testes" (retrieval practice
// right after studying).
const TABS = [
  { id: 'aulas', icon: 'bi-collection', iconOn: 'bi-collection-fill', pt: 'Aulas', en: 'Lessons' },
  { id: 'testes', icon: 'bi-lightning-charge', iconOn: 'bi-lightning-charge-fill', pt: 'Testes', en: 'Quizzes' },
]

// Professor announcement shown once when the student enters the course.
// Change the text and bump `id` to show the note again to everyone.
const NOTICE = {
  id: 'prova-domingo',
  icon: 'bi-megaphone-fill',
  title_pt: 'Aviso: Prova',
  title_en: 'Notice: Exam',
  text_pt: 'A prova estará disponível no próximo Domingo e terão, ainda assim, uma semana para a completar.',
  text_en: 'The exam will be available next Sunday, and you will still have one week to complete it.',
  button_pt: 'Eu entendo',
  button_en: 'I understand',
}
const NOTICE_KEY = `micro.notice.${NOTICE.id}`

export default function MicroEconomiaMaterials({ language }) {
  const pt = language === 'pt'
  const [tab, setTab] = useState('aulas')
  const [sheets, setSheets] = useState([]) // stack of open sheets: { kind: 'lesson' | 'quiz' | 'viewer' | 'video', id }
  const [state, setState] = useState({})
  const [noticeOpen, setNoticeOpen] = useState(false)
  const noticePushed = useRef(false)

  useEffect(() => {
    setState(load())
    const t = sessionStorage.getItem('micro.tab')
    if (t && TABS.some((x) => x.id === t)) setTab(t)
    try {
      if (!noticePushed.current && !localStorage.getItem(NOTICE_KEY)) {
        noticePushed.current = true
        pushBack(() => setNoticeOpen(false)) // the Back button closes it without acknowledging
        setNoticeOpen(true)
      }
    } catch {}
  }, [])

  const finishQuiz = (id, score) =>
    setState((prev) => {
      const s = { ...prev, quiz: { ...prev.quiz, [id]: Math.max(score, prev.quiz?.[id] ?? 0) } }
      save(s)
      return s
    })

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

  const dismissNotice = () => {
    haptic()
    try {
      localStorage.setItem(NOTICE_KEY, '1')
    } catch {}
    goBack() // pops the pushed history entry -> closes the notice via the registered callback
  }

  const byOrder = (sec) => materials.filter((m) => m.section === sec).sort((a, b) => a.order - b.order)
  const lessons = byOrder('aula')
  const startHere = byOrder('programa')
  const quizIds = lessons.map((m) => m.id).filter((id) => quizzes[id])

  const LessonCell = ({ m, step }) => {
    const info = typeInfo[m.type]
    return (
      <div className={app.cell} style={{ padding: 0 }}>
        <button type="button" className={app.cellMain} onClick={() => open('lesson', m.id)}>
          <span className={app.lessonIcon} style={{ background: info.tint, color: info.color }}>
            <i className={`bi ${info.icon}`}></i>
            {step && <span className={app.stepBadge}>{step}</span>}
          </span>
          <span className={app.cellBody}>
            <span className={app.cellTitle}>
              {m.isNew && <span className={app.pill} style={{ background: '#dcfce7', color: '#15803d' }}>{pt ? 'NOVO' : 'NEW'}</span>}
              {pt ? m.title_pt : m.title_en}
            </span>
            <span className={app.cellSub}>{metaLine(m, pt)}</span>
          </span>
        </button>
        <a href={m.file} download={m.downloadName} className={`${app.iconBtn} me-3`} onClick={() => haptic()} aria-label={pt ? 'Baixar' : 'Download'}>
          <i className="bi bi-download"></i>
        </a>
      </div>
    )
  }

  // ---------- tabs ----------
  const Lessons = (
    <div className={app.tabPane}>
      <div className={app.greeting}>
        <h2>{pt ? 'Aulas' : 'Lessons'}</h2>
        <p>{pt ? 'Siga pela ordem: comece pela apresentação e pelo programa.' : 'Follow the order: start with the introduction and the syllabus.'}</p>
      </div>

      <div className={app.sectionLabel}>{pt ? 'Comece aqui' : 'Start here'}</div>
      <div className={app.group}>
        <button type="button" className={app.cell} onClick={() => open('video', 'intro')}>
          <span className={app.lessonIcon} style={{ background: '#e8effa', color: '#2563eb' }}>
            <i className="bi bi-play-circle-fill"></i>
          </span>
          <span className={app.cellBody}>
            <span className={app.cellTitle}>{pt ? 'Vídeo de apresentação' : 'Introduction video'}</span>
            <span className={app.cellSub}>{pt ? 'O que vamos estudar · 2 min' : 'What we will study · 2 min'}</span>
          </span>
          <i className={`bi bi-chevron-right ${app.chevron}`}></i>
        </button>
        {startHere.map((m) => <LessonCell key={m.id} m={m} />)}
      </div>

      <div className={app.sectionLabel}>{pt ? 'Material para aula' : 'Class materials'}</div>
      <div className={app.group}>
        {lessons.map((m, k) => <LessonCell key={m.id} m={m} step={k + 1} />)}
      </div>
    </div>
  )

  const Tests = (
    <div className={app.tabPane}>
      <div className={app.greeting}>
        <h2>{pt ? 'Testes rápidos' : 'Quick quizzes'}</h2>
        <p>{pt ? 'Faça o teste depois de estudar cada aula.' : 'Take each quiz after studying the lesson.'}</p>
      </div>
      <div className={`${app.group} mt-3`}>
        {quizIds.map((qid, k) => {
          const total = quizzes[qid].questions.length
          const best = state.quiz?.[qid]
          return (
            <button type="button" key={qid} className={app.cell} onClick={() => open('quiz', qid)}>
              <span className={app.avatar} style={{ background: 'linear-gradient(135deg,#20c997,#16a34a)' }}>{k + 1}</span>
              <span className={app.cellBody}>
                <span className={app.cellTitle}>{quizzes[qid].title}</span>
                <span className={app.cellSub}>
                  {total} {pt ? 'perguntas' : 'questions'}
                  {best !== undefined ? ` · ${pt ? 'melhor' : 'best'} ${best}/${total}` : ''}
                </span>
              </span>
              <span className="badge rounded-pill text-bg-primary">{best === undefined ? (pt ? 'Começar' : 'Start') : (pt ? 'Repetir' : 'Retry')}</span>
            </button>
          )
        })}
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
    if (sh.kind === 'video') {
      return (
        <Sheet key={idx} title={pt ? 'Vídeo de apresentação' : 'Introduction video'}>
          <IntroVideo />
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
        {tab === 'aulas' && Lessons}
        {tab === 'testes' && Tests}
      </div>

      <nav className={`${app.tabbar} d-md-none`} role="tablist">
        {TABS.map((t) => (
          <button type="button" key={t.id} role="tab" aria-selected={tab === t.id} className={`${app.tabItem} ${tab === t.id ? app.tabOn : ''}`} onClick={() => switchTab(t.id)}>
            <i className={`bi ${tab === t.id ? t.iconOn : t.icon}`}></i>
            {pt ? t.pt : t.en}
          </button>
        ))}
      </nav>

      {noticeOpen && (
        <div className={app.noticeWrap} role="dialog" aria-modal="true" aria-label={pt ? NOTICE.title_pt : NOTICE.title_en}>
          <div className={app.noticeCard}>
            <div className={app.noticeIcon}><i className={`bi ${NOTICE.icon}`}></i></div>
            <h3 className={app.noticeTitle}>{pt ? NOTICE.title_pt : NOTICE.title_en}</h3>
            <p className={app.noticeText}>{pt ? NOTICE.text_pt : NOTICE.text_en}</p>
            <button type="button" className={app.primaryBtn} onClick={dismissNotice}>
              {pt ? NOTICE.button_pt : NOTICE.button_en}
            </button>
          </div>
        </div>
      )}

      {sheets.map(renderSheet)}
    </div>
  )
}
