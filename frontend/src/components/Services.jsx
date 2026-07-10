const SERVICES = [
  {
    icon: "🛁",
    iconBg: "bg-blush-light",
    title: "Fürdetés & szárítás",
    desc: "Kímélő sampon, gondos szárítás minden szőrtípushoz.",
  },
  {
    icon: "✂️",
    iconBg: "bg-gold/20",
    title: "Szőrvágás, nyírás",
    desc: "Fajtára szabott vagy egyedi kívánság szerinti formázás.",
  },
  {
    icon: "🪮",
    iconBg: "bg-sage/20",
    title: "Kefélés, szőrápolás",
    desc: "Csomómentesítés és a szőrzet fényessé tétele.",
  },
  {
    icon: "💅",
    iconBg: "bg-blush-light",
    title: "Körömvágás",
    desc: "Óvatos, stresszmentes körömápolás.",
  },
  {
    icon: "👂",
    iconBg: "bg-gold/20",
    title: "Fül- & szemtisztítás",
    desc: "Higiéniai ápolás gyengéd odafigyeléssel.",
  },
  {
    icon: "💝",
    iconBg: "bg-sage/20",
    title: "Teljes szépségcsomag",
    desc: "A fenti szolgáltatások egyben, kedvezményesen.",
  },
];

function Services() {
  return (
    <section
      id="szolgaltatasok"
      className="relative py-24 px-6 bg-blush-light/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 reveal">
          <h2 className="font-display text-4xl text-ink mb-3">
            Szolgáltatások
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="service-card reveal bg-white rounded-3xl p-7 shadow-sm"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center text-2xl mb-4`}
              >
                {service.icon}
              </div>
              <h3 className="font-display text-xl text-ink mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-ink/65">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="wave-bottom">
        <svg
          viewBox="0 0 1440 100"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-20"
          aria-hidden="true"
        >
          <path
            fill="#FFF7F0"
            d="M0,50 C360,0 1080,100 1440,40 L1440,100 L0,100 Z"
          />
        </svg>
      </div>
    </section>
  );
}

export default Services;
