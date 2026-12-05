'use client'

import { useState } from 'react'
import styles from './page.module.css'

const BASE = '/assets/material/microeconomia'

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
    isNew: true,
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
    id: 'cap2',
    section: 'aula',
    order: 2,
    chapter: 2,
    title_pt: 'Preferências e Utilidades',
    title_en: 'Preferences and Utility',
    subtitle_pt: 'Axiomas da escolha racional',
    subtitle_en: 'Axioms of rational choice',
    type: 'pptx',
    file: `${BASE}/CAP2_PREFERENCIAS_E_UTILIDADES.pptx`,
    downloadName: 'Capitulo 2 - Preferencias e Utilidades.pptx',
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
    isNew: true,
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
  return officeViewerUrl(m.file)
}

function officeViewerUrl(path) {
  const absolute = `${window.location.origin}${encodeURI(path)}`
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absolute)}`
}

export default function MicroEconomiaMaterials({ language }) {
  const pt = language === 'pt'
  const [openTopics, setOpenTopics] = useState(null)
  const [preview, setPreview] = useState(null)


  return (
    <div>
      <p className="text-muted mb-4">
        {pt
          ? 'Clique em "Ver online" para abrir o material no navegador, ou em "Baixar" para guardar no seu dispositivo.'
          : 'Click "View online" to open the material in your browser, or "Download" to save it to your device.'}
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

          return (
            <div key={m.id} className={`card border-0 shadow-sm ${styles.microCard}`}>
              <div className="card-body p-4">
                <div className="d-flex align-items-start gap-3 flex-wrap flex-md-nowrap">
                  <div className={styles.microIcon} style={{ color: info.color }}>
                    <i className={`bi ${info.icon}`}></i>
                  </div>

                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                      <span className="badge bg-dark">{index + 1}</span>
                      {m.chapter && (
                        <span className="badge bg-primary">
                          {pt ? `Capítulo ${m.chapter}` : `Chapter ${m.chapter}`}
                        </span>
                      )}
                      {m.isNew && (
                        <span className="badge bg-success">{pt ? 'Novo' : 'New'}</span>
                      )}
                      <span className="badge bg-light text-dark border">{info.label}</span>
                    </div>
                    <h3 className="h5 fw-bold mb-1">{pt ? m.title_pt : m.title_en}</h3>
                    {m.subtitle_pt && (
                      <p className="text-muted mb-1">{pt ? m.subtitle_pt : m.subtitle_en}</p>
                    )}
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

                {topics.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      className="btn btn-link p-0 text-decoration-none"
                      onClick={() => setOpenTopics(topicsOpen ? null : m.id)}
                      aria-expanded={topicsOpen}
                    >
                      <i className={`bi ${topicsOpen ? 'bi-chevron-up' : 'bi-chevron-down'} me-1`}></i>
                      {pt ? 'Conteúdo' : 'Contents'} ({topics.length})
                    </button>
                    {topicsOpen && (
                      <ol className={`mt-2 mb-0 ${styles.microTopics}`}>
                        {topics.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}

                {previewOpen && (
                  <div className="mt-3">
                    <div className={styles.microPreview}>
                      <iframe
                        src={previewUrl(m)}
                        title={pt ? m.title_pt : m.title_en}
                        allowFullScreen
                      ></iframe>
                    </div>
                    <small className="text-muted d-block mt-2">
                      {pt
                        ? 'Se a pré-visualização não carregar, use o botão "Baixar".'
                        : 'If the preview does not load, use the "Download" button.'}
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
    </div>
  )
}
