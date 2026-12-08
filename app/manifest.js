// Lets students add the teaching area to their phone's home screen and open
// it full-screen, like a native app.
export default function manifest() {
  return {
    name: 'Lucombo Luveia – Ensino',
    short_name: 'Ensino LL',
    description: 'Materiais, vídeos e testes rápidos dos cursos de Lucombo Luveia, PhD.',
    start_url: '/teaching',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f2f4f8',
    theme_color: '#0d1a4a',
    lang: 'pt',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
