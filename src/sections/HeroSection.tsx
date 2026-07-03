import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact'];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative h-screen flex flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              {link}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden mt-6 sm:mt-10 md:mt-12 text-center flex flex-col items-center justify-center w-full z-0 px-4">
        <FadeIn delay={0.15} y={40}>
          <h1 className="select-none flex flex-col items-center">
            <span className="text-[#D7E2EA]/50 font-medium tracking-[0.25em] mb-1 sm:mb-2 block" style={{ fontSize: 'clamp(0.875rem, 2vw, 1.75rem)' }}>
              HI, I&apos;M
            </span>
            <span className="hero-heading font-black tracking-tighter leading-[0.95] block uppercase" style={{ fontSize: 'clamp(2.2rem, 8.5vw, 8rem)' }}>
              SHAILESH SINGH
            </span>
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[55%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-[260px] sm:w-[320px] md:w-[380px] lg:w-[440px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="/shailesh.jpg"
              alt="Shailesh Singh"
              className="w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[580px] object-cover object-top select-none pointer-events-none rounded-[2rem] border border-[#D7E2EA]/15 shadow-2xl shadow-black/80"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 mt-auto relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a full-stack developer driven by building production-ready apps that solve real problems
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => scrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  );
}
