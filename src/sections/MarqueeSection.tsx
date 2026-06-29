import { useEffect, useRef, useState } from 'react';

// Tech stack badges standing in for the original GIF tiles — tied to Shailesh's
// actual stack instead of generic motion-site previews.
const ROW_1 = [
  'React.js',
  'Node.js',
  'Express.js',
  'TypeScript',
  'MySQL',
  'MongoDB',
  'Firebase',
  'Supabase',
  'Tailwind CSS',
  'Framer Motion',
  'Claude API',
];

const ROW_2 = [
  'OpenAI API',
  'JWT Auth',
  'REST APIs',
  'Git & GitHub',
  'Vite',
  'PWA',
  'CI/CD',
  'Postman',
  'Vercel',
  'Netlify',
];

function Tile({ label }: { label: string }) {
  return (
    <div
      className="flex items-center justify-center rounded-2xl shrink-0"
      style={{
        width: 420,
        height: 270,
        background: 'linear-gradient(160deg, #1A1A1A 0%, #0C0C0C 100%)',
        border: '1px solid rgba(215, 226, 234, 0.12)',
      }}
    >
      <span
        className="text-[#D7E2EA] font-semibold uppercase tracking-wide text-center px-6"
        style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2rem)' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const value =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(value);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const row1Tripled = [...ROW_1, ...ROW_1, ...ROW_1];
  const row2Tripled = [...ROW_2, ...ROW_2, ...ROW_2];

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {row1Tripled.map((label, i) => (
            <Tile key={`r1-${i}`} label={label} />
          ))}
        </div>
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {row2Tripled.map((label, i) => (
            <Tile key={`r2-${i}`} label={label} />
          ))}
        </div>
      </div>
    </section>
  );
}
