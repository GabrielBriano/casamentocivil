export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { perola: '#EAE7E1', preto: '#242424', luz: '#FFFDFD', madreperola: '#F5F3F2', dourado: '#F2D47A', branco: '#FFFFFF' },
    fontFamily: {
      titulo: ['"Instrument Serif"', 'Georgia', 'serif'],
      script: ['"Monsieur La Doulaise"', 'cursive'],
      texto: ['Jost', 'system-ui', 'sans-serif'],
    },
  } },
}
