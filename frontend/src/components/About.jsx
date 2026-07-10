import salonPhoto from "../assets/about/salon.jpg";
import certificatePhoto from "../assets/about/certificate.jpg";

function About() {
  return (
    <section id="rolam" className="relative py-24 px-6 bg-cream">
      <div className="max-w-4xl mx-auto text-center reveal">
        <svg
          className="mx-auto mb-6"
          width="60"
          height="40"
          viewBox="0 0 60 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 30c0-8 6-14 14-14M14 12c0-5 4-8 8-4M46 30c0-8-6-14-14-14M46 12c0-5-4-8-8-4"
            stroke="#9CB899"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-hand text-3xl text-blush-deep mb-4">
          &quot;Minden négylábú kedvencet szeretettel várok&quot;
        </p>
        <h2 className="font-display text-3xl text-ink mb-6">Rólam</h2>
        <p className="text-lg text-ink/75 leading-relaxed max-w-2xl mx-auto">
          Buda-Kemény Nikolett vagyok, végzett kutyakozmetikus. Gyulafirátóton
          megnyitottam a saját kutyakozmetikámat, ahová szeretettel várok minden
          négylábú kedvencet — rengeteg türelemmel és odafigyeléssel, mintha a
          saját kutyám lenne.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6 mt-12 reveal">
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src={salonPhoto}
            alt="A Madlen Kutyakozmetika szalon belső tere Gyulafirátóton"
            className="w-full h-64 object-cover"
            loading="lazy"
            width="900"
            height="506"
          />
          <p className="bg-white py-3 text-sm font-semibold text-ink/70 pl-2">
            A szalon Gyulafirátóton
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src={certificatePhoto}
            alt="Buda-Kemény Nikolett szakmai tanúsítványa"
            className="w-full h-64 object-contain bg-white"
            loading="lazy"
            width="206"
            height="206"
          />
          <p className="bg-white py-3 text-sm font-semibold text-ink/70 pl-2">
            Szakmai tanúsítvány
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
