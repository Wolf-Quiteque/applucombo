'use client'

import { useState } from 'react'
import styles from './page.module.css'

const BASE = '/assets/material/microeconomia'

const materials = [
  {
    id: 'fundamentos',
    chapter: null,
    title_pt: 'Fundamentos de Microeconomia',
    title_en: 'Fundamentals of Microeconomics',
    type: 'doc',
    file: `${BASE}/FUNDAMENTOS DE MICROECONOMIA.doc`,
    downloadName: 'FUNDAMENTOS DE MICROECONOMIA.doc',
    size: '212 KB',
    topics_pt: [],
    topics_en: [],
  },
  {
    id: 'cap2',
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
    isNew: true,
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
]

const typeInfo = {
  doc: { icon: 'bi-file-earmark-word-fill', color: '#2b579a', label: 'Word' },
  pptx: { icon: 'bi-file-earmark-slides-fill', color: '#d24726', label: 'PowerPoint' },
}

function officeViewerUrl(path) {
  const absolute = `${window.location.origin}${encodeURI(path)}`
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absolute)}`
}

export default function MicroEconomiaMaterials({ language }) {
  const pt = language === 'pt'
  const [openTopics, setOpenTopics] = useState('cap2')
  const [preview, setPreview] = useState(null)

  const sorted = [...materials].sort((a, b) => (b.chapter ?? 0) - (a.chapter ?? 0))

  return (
    <div>
      <p className="text-muted mb-4">
        {pt
          ? 'Clique em "Ver online" para abrir o material no navegador, ou em "Baixar" para guardar no seu dispositivo.'
          : 'Click "View online" to open the material in your browser, or "Download" to save it to your device.'}
      </p>

      <div className="d-flex flex-column gap-3">
        {sorted.map((m) => {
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
                      {pt ? 'Conteúdo do capítulo' : 'Chapter contents'} ({topics.length})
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
                        src={officeViewerUrl(m.file)}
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
    </div>
  )
}
