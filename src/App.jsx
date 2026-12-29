import { useState } from 'react'
import c from './config.js'
import { Aliancas, Livro, Lirio, Mesa } from './Desenhos.jsx'

const titulo = 'font-titulo uppercase leading-[0.95] text-6xl'

// Coloque as fotos em public/fotos com estes nomes
function Foto({ nome, className = '' }) {
  const [erro, setErro] = useState(false)
  if (erro) return (
    <div className={`grid place-items-center bg-preto/20 text-sm ${className}`}>fotos/{nome}.jpeg</div>
  )
  return <img src={`./fotos/${nome}.jpeg`} alt={`${c.noivo} e ${c.noiva}`} onError={() => setErro(true)} className={`object-cover ${className}`} />
}

export default function App() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.endereco)}`
  const zap = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`Oi! Confirmo minha presença no casamento civil de ${c.noivo} e ${c.noiva}.`)}`

  return (
    <main className="mx-auto max-w-md overflow-hidden bg-perola shadow-2xl">
      <header className="relative h-screen min-h-[600px] text-luz">
        <Foto nome="capa" className="absolute inset-0 h-full w-full grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
        <div className="relative flex h-full flex-col items-center justify-between py-12 text-center">
          <div className="grid h-28 w-24 place-items-center rounded-[50%] border border-dourado font-script text-5xl text-dourado outline outline-1 outline-offset-4 outline-dourado/50">GG</div>
          <div className="pb-10">
            <p className="font-script text-4xl text-dourado">{c.noivo} e {c.noiva}</p>
            <h1 className="font-titulo text-6xl uppercase leading-none">Nosso sim civil</h1>
          </div>
        </div>
      </header>

      <section className="space-y-8 px-6 py-14">
        <div className="relative ml-12">
          <Foto nome="foto1" className="aspect-[3/2] w-full grayscale-[20%]" />
          <Aliancas className="absolute -left-12 -top-12 w-32" />
        </div>
        <div className="relative ml-16">
          <Foto nome="foto2" className="aspect-[3/2] w-full" />
          <Lirio className="absolute -left-[4.75rem] top-1/2 w-16 -translate-y-1/2" />
        </div>
        <div className="relative mr-12">
          <Foto nome="foto3" className="aspect-[4/5] w-full grayscale" />
          <Livro className="absolute -right-6 -top-10 w-32" />
        </div>
      </section>

      <section className="bg-madreperola px-6 py-14">
        <h2 className={titulo}>O começo do nosso para sempre</h2>
        <div className="mt-6 space-y-3 leading-relaxed">
          {c.historia.map((p) => <p key={p}>{p}</p>)}
        </div>
        <blockquote className="mt-10 text-center font-['Cormorant_Garamond'] text-2xl font-normal leading-snug">
          Porque <span className="text-[#C9962E]">Dele</span>, por <span className="text-[#C9962E]">Ele</span><br />
          e para <span className="text-[#C9962E]">Ele</span> são todas as coisas.<br />
          (Romanos 11:36)
        </blockquote>
      </section>

      <section className="cetim px-6 py-10 text-preto">
        <Foto nome="foto4" className="aspect-[4/5] w-full" />
        <h2 className={`${titulo} mt-6`}>Celebrar nunca é demais!</h2>
        <p className="mt-5">{c.celebracao}</p>
      </section>

      <section className="bg-branco px-6 py-14">
        <h2 className={titulo}>Save the date</h2>
        <p className="mt-2 text-xl uppercase tracking-[0.2em]">{c.data}</p>
        <a href={mapa} target="_blank" rel="noreferrer" className="mt-10 grid grid-cols-[4rem_1fr_2rem] items-center gap-2">
          <span>{c.hora}</span>
          <span>
            <span className="block text-lg uppercase">{c.local}</span>
            <span className="block text-xs uppercase tracking-widest opacity-70">{c.endereco}</span>
          </span>
          <svg viewBox="0 0 24 32" className="w-8" fill="none" stroke="currentColor" aria-label="Abrir no mapa"><path d="M12 31C5 21 2 16 2 11a10 10 0 0120 0c0 5-3 10-10 20z" /><circle cx="12" cy="11" r="4" /></svg>
        </a>
        <Mesa className="-mx-3 mt-10 w-[calc(100%+1.5rem)] max-w-none mix-blend-multiply" />
        <a href={zap} target="_blank" rel="noreferrer" className="mt-10 block rounded-full bg-dourado px-6 py-4 text-center text-preto">
          <span className="block font-titulo text-3xl uppercase">Confirme sua presença</span>
          <span>(clique aqui)</span>
        </a>
      </section>

      <footer className="border-t-4 border-dourado px-6 py-14 text-center">
        <h2 className="font-titulo text-5xl uppercase">Mal podemos esperar</h2>
        <p className="mt-1 font-script text-3xl">para comemorar com você!</p>
        <Foto nome="foto5" className="mt-8 aspect-[3/2] w-full" />
      </footer>
    </main>
  )
}
