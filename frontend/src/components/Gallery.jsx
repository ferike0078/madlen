import { useState } from 'react'
import Lightbox from './Lightbox'
import gallery01 from '../assets/gallery/gallery-01.jpg'
import gallery02 from '../assets/gallery/gallery-02.jpg'
import gallery03 from '../assets/gallery/gallery-03.jpg'
import gallery04 from '../assets/gallery/gallery-04.jpg'
import gallery05 from '../assets/gallery/gallery-05.jpg'
import gallery06 from '../assets/gallery/gallery-06.jpg'
import gallery07 from '../assets/gallery/gallery-07.jpg'
import gallery08 from '../assets/gallery/gallery-08.jpg'
import gallery01Full from '../assets/gallery/full/gallery-01.jpg'
import gallery02Full from '../assets/gallery/full/gallery-02.jpg'
import gallery03Full from '../assets/gallery/full/gallery-03.jpg'
import gallery04Full from '../assets/gallery/full/gallery-04.jpg'
import gallery05Full from '../assets/gallery/full/gallery-05.jpg'
import gallery06Full from '../assets/gallery/full/gallery-06.jpg'
import gallery07Full from '../assets/gallery/full/gallery-07.jpg'
import gallery08Full from '../assets/gallery/full/gallery-08.jpg'

// Nikolett valódi munkái a szalonból és fotósessionökből.
// További vendégek fotóival bármikor bővíthető: csak vegyél fel egy új
// { src, full, alt } bejegyzést a GALLERY_PHOTOS tömbbe.
const GALLERY_PHOTOS = [
  { src: gallery01, full: gallery01Full, alt: 'Frissen fürdetett golden retriever a szalon tükrében' },
  { src: gallery02, full: gallery02Full, alt: 'Ápolt szőrű border collie a szalonban' },
  { src: gallery03, full: gallery03Full, alt: 'Formára nyírt vörös törpepudli' },
  { src: gallery04, full: gallery04Full, alt: 'Vidám border collie kutyus fürdetés után' },
  { src: gallery05, full: gallery05Full, alt: 'Kék merle border collie kölyök kozmetika után' },
  { src: gallery06, full: gallery06Full, alt: 'Ápolt szőrű francia bulldog kiskutya' },
  { src: gallery07, full: gallery07Full, alt: 'Formára vágott yorkshire terrier masnival' },
  { src: gallery08, full: gallery08Full, alt: 'Ápolt szőrű labradoodle' },
]

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section id="galeria" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 reveal">
          <h2 className="font-display text-4xl text-ink mb-3">Galéria</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`${photo.alt} — kép megnyitása nagyban`}
              className="aspect-square rounded-3xl overflow-hidden reveal cursor-zoom-in group"
            >
              <img
                src={photo.src}
                alt=""
                className="w-full h-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
                loading="lazy"
                width="700"
                height="700"
              />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox photos={GALLERY_PHOTOS} index={activeIndex} setIndex={setActiveIndex} />
      )}
    </section>
  )
}

export default Gallery
