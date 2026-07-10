const CONTACT_ITEMS = [
  { icon: "📍", content: <span>8412 Gyulafirátót, Hajmáskéri utca 21.</span> },
  {
    icon: "📞",
    content: (
      <a
        href="tel:+36706049217"
        className="hover:text-blush-deep font-semibold"
      >
        +36 70 604 9217
      </a>
    ),
  },
  {
    icon: "✉️",
    content: (
      <a
        href="mailto:nikolett.kemeny379@gmail.com"
        className="hover:text-blush-deep font-semibold"
      >
        nikolett.kemeny379@gmail.com
      </a>
    ),
  },
  {
    icon: "📷",
    content: (
      <a
        href="https://instagram.com/madlenkutyakozmetika"
        target="_blank"
        rel="noopener"
        className="hover:text-blush-deep font-semibold"
      >
        @madlenkutyakozmetika
      </a>
    ),
  },
  {
    icon: "💬",
    content: (
      <a
        href="https://wa.me/36706049217"
        target="_blank"
        rel="noopener"
        className="hover:text-blush-deep font-semibold"
      >
        WhatsApp üzenet
      </a>
    ),
  },
];

function Contact() {
  return (
    <section id="kapcsolat" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <div className="reveal">
          <h2 className="font-display text-4xl text-ink mb-6">
            Foglaljon időpontot
          </h2>
          <div className="space-y-4 text-ink/80">
            {CONTACT_ITEMS.map((item, i) => (
              <p key={i} className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full bg-blush-light flex items-center justify-center"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                {item.content}
              </p>
            ))}
          </div>
          <a
            href="tel:+36706049217"
            className="inline-block mt-8 bg-gold hover:bg-gold-deep text-white font-display px-8 py-3.5 rounded-full shadow-lg transition-colors"
          >
            Hívás most
          </a>
        </div>
        <div className="reveal rounded-3xl overflow-hidden shadow-lg h-72 md:h-auto">
          <iframe
            className="w-full h-full min-h-[280px]"
            src="https://www.google.com/maps?q=Hajm%C3%A1sk%C3%A9ri%20utca%2021%2C%20Gyulafir%C3%A1t%C3%B3t%2C%208412&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Madlen Kutyakozmetika térkép"
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;
