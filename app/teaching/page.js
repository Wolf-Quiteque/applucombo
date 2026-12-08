'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'
import app from './app.module.css'
import MicroEconomiaMaterials from './MicroEconomiaMaterials'
import { useLanguage } from '../context/LanguageContext'
import { goBack, haptic, pushBack } from './appNav'

const COURSE_COLORS = ['#2f6bff', '#6a3df0', '#16a34a', '#ea580c', '#0891b2', '#db2777', '#ca8a04', '#475569']
const initials = (name) => name.split(/\s+/).filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
const latestYear = (years) => years.reduce((a, y) => (Number(y.year) > Number(a) ? y.year : a), years[0]?.year || '')

export default function Teaching() {
  const { language, setLanguage } = useLanguage()
  const pt = language === 'pt'
  const [remember, setRemember] = useState(true)
  const [shake, setShake] = useState(false)
  const [unlocked, setUnlocked] = useState({})
  const pinRef = useRef(null)
  const [selectedSchool, setSelectedSchool] = useState('')
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [passcode, setPasscode] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')
  const [showAllQuizzes, setShowAllQuizzes] = useState(false)

  const schools = [
    {
      id: 'acite',
      name_pt: 'ACADEMIA DE CIÊNCIAS SOCIAIS E TECNOLOGIA - ACITE',
      name_en: 'ACADEMY OF SOCIAL SCIENCES AND TECHNOLOGY - ACITE',
      years: [
        {
          year: '2026',
          courses: [
  {
    id: 'microeconomia',
    name_pt: 'Fundamentos de Microeconomia',
    name_en: 'Fundamentals of Microeconomics',
    description_pt: 'Materiais do curso de Fundamentos de Microeconomia.',
    description_en: 'Fundamentals of Microeconomics course materials.',
    passcode: '656565'
  }
]
        },
        { 
          year: '2025',
          courses: [
  {
    id: 'economia',
    name_pt: 'CRESCIMENTO E DESENVOLVIMENTO ECONOMICO',
    name_en: 'ECONOMIC GROWTH AND DEVELOPMENT',
    description_pt: 'Curso sobre os fundamentos do crescimento e desenvolvimento econômico.',
    description_en: 'Course on the fundamentals of economic growth and development.',
    passcode: '040450'
  },
  {
    id: 'financas',
    name_pt: 'FINANÇAS CORPORATIVAS',
    name_en: 'CORPORATE FINANCE',
    description_pt: 'Estudo das decisões financeiras dentro das empresas.',
    description_en: 'Study of financial decisions within corporations.',
    passcode: '228899'
  },
  {
    id: 'cbc',
    name_pt: 'Curso Básico sobre CBC/FT/FP',
    name_en: 'Basic Course on CBC/FT/FP',
    description_pt: 'Sistema internacional de combate ao branqueamento de capitais e financiamento do terrorismo',
    description_en: 'International system for combating money laundering and terrorism financing',
    passcode: '334455'
  },
  {
    id: 'teoria-do-jogo',
    name_pt: 'Teoria do Jogo',
    name_en: 'Game Theory',
    description_pt: 'Introdução aos princípios e aplicações da teoria dos jogos.',
    description_en: 'Introduction to the principles and applications of game theory.',
    passcode: '963852'
  },
  {
    id: 'investimento-estrangeiro-directo',
    name_pt: 'Investimento estrangeiro directo',
    name_en: 'Foreign Direct Investment',
    description_pt: 'Análise do investimento estrangeiro direto e seus impactos.',
    description_en: 'Analysis of foreign direct investment and its impacts.',
    passcode: '114477'
  },

  /* >>> NEW COURSE #1 (passcode 000000) <<< */
  {
    id: 'baiao-ft',
    name_pt: 'Baião de identifica, investigação e acusação de FT',
    name_en: 'Identification, Investigation & Prosecution of TF',
    description_pt: 'Página em breve. Clique e use o código de acesso para visualizar.',
    description_en: 'Coming soon page. Click and use the passcode to view.',
    passcode: '000000'
  },

  /* >>> NEW COURSE #2 (passcode 000000) <<< */
  {
    id: 'inteligencia-bc',
    name_pt: 'Transformar inteligência em evidências para casos de BC',
    name_en: 'Turning Intelligence into Evidence for ML Cases',
    description_pt: 'Página em breve. Clique e use o código de acesso para visualizar.',
    description_en: 'Coming soon page. Click and use the passcode to view.',
    passcode: '000000'
  }
]  }
      ]
    }
  ]

  const getAvailableYears = () => {
    const school = schools.find(s => s.id === selectedSchool)
    return school ? school.years : []
  }

  const getAvailableCourses = () => {
    const school = schools.find(s => s.id === selectedSchool)
    if (!school) return []
    const yearData = school.years.find(y => y.year === selectedYear)
    return yearData ? yearData.courses : []
  }

  const resetSelection = () => {
    setSelectedYear('')
    setSelectedCourse('')
    setPasscode('')
    setIsAuthenticated(false)
    setError('')
  }

  const resetCourseSelection = () => {
    setSelectedCourse('')
    setPasscode('')
    setIsAuthenticated(false)
    setError('')
  }

  const findCourse = (schoolId, year, courseId) =>
    schools.find((x) => x.id === schoolId)?.years.find((y) => y.year === year)?.courses.find((c) => c.id === courseId)

  const leaveCourse = () => {
    setSelectedCourse('')
    setIsAuthenticated(false)
    setPasscode('')
    setError('')
    writeJSON('teach.last', null)
  }

  const enterCourse = (courseId, schoolId = selectedSchool, year = selectedYear, unlockedMap = unlocked) => {
    haptic()
    setSelectedCourse(courseId)
    setPasscode('')
    setError('')
    const open = !!unlockedMap[courseId]
    setIsAuthenticated(open)
    if (open) writeJSON('teach.last', { school: schoolId, year, course: courseId })
    pushBack(leaveCourse)
    window.scrollTo(0, 0)
  }

  // Restore the student's last course and remembered unlocks; hide the site navbar on phones
  useEffect(() => {
    document.body.classList.add('teaching-app')
    const u = readJSON('teach.unlocked', {})
    setUnlocked(u)
    const last = readJSON('teach.last', null)
    if (last && u[last.course] && findCourse(last.school, last.year, last.course)) {
      setSelectedSchool(last.school)
      setSelectedYear(last.year)
      enterCourse(last.course, last.school, last.year, u)
    } else if (schools.length === 1) {
      setSelectedSchool(schools[0].id)
      const years = schools[0].years
      if (years.length) setSelectedYear(latestYear(years))
    }
    return () => document.body.classList.remove('teaching-app')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogin = (code = passcode) => {
    const course = findCourse(selectedSchool, selectedYear, selectedCourse)
    if (course && code === course.passcode) {
      haptic(15)
      setIsAuthenticated(true)
      setError('')
      if (remember) {
        const u = { ...unlocked, [course.id]: true }
        setUnlocked(u)
        writeJSON('teach.unlocked', u)
      }
      writeJSON('teach.last', { school: selectedSchool, year: selectedYear, course: course.id })
      window.scrollTo(0, 0)
    } else {
      haptic([30, 40, 30])
      setIsAuthenticated(false)
      setPasscode('')
      setShake(true)
      setTimeout(() => setShake(false), 450)
      setError(pt ? 'Código de acesso inválido. Tente novamente.' : 'Invalid passcode. Try again.')
    }
  }

  const availableYears = getAvailableYears()
  const availableCourses = getAvailableCourses()
  const currentCourse = availableCourses.find((c) => c.id === selectedCourse)
  const courseName = currentCourse ? (pt ? currentCourse.name_pt : currentCourse.name_en) : ''
  const pinLength = currentCourse?.passcode.length || 6

  return (
    <div className={app.app}>
      {!selectedCourse ? (
        // ---------- Course selection ----------
        <div className={app.screen}>
          <header className={app.largeHeader}>
            <div>
              <h1 className={app.largeTitle}>{pt ? 'Ensino' : 'Teaching'}</h1>
              <p className={app.subtitle}>{pt ? 'Escolha o seu curso para aceder aos materiais.' : 'Choose your course to access the materials.'}</p>
            </div>
            <div className="d-flex gap-2 d-md-none">
              <button type="button" className={app.iconBtn} onClick={() => setLanguage(pt ? 'en' : 'pt')} aria-label="Language">
                <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>{pt ? 'EN' : 'PT'}</span>
              </button>
              <a href="/" className={app.iconBtn} aria-label={pt ? 'Página inicial' : 'Home'}><i className="bi bi-house"></i></a>
            </div>
          </header>

          <div className={app.sectionLabel}>{pt ? 'Instituição' : 'Institution'}</div>
          <div className={app.group}>
            {schools.map((school) => (
              <button
                type="button"
                key={school.id}
                className={app.cell}
                onClick={() => {
                  haptic()
                  setSelectedSchool(school.id)
                  resetSelection()
                  if (school.years.length) setSelectedYear(latestYear(school.years))
                }}
              >
                <span className={app.avatar} style={{ background: 'linear-gradient(145deg,#2c4fa8,#0d1a4a)' }}><i className="bi bi-bank2"></i></span>
                <span className={app.cellBody}>
                  <span className={app.cellTitle}>{pt ? school.name_pt : school.name_en}</span>
                </span>
                {selectedSchool === school.id && <i className={`bi bi-check-circle-fill ${app.check}`}></i>}
              </button>
            ))}
          </div>

          {selectedSchool && availableYears.length > 0 && (
            <>
              <div className={app.sectionLabel}>{pt ? 'Ano lectivo' : 'Academic year'}</div>
              <div className={app.chips}>
                {availableYears.map((y) => (
                  <button
                    type="button"
                    key={y.year}
                    className={`${app.chip} ${selectedYear === y.year ? app.chipOn : ''}`}
                    onClick={() => { haptic(); setSelectedYear(y.year); resetCourseSelection() }}
                  >
                    {y.year}
                  </button>
                ))}
              </div>
            </>
          )}

          {selectedYear && availableCourses.length > 0 && (
            <>
              <div className={app.sectionLabel}>{pt ? 'Cursos' : 'Courses'} · {availableCourses.length}</div>
              <div className={app.group}>
                {availableCourses.map((course, i) => {
                  const name = pt ? course.name_pt : course.name_en
                  return (
                    <button type="button" key={course.id} className={app.cell} onClick={() => enterCourse(course.id)}>
                      <span className={app.avatar} style={{ background: COURSE_COLORS[i % COURSE_COLORS.length] }}>{initials(name) || '•'}</span>
                      <span className={app.cellBody}>
                        <span className={app.cellTitle}>{name}</span>
                        <span className={app.cellSub}>{pt ? course.description_pt : course.description_en}</span>
                      </span>
                      <i className={`bi ${unlocked[course.id] ? 'bi-unlock' : 'bi-lock'} ${app.chevron}`}></i>
                      <i className={`bi bi-chevron-right ${app.chevron}`}></i>
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      ) : !isAuthenticated ? (
        // ---------- Passcode ----------
        <div className={app.screen}>
          <div className={app.appBar}>
            <button type="button" className={app.iconBtn} onClick={goBack} aria-label={pt ? 'Voltar' : 'Back'}><i className="bi bi-chevron-left"></i></button>
            <div className={app.appBarTitle}><strong>{pt ? 'Acesso ao curso' : 'Course access'}</strong></div>
          </div>
          <div className={app.lockScreen}>
            <div className={app.lockIcon}><i className="bi bi-shield-lock-fill"></i></div>
            <h2 className="h4 fw-bold mb-1">{courseName}</h2>
            <p className="text-muted mb-0">{pt ? 'Introduza o código de acesso que recebeu do docente.' : 'Enter the access code you received from your lecturer.'}</p>

            <div className={`${app.pinWrap} ${shake ? app.shake : ''} ${error ? app.pinError : ''}`} onClick={() => pinRef.current?.focus()}>
              <input
                ref={pinRef}
                className={app.pinInput}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                maxLength={pinLength}
                value={passcode}
                aria-label={pt ? 'Código de acesso' : 'Passcode'}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, '').slice(0, pinLength)
                  setPasscode(v)
                  setError('')
                  if (v.length === pinLength) setTimeout(() => handleLogin(v), 120)
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              {Array.from({ length: pinLength }).map((_, i) => (
                <div
                  key={i}
                  className={`${app.pinBox} ${i < passcode.length ? app.pinBoxFilled : ''} ${i === passcode.length ? app.pinBoxActive : ''}`}
                >
                  {i < passcode.length ? '•' : ''}
                </div>
              ))}
            </div>
            <div className={app.errorText} role="alert">{error}</div>

            <div className={app.toggleRow}>
              <span>
                <strong className="d-block">{pt ? 'Lembrar neste dispositivo' : 'Remember on this device'}</strong>
                <small className="text-muted">{pt ? 'Não terá de introduzir o código outra vez.' : 'You won’t need the code again.'}</small>
              </span>
              <button type="button" className={`${app.switch} ${remember ? app.switchOn : ''}`} onClick={() => setRemember(!remember)} aria-pressed={remember} aria-label={pt ? 'Lembrar' : 'Remember'}></button>
            </div>

            <button type="button" className={app.primaryBtn} disabled={!passcode} onClick={() => handleLogin()}>
              {pt ? 'Entrar' : 'Enter'}
            </button>
          </div>
        </div>
      ) : (
        // ---------- Course ----------
        <div className={app.screen}>
          <div className={app.appBar}>
            <button type="button" className={app.iconBtn} onClick={goBack} aria-label={pt ? 'Voltar aos cursos' : 'Back to courses'}><i className="bi bi-chevron-left"></i></button>
            <div className={app.appBarTitle}>
              <strong>{courseName}</strong>
              <small>{schools.find((x) => x.id === selectedSchool)?.id.toUpperCase()} · {selectedYear}</small>
            </div>
            <button type="button" className={`${app.iconBtn} d-md-none`} onClick={() => setLanguage(pt ? 'en' : 'pt')} aria-label="Language">
              <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>{pt ? 'EN' : 'PT'}</span>
            </button>
          </div>

          {selectedCourse === 'microeconomia' ? (
            <MicroEconomiaMaterials language={language} />
          ) : (
          <div className={app.legacy}>
          {(selectedCourse === 'baiao-ft' || selectedCourse === 'inteligencia-bc') && (
  <div className="row g-3">
    <div className="col-12">
      <div className="card h-100 border-info text-center py-5">
        <div className="card-body">
          <h3 className="card-title text-info mb-3">
            <i className="bi bi-hourglass-split me-2"></i>
            {language === 'pt' ? 'Conteúdos em breve! 🚀📚✨' : 'Content coming soon! 🚀📚✨'}
          </h3>
          <p className="card-text lead text-muted">
            {language === 'pt'
              ? 'Estamos a preparar materiais para este curso. Volte em breve para novidades!'
              : 'We are preparing materials for this course. Check back soon for updates!'}
          </p>
          <p className="card-text text-muted">
            {language === 'pt' ? 'Obrigado pela paciência e interesse! 😊💡' : 'Thanks for your patience and interest! 😊💡'}
          </p>
        </div>
      </div>
    </div>
  </div>
)}
          

          {selectedCourse === 'cbc' && (
            <div className="row g-3 mb-4">
              <div className="col-12">
                <div className="card border-warning">
                  <div className="card-body">
                    <h3 className="card-title text-warning">
                      <i className="bi bi-question-circle-fill me-2"></i>
                      {language === 'pt' ? '📝 Questionários' : '📝 Quizzes'}
                    </h3>
                    <p className="card-text text-muted">
                      {language === 'pt' 
                        ? 'Baixe os questionários para testar seus conhecimentos.'
                        : 'Download quizzes to test your knowledge.'}
                    </p>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Questionário sobre Branqueamento de Capitais' : 'Quiz on Money Laundering'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/CBC-FT-FP/QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO BRANQUEAMENTO DE CAPITAIS.pdf" 
                            className="btn btn-sm btn-warning me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/CBC-FT-FP/QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO BRANQUEAMENTO DE CAPITAIS.pdf" 
                            className="btn btn-sm btn-outline-warning"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Questionário sobre Financiamento ao Terrorismo' : 'Quiz on Terrorism Financing'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/CBC-FT-FP/QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO FINANCIAMENTO AO TERRORISMO.pdf" 
                            className="btn btn-sm btn-warning me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/CBC-FT-FP/QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO FINANCIAMENTO AO TERRORISMO.pdf" 
                            className="btn btn-sm btn-outline-warning"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                    {/* For future expansion with more quizzes and show more/less functionality */}
                    {/*
                    <button 
                      className="btn btn-link mt-2" 
                      onClick={() => setShowAllQuizzes(!showAllQuizzes)}
                    >
                      {showAllQuizzes ? 
                        (language === 'pt' ? 'Mostrar Menos' : 'Show Less') : 
                        (language === 'pt' ? 'Mostrar Mais' : 'Show More')}
                    </button>
                    */}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {selectedCourse !== 'microeconomia' && (
            <div className="text-center mb-4">
              <h2 className="fw-bold">
                {language === 'pt' ? '📚 Materiais do Curso' : '📚 Course Materials'}
              </h2>
              <p className="lead text-muted">
                {language === 'pt'
                  ? 'Explore os recursos abaixo para sua aprendizagem'
                  : 'Explore the resources below for your learning'}
              </p>
            </div>
          )}
          
          {selectedCourse === 'financas' ? (
            <div className="row g-3">
              <div className="col-md-6">
                <div className="card h-100 border-primary">
                  <div className="card-body">
                    <h3 className="card-title text-primary">
                      <i className="bi bi-journal-bookmark-fill me-2"></i>
                      {language === 'pt' ? '📝 Programa' : '📝 Program'}
                    </h3>
                    <p className="card-text text-muted">
                      {language === 'pt' 
                        ? 'Conteúdo programático e estrutura do curso'
                        : 'Course syllabus and structure'}
                    </p>
                    <div className="d-flex justify-content-center">
                      <a 
                        href="/assets/material/financas/Conteudo pragmatico - Financas Corporativas.pdf" 
                        className="btn btn-primary me-2"
                        download
                      >
                        <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                      </a>
                      <a 
                        href="/assets/material/financas/Conteudo pragmatico - Financas Corporativas.pdf" 
                        className="btn btn-outline-primary"
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="card h-100 border-success">
                  <div className="card-body">
                    <h3 className="card-title text-success">
                      <i className="bi bi-collection-play-fill me-2"></i>
                      {language === 'pt' ? '🎬 Aulas' : '🎬 Lessons'}
                    </h3>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '1. Introdução' : '1. Introduction'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/financas/Finanças corporativas - Introdução.pdf" 
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/financas/Finanças corporativas - Introdução.pdf" 
                            className="btn btn-sm btn-outline-primary"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '2. Emissão de Títulos, Valores Presentes' : '2. Bond Issuance, Present Values'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/financas/Emissão de títulos, valores presentes.pdf" 
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/financas/Emissão de títulos, valores presentes.pdf" 
                            className="btn btn-sm btn-outline-primary"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '3. Retorno e Risco em Mercados de Acções' : '3. Return and Risk in Stock Markets'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/financas/Retorno e Risco.pdf" 
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/financas/Retorno e Risco.pdf" 
                            className="btn btn-sm btn-outline-primary"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '4. Teoria de Agência e Governança Corporativa' : '4. Agency Theory and Corporate Governance'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/financas/TEORIA DE AGÊNCIA E GOVERNANÇA CORPORATIVA.pdf" 
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/financas/TEORIA DE AGÊNCIA E GOVERNANÇA CORPORATIVA.pdf" 
                            className="btn btn-sm btn-outline-primary"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '4.1 Controlo Interno' : '4.1 Internal Control'}
                        </span>
                        <div className="d-flex">
                          <a 
                            href="/assets/material/financas/Controlo_Interno_-_ Apresentação.pdf" 
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a 
                            href="/assets/material/financas/Controlo_Interno_-_ Apresentação.pdf" 
                            className="btn btn-sm btn-outline-primary"
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <a
                        href="/assets/material/financas/risk-and-return-empirical-class exercise.xlsx"
                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                        download
                      >
                        <span>
                          <i className="bi bi-file-earmark-excel me-2"></i>
                          {language === 'pt' ? 'Exercício Empírico: Retorno e Risco' : 'Empirical Exercise: Return and Risk'}
                        </span>
                        <span className="badge bg-success rounded-pill">Excel</span>
                      </a>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '6. A Teoria do Trade-Off' : '6. The Trade-Off Theory'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/A Teoria do Trade-Off.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/A Teoria do Trade-Off.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '7. Taxa e orçamento de capital' : '7. Capital Budgeting and Rate'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Taxa e orçamento de capital.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Taxa e orçamento de capital.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '8. Estrutura de Capital com Informações Assimétricas' : '8. Capital Structure with Asymmetric Information'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Estrutura de Capital com Informações Assimétricas.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Estrutura de Capital com Informações Assimétricas.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '9. Decisões de dividendos' : '9. Dividend Decisions'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Decisões de dividendos.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Decisões de dividendos.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '10. Mercado Financeiro' : '10. Financial Market'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Mercado Financeiro.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Mercado Financeiro.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-12 mt-3">
                <div className="card border-info">
                  <div className="card-body">
                    <h3 className="card-title text-info">
                      <i className="bi bi-book me-2"></i>
                      {language === 'pt' ? '📖 Leitura Adicional' : '📖 Additional Reading'}
                    </h3>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Ética em Finanças Corporativas' : 'Ethics in Corporate Finance'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Ética.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Ética.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Determinantes da Política de Dividendos - Evidência de Portugal' : 'Determinants of Dividend Policy - Evidence from Portugal'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Determinantes da Politica de Dividendos - Evidencia de Portugal.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Determinantes da Politica de Dividendos - Evidencia de Portugal.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Estrutura Corporativa' : 'Corporate Structure'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Estrutura corporativa.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Estrutura corporativa.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Qual é o valor fundamental das criptomoedas - Comportamentais' : 'What is the fundamental value of cryptocurrencies - Behavioral'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/financas/Qual é o valor fundamental das criptomoedas - Comportamentais.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/financas/Qual é o valor fundamental das criptomoedas - Comportamentais.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedCourse === 'cbc' ? (
            <div className="row g-3">
              <div className="col-12">
                <div className="card border-info">
                  <div className="card-body">
                    <h3 className="card-title text-info">
                      <i className="bi bi-collection-play-fill me-2"></i>
                      {language === 'pt' ? '🎓 CBC/FT/FP' : '🎓 CBC/FT/FP'}
                    </h3>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '1. Sistema Internacional de Combate e Prevenção do Branqueamento de Capitais, Financiamento do Terrorismo' : '1. International System for Combating Money Laundering and Terrorism Financing'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/SISTEMA INTERNACIONAL DE COMBATE E PREVENÇÃO DO BRANQUEAMENTO DE CAPITAIS, FINANCIAMENTO DO TERRORISMO.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/SISTEMA INTERNACIONAL DE COMBATE E PREVENÇÃO DO BRANQUEAMENTO DE CAPITAIS, FINANCIAMENTO DO TERRORISMO.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '2. Enquadramento Teórico sobre Branqueamento de Capitais' : '2. Theoretical Framework on Money Laundering'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE BRANQUEAMENTO DE CAPITAIS.doc II.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE BRANQUEAMENTO DE CAPITAIS.doc II.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '3. Enquadramento Teórico sobre Financiamento do Terrorismo' : '3. Theoretical Framework on Terrorism Financing'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DO TERRORISMO.doc II.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DO TERRORISMO.doc II.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '4. Enquadramento Teórico sobre os Activos Virtuais' : '4. Theoretical Framework on Virtual Assets'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE OS ACTIVOS VIRTUAIS.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE OS ACTIVOS VIRTUAIS.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '5. Enquadramento Teórico sobre Financiamento da Proliferação de Armas de Destruição em Massa' : '5. Theoretical Framework on the Financing of Proliferation of Weapons of Mass Destruction'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DA PROLIFERAÇÃO DE ARMAS DE DESTRUIÇÃO EM MASSA.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DA PROLIFERAÇÃO DE ARMAS DE DESTRUIÇÃO EM MASSA.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '6. COMITÉ DE COORDENAÇÃO' : '6. COORDINATION COMMITTEE'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/COMITÉ DE COORDENAÇÃO.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/COMITÉ DE COORDENAÇÃO.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '7. ADOPÇÃO DO RELATÓRIO DE AVALIAÇÃO MÚTUA DE ANGOLA' : '7. ADOPTION OF ANGOLA\'S MUTUAL EVALUATION REPORT'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ADOPÇÃO DO RELATÓRIO DE AVALIAÇÃO MÚTUA DE ANGOLA.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ADOPÇÃO DO RELATÓRIO DE AVALIAÇÃO MÚTUA DE ANGOLA.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '8. UNIDADE DE INFORMAÇÃO FINANCEIRA' : '8. FINANCIAL INTELLIGENCE UNIT'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/UNIDADE DE INFORMAÇÃO FINANCEIRA.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/UNIDADE DE INFORMAÇÃO FINANCEIRA.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '9. ENQUADRAMENTO TEOìRICO SOBRE OS ACTIVOS VIRTUAIS' : '9. THEORETICAL FRAMEWORK ON VIRTUAL ASSETS'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEOìRICO SOBRE OS ACTIVOS VIRTUAIS.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEOìRICO SOBRE OS ACTIVOS VIRTUAIS.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '10. ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DA PROLIFERAÇÃO DE ARMAS DE DESTRUIÇÃO EM MASSA' : '10. THEORETICAL FRAMEWORK ON THE FINANCING OF PROLIFERATION OF WEAPONS OF MASS DESTRUCTION'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DA PROLIFERAÇÃO DE ARMAS DE DESTRUIÇÃO EM MASSA.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ENQUADRAMENTO TEÓRICO SOBRE FINANCIAMENTO DA PROLIFERAÇÃO DE ARMAS DE DESTRUIÇÃO EM MASSA.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '11. ESTRATÉGIA DOS ÓRGÃOS DE APLICAÇÃO DA LEI PARA CUMPRIMENTO DAS AÇÕES CONTIDAS NO PLANO DE AÇÃO DO GAFI' : '11. LAW ENFORCEMENT STRATEGY FOR COMPLIANCE WITH FATF ACTION PLAN'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/ESTRATÉGIA DOS ÓRGÃOS DE APLICAÇÃO DA LEI PARA CUMPRIMENTO DAS AÇÕES CONTIDAS NO PLANO DE AÇÃO DO GAFI.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/ESTRATÉGIA DOS ÓRGÃOS DE APLICAÇÃO DA LEI PARA CUMPRIMENTO DAS AÇÕES CONTIDAS NO PLANO DE AÇÃO DO GAFI.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '12. MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE BRANQUEAMENTO DE CAPITAIS' : '12. MANUAL FOR IDENTIFYING AND INVESTIGATING MONEY LAUNDERING CASES'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE BRANQUEAMENTO DE CAPITAIS.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE BRANQUEAMENTO DE CAPITAIS.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '13. PAÍSES EM VIA DE INCLUSÃO NA LISTA CINZENTA DO GAFI' : '13. COUNTRIES ON THE WAY TO INCLUSION IN THE FATF GREY LIST'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/PAÍSES EM VIA DE INCLUSÃO NA LISTA CINZENTA DO GAFI.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/PAÍSES EM VIA DE INCLUSÃO NA LISTA CINZENTA DO GAFI.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '14. QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO BRANQUEAMENTO DE CAPITAIS' : '14. TECHNICAL ASSESSMENT QUESTIONNAIRE ON UNDERSTANDING THE PHENOMENON OF MONEY LAUNDERING'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_DE_AVALIACAO_TECNICA_SOBRE_A_COMPREENSAO_DO_FENOMENO_DO_BRANQUEAMENTO_DE_CAPITAIS.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_DE_AVALIACAO_TECNICA_SOBRE_A_COMPREENSAO_DO_FENOMENO_DO_BRANQUEAMENTO_DE_CAPITAIS.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '15. QUESTIONÁRIO DE AVALIAÇÃO TÉCNICA SOBRE A COMPREENSÃO DO FENÓMENO DO FINANCIAMENTO AO TERRORISMO' : '15. TECHNICAL ASSESSMENT QUESTIONNAIRE ON UNDERSTANDING THE PHENOMENON OF TERRORISM FINANCING'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_DE_AVALIACAO_TECNICA_SOBRE_A_COMPREENSAO_DO_FENOMENO_DO_FINANCIAMENTO_AO_TERRORISMO.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_DE_AVALIACAO_TECNICA_SOBRE_A_COMPREENSAO_DO_FENOMENO_DO_FINANCIAMENTO_AO_TERRORISMO.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '16. QUESTIONÁRIO PARA A REALIZAÇÃO DE AVALIAÇÃO DE RISCOS EXTERNO DE BRANQUEAMENTO DE CAPITAIS' : '16. QUESTIONNAIRE FOR EXTERNAL MONEY LAUNDERING RISK ASSESSMENT'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_PARA_A_REALIZACAO_DE_AVALIACAO_DE_RISCOS_EXTERNO_DE_BRANQUEAMENTO_DE_CAPITAIS.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/QUESTIONARIO_PARA_A_REALIZACAO_DE_AVALIACAO_DE_RISCOS_EXTERNO_DE_BRANQUEAMENTO_DE_CAPITAIS.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '17. RELAÇÃO EXISTENTE ENTRE OS ONZE RESULTADOS IMEDIATOS E AS QUARENTAS RECOMENDAÇÕES DO GAFI' : '17. RELATIONSHIP BETWEEN THE ELEVEN IMMEDIATE OUTCOMES AND THE FORTY FATF RECOMMENDATIONS'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/RELAÇÃO EXISTENTE ENTRE OS ONZE RESULTADOS IMEDIATOS E AS QUARENTAS RECOMENDAÇÕES DO GAFI.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/RELAÇÃO EXISTENTE ENTRE OS ONZE RESULTADOS IMEDIATOS E AS QUARENTAS RECOMENDAÇÕES DO GAFI.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '18. MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE FT' : '18. MANUAL FOR IDENTIFYING AND INVESTIGATING TF CASES'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE FT.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE FT.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '19. ACTIVOS VIRTUAIS' : '19. VIRTUAL ASSETS'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.ACTIVOS.VIRTUAISII.26.5.25.Acite.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.ACTIVOS.VIRTUAISII.26.5.25.Acite.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '20. ASPECTOS JURIDICOS DE BC/FT' : '20. LEGAL ASPECTS OF ML/TF'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.aspectosJuridicosBDFT26.5.25.Acite.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.aspectosJuridicosBDFT26.5.25.Acite.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '21. MANUAL PARA IDENTIFICAÇÃO E INVESTIGAÇÃO DE CASOS DE FINANCIAMENTO DO TERRORISMO' : '21. MANUAL FOR IDENTIFYING AND INVESTIGATING TERRORISM FINANCING CASES'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.IdentificacaoFTs26.5.25.Acite.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/CBC-FT-FP/GAFI.FP.IdentificacaoFTs26.5.25.Acite.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedCourse === 'teoria-do-jogo' ? (
            <div className="row g-3">
                  <div className="col-12 mb-4"> {/* Added mb-4 for spacing */}
                <div className="card border-danger"> {/* Green outline */}
                  <div className="card-body">
                    <h3 className="card-title text-danger">
                      <i className="bi bi-pencil-square me-2"></i> {/* Icon for exercise */}
                      {language === 'pt' ? '📝 Exame' : '📝 Exam'}
                    </h3>
                    <p className="card-text"><strong>
                      {language === 'pt'
                        ? 'Baixe O Exame de avaliação Compreensiva'
                        : 'Download exercises to practice your knowledge.'}</strong>
                    </p>
                    <p className="card-text text-muted">Entrega: atè Segunda feira dia 4/8/25 as 23h00
                       atravès dos emails dos prof. Josè Marcolino e Lucombo J. Luveia (luveia@hotmail.com)
                        ou carregar directamente no portal lucombo.luveia.com na disciplina 
                        de crescimento e desenvolvimento económico ou fazer arranjo 
                        para entrega fisica na Acite na sala dos professores num envelope selado. </p>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-word-fill me-2 text-primary"></i>
                          Exame de avaliação Compreensiva (versão <strong>WORD</strong> )
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.docx"
                            className="btn btn-sm btn-danger me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                      
                        </div>
                      </div>
                         <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-pdf-fill me-2 text-danger"></i>
                          Exame de avaliação Compreensiva (versão <strong>PDF</strong> )
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.pdf"
                            className="btn btn-sm btn-danger me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.pdf"
                            className="btn btn-sm btn-outline-danger"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
       
              <div className="col-12">
                <div className="card h-100 border-info">
                  <div className="card-body">
                    <h3 className="card-title text-info">
                      <i className="bi bi-collection-play-fill me-2"></i>
                      {language === 'pt' ? '📚 Materiais' : '📚 Materials'}
                    </h3>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '1. Introdução à Teoria do Jogo' : '1. Introduction to Game Theory'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Introducão.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Introducão.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '2. Estratégia Dominada' : '2. Dominated Strategy'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Estragia dominada.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Estragia dominada.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '3. Jogo Estático de Informação Completa' : '3. Static Game of Complete Information'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Game estatico de informacao completa.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/teoria-do-jogo/teoria-do-jogo-Game estatico de informacao completa.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>

                          
                        </div>
                      </div>


                         <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '4. Teoria do Jogo – NASH EQUILIBRIUM' : '4. Teoria do Jogo – NASH EQUILIBRIUM'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/teoria-do-jogo/TeoriaJogo5.NashEquilibrium.pdf"
                          
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/teoria-do-jogo/TeoriaJogo5.NashEquilibrium.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>

                          
                        </div>
                      </div>
                      
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? 'Modelo de Oligopolio Bertrand' : 'Modelo de Oligopolio Bertrand'}
                        </span>
                        <div classNae="d-flex">
                          <a
                            href="/assets/material/teoria-do-jogo/TeoriaJogo5.Bertrand.2.7.25.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/teoria-do-jogo/TeoriaJogo5.Bertrand.2.7.25.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>

                          
                        </div>
                      </div>
              
                      
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedCourse === 'investimento-estrangeiro-directo' ? (
            <div className="row g-3">
              <div className="col-12">
                <div className="card h-100 border-info text-center py-5">
                  <div className="card-body">
                    <h3 className="card-title text-info mb-4">
                      <i className="bi bi-hourglass-split me-2"></i>
                      {language === 'pt' ? 'Conteúdos de Investimento Estrangeiro Directo em breve! 🚀📚✨' : 'Foreign Direct Investment content coming soon! 🚀📚✨'}
                    </h3>
                    <p className="card-text lead text-muted">
                      {language === 'pt'
                        ? 'Estamos a preparar materiais incríveis para este curso. Volte em breve para novidades!'
                        : 'We are preparing amazing materials for this course. Check back soon for updates!'}
                    </p>
                    <p className="card-text text-muted">
                      {language === 'pt' ? 'Agradecemos a sua paciência e entusiasmo! 😊💡' : 'Thank you for your patience and enthusiasm! 😊💡'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedCourse === 'microeconomia' ? null : (
            <div className="row g-3">
               <div className="col-12 mb-4"> {/* Added mb-4 for spacing */}
                <div className="card border-danger"> {/* Green outline */}
                  <div className="card-body">
                    <h3 className="card-title text-danger">
                      <i className="bi bi-pencil-square me-2"></i> {/* Icon for exercise */}
                      {language === 'pt' ? '📝 Exame' : '📝 Exam'}
                    </h3>
                    <p className="card-text"><strong>
                      {language === 'pt'
                        ? 'Baixe O Exame de avaliação Compreensiva'
                        : 'Download exercises to practice your knowledge.'}</strong>
                    </p>
                    <p className="card-text text-muted">Entrega: atè Segunda feira dia 4/8/25 as 23h00
                       atravès dos emails dos prof. Josè Marcolino e Lucombo J. Luveia (luveia@hotmail.com)
                        ou carregar directamente no portal lucombo.luveia.com na disciplina 
                        de crescimento e desenvolvimento económico ou fazer arranjo 
                        para entrega fisica na Acite na sala dos professores num envelope selado. </p>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-word-fill me-2 text-primary"></i>
                          Exame de avaliação Compreensiva (versão <strong>WORD</strong> )
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.docx"
                            className="btn btn-sm btn-danger me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                        </div>
                      </div>
                         <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-pdf-fill me-2 text-danger"></i>
                          Exame de avaliação Compreensiva (versão <strong>PDF</strong> )
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.pdf"
                            className="btn btn-sm btn-danger me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Crescimento_Desenvolvimento Econ.Exame.27.7.25.pdf"
                            className="btn btn-sm btn-outline-danger"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              <div className="col-12 mb-4"> {/* Added mb-4 for spacing */}
                <div className="card border-success"> {/* Green outline */}
                  <div className="card-body">
                    <h3 className="card-title text-success">
                      <i className="bi bi-pencil-square me-2"></i> {/* Icon for exercise */}
                      {language === 'pt' ? '📝 Exercícios' : '📝 Exercises'}
                    </h3>
                    <p className="card-text text-muted">
                      {language === 'pt'
                        ? 'Baixe os exercícios para praticar seus conhecimentos.'
                        : 'Download exercises to practice your knowledge.'}
                    </p>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-text me-2"></i>
                          {language === 'pt' ? 'Exercício: Modelo de Solow' : 'Exercise: Solow Model'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Modelo de Solow-exercicio.pdf"
                            className="btn btn-sm btn-success me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Modelo de Solow-exercicio.pdf"
                            className="btn btn-sm btn-outline-success"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100 border-primary">
                  <div className="card-body">
                    <h3 className="card-title text-primary">
                      <i className="bi bi-journal-bookmark-fill me-2"></i>
                      {language === 'pt' ? '📝 Plano de Aula' : '📝 Course Plan'}
                    </h3>
                    <p className="card-text text-muted">
                      {language === 'pt'
                        ? 'Estrutura completa do curso e objetivos de aprendizagem'
                        : 'Complete course structure and learning objectives'}
                    </p>
                    <div className="d-flex justify-content-center">
                      <a
                        href="/assets/material/economia/ACITE_PLANO OU PROGRAMA DE AULA_CRESCIMENTO E DESENVOLVIMENTO ECONÓMICO_ 2025.pdf"
                        className="btn btn-primary me-2"
                        download
                      >
                        <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                      </a>
                      <a
                        href="/assets/material/economia/ACITE_PLANO OU PROGRAMA DE AULA_CRESCIMENTO E DESENVOLVIMENTO ECONÓMICO_ 2025.pdf"
                        className="btn btn-outline-primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="card h-100 border-success">
                  <div className="card-body">
                    <h3 className="card-title text-success">
                      <i className="bi bi-collection-play-fill me-2"></i>
                      {language === 'pt' ? '🎬 Aulas' : '🎬 Lessons'}
                    </h3>
                    <div className="list-group list-group-flush">
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '1. Crescimento econômico versus Desenvolvimento econômico' : '1. Economic Growth vs. Economic Development'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 1_2025.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 1_2025.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '2. Modelos Teóricos do Crescimento Econômico' : '2. Theoretical Models of Economic Growth'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 2_2025.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 2_2025.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '3. Modelo de Solow' : '3. Solow Model'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 3_2025.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 3_2025.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          Revisao do Modelo Classico de Crescimento economico I
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Revisao dos modelos de crescimento economico.11.5.25.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Revisao dos modelos de crescimento economico.11.5.25.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          Revisao do Modelo Classico de Crescimento economico II
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Revisao do Modelo Classico de Crescimento economico 12.5.25.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Revisao do Modelo Classico de Crescimento economico 12.5.25.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          Modelo AK
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Modelo AK.13.5.25.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Modelo AK.13.5.25.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          Rostow
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/Rostow.14.5.25.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/Rostow.14.5.25.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '5. Schumpeter : O modelo de fluxo circular e a teoria da destruição criativa' : '5. The Circular Flow Model and the Theory of Creative Destruction'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/O modelo de fluxo circular e a teoria da destruição criativa.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/O modelo de fluxo circular e a teoria da destruição criativa.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '6. O Modelo de Crescimento de Schumpeter II' : '6. Schumpeter\'s Growth Model II'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/O Modelo de Crescimento de Schumpeter II.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/O Modelo de Crescimento de Schumpeter II.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>

                      <div className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap">
                        <span className="mb-2 mb-md-0">
                          <i className="bi bi-file-earmark-play me-2"></i>
                          {language === 'pt' ? '7. ECONOMIA DA SAÚDE' : '7. ECONOMIA DA SAÚDE'}
                        </span>
                        <div className="d-flex">
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 12_2025_ECONOMIA DA SAÚDE.pdf"
                            className="btn btn-sm btn-primary me-2"
                            download
                          >
                            <i className="bi bi-download me-1"></i> {language === 'pt' ? 'Baixar' : 'Download'}
                          </a>
                          <a
                            href="/assets/material/economia/aula/ACITE_AULA 12_2025_ECONOMIA DA SAÚDE.pdf"
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> {language === 'pt' ? 'Ver' : 'View'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
          )}
        </div>
      )}
    </div>
  )
}
