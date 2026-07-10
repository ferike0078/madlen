// PLACEHOLDER CONTENT: cseréld valódi vásárlói véleményekre (szöveg + gazdi neve),
// amint Nikolett gyűjt visszajelzéseket a vendégektől.
const PLACEHOLDER_REVIEWS = [
  'Ide kerül majd egy valódi vásárlói vélemény.',
  'Ide kerül majd egy valódi vásárlói vélemény.',
  'Ide kerül majd egy valódi vásárlói vélemény.',
]

function Testimonials() {
  return (
    <section className="py-20 px-6 bg-blush-deep relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center reveal">
        <h2 className="font-display text-3xl text-white mb-10">Vélemények</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {PLACEHOLDER_REVIEWS.map((review, i) => (
            <div key={i} className="bg-white/10 border border-white/20 rounded-2xl p-6 text-white/90">
              <p className="text-2xl mb-2" aria-label="5 csillagos értékelés">⭐⭐⭐⭐⭐</p>
              <p className="text-sm italic">{review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
