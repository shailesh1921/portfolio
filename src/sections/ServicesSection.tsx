import FadeIn from '../components/FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'Full-Stack Development',
    description:
      'End-to-end web applications built with React.js, Node.js, and Express.js — from database schema to deployed product, with clean architecture throughout.',
  },
  {
    number: '02',
    name: 'AI Integration',
    description:
      'Embedding Claude API and OpenAI API into production apps — adaptive engines, smart scanners, and assistants that cut manual work and add real intelligence.',
  },
  {
    number: '03',
    name: 'API & Auth Design',
    description:
      'REST API design, JWT authentication, role-based access, and rate-limiting middleware built to hold up under real traffic and real users.',
  },
  {
    number: '04',
    name: 'Database Architecture',
    description:
      'Relational and non-relational schemas across MySQL, MongoDB, Firebase, and Supabase — normalized, indexed, and built for real-time sync.',
  },
  {
    number: '05',
    name: 'Deployment & CI/CD',
    description:
      'Shipping fast with Vite, GitHub Pages, Vercel, and Netlify — automated pipelines, sub-2s load times, and PWA builds that work offline.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1}>
            <div
              className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : 'none',
              }}
            >
              <span
                className="text-[#0C0C0C] font-black shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1 }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-3 sm:gap-4 pt-2 sm:pt-4">
                <h3
                  className="text-[#0C0C0C] font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
