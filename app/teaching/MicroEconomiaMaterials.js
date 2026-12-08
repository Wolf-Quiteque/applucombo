'use client'

import { useEffect, useMemo, useState } from 'react'
import styles from './page.module.css'
import { quizzes, calendar, grading } from './microQuizzes'

const BASE = '/assets/material/microeconomia'
const VIDEO = '/assets/video/microeconomia'
const STORE = 'micro2026'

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
    size: '315 KB',
    slides: 5,
    isNew: true,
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
  doc: { icon: 'bi-file-earmark-word-fill', color: '#2b579a', label: 'Word' },
  pptx: { icon: 'bi-file-earmark-slides-fill', color: '#d24726', label: 'PowerPoint' },
  pdf: { icon: 'bi-file-earmark-pdf-fill', color: '#c62828', label: 'PDF' },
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
const dayKey = (d) => d.toISOString().slice(0, 10)
function updateStreak(state, today) {
  const t = dayKey(today)
  if (state.lastVisit === t) return state
  const y = new Date(today)
  y.setDate(y.getDate() - 1)
  const streak = state.lastVisit === dayKey(y) ? (state.streak || 0) + 1 : 1
  return { ...state, lastVisit: t, streak, best: Math.max(streak, state.best || 0) }
}
const daysUntil = (iso, today) => {
  const d = new Date(`${iso}T23:59:00`)
  return Math.ceil((d - today) / 86400000)
}
const fmtDate = (iso, pt) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(pt ? 'pt-PT' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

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
          <h2 className="fw-bold text-white mt-2 mb-3">{pt ? 'Bem-vindo a Fundamentos de Microeconomia' : 'Welcome to Fundamentals of Microeconomics'}</h2>
          <p className={styles.microHeroText}>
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
    if (k === q.answer) setScore((s) => s + 1)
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
    const pct = Math.round((score / total) * 100)
    const msg = pct === 100 ? (pt ? 'Perfeito! Domina esta matéria.' : 'Perfect! You master this topic.')
      : pct >= 60 ? (pt ? 'Bom trabalho! Reveja as que falhou.' : 'Good work! Review the ones you missed.')
      : (pt ? 'Reveja o material e tente de novo.' : 'Review the material and try again.')
    return (
      <div className={`${styles.microQuiz} text-center`}>
        <div className={styles.microQuizScore}>{score}/{total}</div>
        <div className="fs-3 mb-1">{'★'.repeat(Math.round((score / total) * 3)).padEnd(3, '☆')}</div>
        <p className="mb-1 fw-semibold">{msg}</p>
        {best !== undefined && <small className="text-muted d-block mb-3">{pt ? 'Melhor resultado' : 'Best score'}: {Math.max(best, score)}/{total}</small>}
        <button type="button" className="btn btn-primary" onClick={restart}>
          <i className="bi bi-arrow-repeat me-1"></i>{pt ? 'Repetir' : 'Try again'}
        </button>
      </div>
    )
  }

  return (
    <div className={styles.microQuiz}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <strong className="text-primary"><i className="bi bi-lightning-charge-fill me-1"></i>{pt ? 'Teste rápido' : 'Quick quiz'}: {quiz.title}</strong>
        <small className="text-muted">{i + 1}/{total}</small>
      </div>
      <div className="progress mb-3" style={{ height: 6 }}>
        <div className="progress-bar" style={{ width: `${(i / total) * 100}%` }}></div>
      </div>
      <p className="fw-semibold fs-5 mb-3">{q.q}</p>
      <div className="d-grid gap-2">
        {q.options.map((o, k) => {
          let cls = styles.microOption
          if (picked !== null && k === q.answer) cls += ` ${styles.microOptionRight}`
          else if (picked === k) cls += ` ${styles.microOptionWrong}`
          return (
            <button type="button" key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null}>
              <span className={styles.microOptionLetter}>{'ABCD'[k]}</span>
              {o}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className={`mt-3 ${styles.microExplain} ${picked === q.answer ? styles.microExplainRight : styles.microExplainWrong}`}>
          <strong>{picked === q.answer ? (pt ? 'Certo! ' : 'Correct! ') : (pt ? 'Ainda não. ' : 'Not quite. ')}</strong>
          {q.why}
          <div className="text-end mt-2">
            <button type="button" className="btn btn-sm btn-primary" onClick={next}>
              {i + 1 < total ? (pt ? 'Seguinte' : 'Next') : (pt ? 'Ver resultado' : 'See result')}
              <i className="bi bi-arrow-right ms-1"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------- dashboard ----------
function Dashboard({ pt, state, today, onContinue, nextItem }) {
  const learn = materials.filter((m) => m.section === 'aula')
  const doneCount = learn.filter((m) => state.done?.[m.id]).length
  const pct = learn.length ? Math.round((doneCount / learn.length) * 100) : 0
  const upcoming = today ? calendar.filter((c) => daysUntil(c.date, today) >= 0) : []
  const nextEvent = upcoming[0]
  const quizIds = Object.keys(quizzes)
  const quizDone = quizIds.filter((q) => state.quiz?.[q] !== undefined).length
  const [showCal, setShowCal] = useState(false)

  return (
    <div className="mb-5">
      <div className="row g-3">
        <div className="col-md-6 col-xl-3">
          <div className={styles.microStat}>
            <div className={styles.microRing} style={{ '--pct': pct }}>
              <span>{pct}%</span>
            </div>
            <div>
              <small>{pt ? 'O seu progresso' : 'Your progress'}</small>
              <strong>{doneCount}/{learn.length} {pt ? 'aulas concluídas' : 'lessons done'}</strong>
              {nextItem && (
                <button type="button" className="btn btn-link p-0 text-decoration-none" onClick={onContinue}>
                  {pt ? 'Continuar' : 'Continue'} <i className="bi bi-arrow-right"></i>
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className={styles.microStat}>
            <div className={styles.microStatIcon} style={{ background: 'linear-gradient(135deg,#ff9a3c,#ff5e3a)' }}>
              <i className="bi bi-fire"></i>
            </div>
            <div>
              <small>{pt ? 'Sequência de visitas' : 'Visit streak'}</small>
              <strong>{state.streak || 1} {(state.streak || 1) === 1 ? (pt ? 'dia' : 'day') : (pt ? 'dias' : 'days')}</strong>
              <small className="text-muted">{pt ? 'Recorde' : 'Best'}: {state.best || 1}</small>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className={styles.microStat}>
            <div className={styles.microStatIcon} style={{ background: 'linear-gradient(135deg,#6f42c1,#0d6efd)' }}>
              <i className="bi bi-calendar-event"></i>
            </div>
            <div>
              <small>{pt ? 'Próxima avaliação' : 'Next assessment'}</small>
              {nextEvent ? (
                <>
                  <strong>{nextEvent.title}</strong>
                  <small className="text-muted">
                    {daysUntil(nextEvent.date, today) === 0
                      ? (pt ? 'Hoje!' : 'Today!')
                      : `${pt ? 'Faltam' : 'In'} ${daysUntil(nextEvent.date, today)} ${pt ? 'dias' : 'days'}`} · {fmtDate(nextEvent.date, pt)}
                  </small>
                </>
              ) : (
                <strong>—</strong>
              )}
              <button type="button" className="btn btn-link p-0 text-decoration-none" onClick={() => setShowCal(!showCal)}>
                {showCal ? (pt ? 'Fechar calendário' : 'Hide calendar') : (pt ? 'Ver calendário' : 'View calendar')}
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className={styles.microStat}>
            <div className={styles.microStatIcon} style={{ background: 'linear-gradient(135deg,#20c997,#198754)' }}>
              <i className="bi bi-lightning-charge-fill"></i>
            </div>
            <div>
              <small>{pt ? 'Testes rápidos' : 'Quick quizzes'}</small>
              <strong>{quizDone}/{quizIds.length} {pt ? 'feitos' : 'done'}</strong>
              <small className="text-muted">
                {quizIds.map((q) => (state.quiz?.[q] !== undefined ? '★' : '☆')).join(' ')}
              </small>
            </div>
          </div>
        </div>
      </div>

      {showCal && (
        <div className={`mt-3 ${styles.microCalendar}`}>
          <div className="row g-4">
            <div className="col-lg-7">
              <h3 className="h6 fw-bold mb-3"><i className="bi bi-calendar3 me-2"></i>{pt ? 'Calendário das avaliações' : 'Assessment calendar'}</h3>
              <ul className={styles.microTimeline}>
                {calendar.map((c, k) => {
                  const d = today ? daysUntil(c.date, today) : 1
                  const st = d < 0 ? 'past' : c === nextEvent ? 'next' : 'future'
                  return (
                    <li key={k} className={styles[`microTl_${st}`]}>
                      <span className={styles.microTlDate}>{fmtDate(c.date, pt)}</span>
                      <span className={`badge ${c.kind === 'prova' ? 'bg-danger' : 'bg-primary'} me-2`}>{c.kind === 'prova' ? (pt ? 'Prova' : 'Exam') : (pt ? 'Projecto' : 'Project')}</span>
                      {c.title}
                      {c.weight && <small className="text-muted ms-2">({c.weight})</small>}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="col-lg-5">
              <h3 className="h6 fw-bold mb-3"><i className="bi bi-pie-chart me-2"></i>{pt ? 'Como é avaliado' : 'How you are graded'}</h3>
              <div className={styles.microGradeBar}>
                {grading.map((g) => (
                  <div key={g.label} style={{ width: `${g.value}%`, background: g.color }} title={`${g.label}: ${g.value}%`}></div>
                ))}
              </div>
              <ul className="list-unstyled mt-3 mb-0">
                {grading.map((g) => (
                  <li key={g.label} className="d-flex align-items-center gap-2 mb-1">
                    <span style={{ width: 12, height: 12, borderRadius: 3, background: g.color, display: 'inline-block' }}></span>
                    <span className="flex-grow-1">{g.label}</span>
                    <strong>{g.value}%</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------- page ----------
export default function MicroEconomiaMaterials({ language }) {
  const pt = language === 'pt'
  const [openTopics, setOpenTopics] = useState(null)
  const [preview, setPreview] = useState(null)
  const [quizOpen, setQuizOpen] = useState(null)
  const [state, setState] = useState({})
  const [today, setToday] = useState(null)
  const [flash, setFlash] = useState(null)

  // Read saved progress after mount (localStorage is browser-only)
  useEffect(() => {
    const now = new Date()
    setToday(now)
    const s = updateStreak(load(), now)
    save(s)
    setState(s)
  }, [])

  const update = (fn) =>
    setState((prev) => {
      const s = fn(prev)
      save(s)
      return s
    })
  const toggleDone = (id) => update((s) => ({ ...s, done: { ...s.done, [id]: !s.done?.[id] } }))
  const finishQuiz = (id, score) =>
    update((s) => ({ ...s, quiz: { ...s.quiz, [id]: Math.max(score, s.quiz?.[id] ?? 0) }, done: { ...s.done, [id]: true } }))

  const learnOrder = useMemo(() => materials.filter((m) => m.section === 'aula').sort((a, b) => a.order - b.order), [])
  const nextItem = learnOrder.find((m) => !state.done?.[m.id])
  const goNext = () => {
    if (!nextItem) return
    document.getElementById(`mat-${nextItem.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setFlash(nextItem.id)
    setTimeout(() => setFlash(null), 1800)
  }

  return (
    <div>
      <IntroVideo pt={pt} />
      <Dashboard pt={pt} state={state} today={today} onContinue={goNext} nextItem={nextItem} />

      <p className="text-muted mb-4">
        {pt
          ? 'Siga os materiais pela ordem indicada. Marque cada aula como concluída e faça o teste rápido para verificar o que aprendeu.'
          : 'Follow the materials in order. Mark each lesson as done and take the quick quiz to check what you learned.'}
      </p>

      {sections.map((section) => {
        const items = materials
          .filter((m) => m.section === section.id)
          .sort((a, b) => a.order - b.order)

        return (
          <section key={section.id} className="mb-5">
            <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
              <span className={styles.microSectionNumber}>{section.number}</span>
              <i className={`bi ${section.icon} text-primary`}></i>
              {pt ? section.title_pt : section.title_en}
            </h2>

            {items.length === 0 ? (
              <div className={`text-muted ${styles.microEmpty}`}>
                <i className="bi bi-hourglass-split me-2"></i>
                {pt ? 'Materiais disponíveis em breve.' : 'Materials coming soon.'}
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {items.map((m, index) => {
                  const info = typeInfo[m.type]
                  const topics = pt ? m.topics_pt : m.topics_en
                  const topicsOpen = openTopics === m.id
                  const previewOpen = preview === m.id
                  const isDone = !!state.done?.[m.id]
                  const hasQuiz = !!quizzes[m.id]
                  const qOpen = quizOpen === m.id
                  const best = state.quiz?.[m.id]
                  const isNext = section.id === 'aula' && nextItem?.id === m.id

                  return (
                    <div
                      key={m.id}
                      id={`mat-${m.id}`}
                      className={`card border-0 shadow-sm ${styles.microCard} ${isDone ? styles.microCardDone : ''} ${flash === m.id ? styles.microCardFlash : ''}`}
                    >
                      <div className="card-body p-4">
                        <div className="d-flex align-items-start gap-3 flex-wrap flex-md-nowrap">
                          <div className={styles.microIcon} style={{ color: info.color }}>
                            <i className={`bi ${info.icon}`}></i>
                          </div>

                          <div className="flex-grow-1">
                            <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                              <span className="badge bg-dark">{index + 1}</span>
                              {m.chapter && (
                                <span className="badge bg-primary">{pt ? `Capítulo ${m.chapter}` : `Chapter ${m.chapter}`}</span>
                              )}
                              {m.isNew && <span className="badge bg-success">{pt ? 'Novo' : 'New'}</span>}
                              {isNext && <span className="badge bg-warning text-dark">{pt ? 'Próximo passo' : 'Up next'}</span>}
                              <span className="badge bg-light text-dark border">{info.label}</span>
                              {best !== undefined && (
                                <span className="badge bg-info text-dark">
                                  <i className="bi bi-trophy-fill me-1"></i>{best}/{quizzes[m.id].questions.length}
                                </span>
                              )}
                            </div>
                            <h3 className="h5 fw-bold mb-1">{pt ? m.title_pt : m.title_en}</h3>
                            {m.subtitle_pt && <p className="text-muted mb-1">{pt ? m.subtitle_pt : m.subtitle_en}</p>}
                            <small className="text-muted">
                              {m.slides ? `${m.slides} ${pt ? 'diapositivos' : 'slides'} · ` : ''}
                              {m.pages ? `${m.pages} ${pt ? 'páginas' : 'pages'} · ` : ''}
                              {m.size}
                            </small>
                          </div>

                          <div className="d-flex gap-2 flex-wrap">
                            <button
                              type="button"
                              className={`btn ${previewOpen ? 'btn-secondary' : 'btn-outline-primary'}`}
                              onClick={() => setPreview(previewOpen ? null : m.id)}
                              aria-expanded={previewOpen}
                            >
                              <i className={`bi ${previewOpen ? 'bi-x-lg' : 'bi-eye'} me-1`}></i>
                              {previewOpen ? (pt ? 'Fechar' : 'Close') : pt ? 'Ver online' : 'View online'}
                            </button>
                            <a href={m.file} download={m.downloadName} className="btn btn-primary">
                              <i className="bi bi-download me-1"></i>
                              {pt ? 'Baixar' : 'Download'}
                            </a>
                          </div>
                        </div>

                        <div className="mt-3 d-flex align-items-center gap-3 flex-wrap">
                          {topics.length > 0 && (
                            <button
                              type="button"
                              className="btn btn-link p-0 text-decoration-none"
                              onClick={() => setOpenTopics(topicsOpen ? null : m.id)}
                              aria-expanded={topicsOpen}
                            >
                              <i className={`bi ${topicsOpen ? 'bi-chevron-up' : 'bi-chevron-down'} me-1`}></i>
                              {pt ? 'Conteúdo' : 'Contents'} ({topics.length})
                            </button>
                          )}
                          {hasQuiz && (
                            <button
                              type="button"
                              className={`btn btn-sm ${qOpen ? 'btn-secondary' : 'btn-outline-success'}`}
                              onClick={() => setQuizOpen(qOpen ? null : m.id)}
                            >
                              <i className={`bi ${qOpen ? 'bi-x-lg' : 'bi-lightning-charge-fill'} me-1`}></i>
                              {qOpen ? (pt ? 'Fechar teste' : 'Close quiz') : (pt ? 'Teste rápido' : 'Quick quiz')}
                            </button>
                          )}
                          {section.id === 'aula' && (
                            <button
                              type="button"
                              className={`btn btn-sm ms-md-auto ${isDone ? 'btn-success' : 'btn-outline-secondary'}`}
                              onClick={() => toggleDone(m.id)}
                              aria-pressed={isDone}
                            >
                              <i className={`bi ${isDone ? 'bi-check-circle-fill' : 'bi-circle'} me-1`}></i>
                              {isDone ? (pt ? 'Concluído' : 'Done') : (pt ? 'Marcar como concluído' : 'Mark as done')}
                            </button>
                          )}
                        </div>

                        {topicsOpen && (
                          <ol className={`mt-2 mb-0 ${styles.microTopics}`}>
                            {topics.map((t) => <li key={t}>{t}</li>)}
                          </ol>
                        )}

                        {qOpen && <Quiz id={m.id} pt={pt} best={best} onFinish={(sc) => finishQuiz(m.id, sc)} />}

                        {previewOpen && (
                          <div className="mt-3">
                            <div className={styles.microPreview}>
                              <iframe src={previewUrl(m)} title={pt ? m.title_pt : m.title_en} allowFullScreen></iframe>
                            </div>
                            <small className="text-muted d-block mt-2">
                              {pt ? 'Se a pré-visualização não carregar, use o botão "Baixar".' : 'If the preview does not load, use the "Download" button.'}
                            </small>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )
      })}

      <p className="text-muted small">
        <i className="bi bi-info-circle me-1"></i>
        {pt
          ? 'O seu progresso e resultados ficam guardados apenas neste navegador.'
          : 'Your progress and scores are saved only in this browser.'}
      </p>
    </div>
  )
}
