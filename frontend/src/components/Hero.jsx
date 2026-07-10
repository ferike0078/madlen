import PawPrint from './PawPrint'
import heroDog from '../assets/hero-dog.jpg'

function Hero() {
  return (
    <section
      id="top"
      className="relative pt-40 pb-32 px-6 overflow-hidden bg-gradient-to-b from-blush-light via-cream to-cream"
    >
      <PawPrint style={{ top: '8%', left: '6%', width: '70px' }} />
      <PawPrint style={{ bottom: '12%', right: '8%', width: '50px', transform: 'rotate(20deg)' }} />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="reveal">
          <p className="inline-block bg-white/80 text-blush-deep font-bold text-sm px-4 py-1.5 rounded-full mb-5 shadow-sm">
            🐶 Kutyakozmetika Gyulafirátóton
          </p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[1.05] text-ink mb-6">
            Csillogó szőr,
            <br /> boldog <span className="text-blush-deep">kutyus.</span>
          </h1>
          <p className="text-lg text-ink/80 max-w-md mb-8 leading-relaxed">
            Buda-Kemény Nikolett vagyok, végzett kutyakozmetikus. Gyulafirátóton, a saját szalonomban
            várom kedvencét sok szeretettel, türelemmel és odafigyeléssel.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+36706049217"
              className="bg-blush-deep hover:bg-blush text-white font-display px-7 py-3.5 rounded-full shadow-lg shadow-blush/30 transition-colors"
            >
              Időpontfoglalás
            </a>
            <a
              href="https://instagram.com/madlenkutyakozmetika"
              target="_blank"
              rel="noopener"
              className="bg-white hover:bg-blush-light text-ink font-display px-7 py-3.5 rounded-full shadow transition-colors"
            >
              📷 Instagram
            </a>
          </div>
        </div>

        <div className="reveal relative">
          <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-blush to-gold shadow-2xl relative overflow-hidden">
            <img
              src={heroDog}
              alt="Frissen fésült, szalagos pomerán a szalonban"
              className="w-full h-full object-cover"
              width="1000"
              height="1000"
            />
            <div className="absolute inset-6 rounded-[2.5rem] border-4 border-white/40 pointer-events-none" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3">
            <span className="text-2xl">⭐</span>
            <div>
              <p className="font-display text-ink leading-none">3 vélemény</p>
              <p className="text-xs text-ink/60">elégedett gazditól</p>
            </div>
          </div>
        </div>
      </div>

      <div className="wave-bottom">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-16 sm:h-24" aria-hidden="true">
          <path fill="#FFF7F0" d="M0,64 C240,110 480,10 720,40 C960,70 1200,100 1440,50 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
