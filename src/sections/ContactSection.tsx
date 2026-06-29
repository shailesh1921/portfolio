import { Mail, Github, Linkedin } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col items-center text-center gap-8"
    >
      <FadeIn delay={0}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
        >
          Let&apos;s talk
        </h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="text-[#D7E2EA]/70 font-light max-w-md text-sm sm:text-base">
          Open to internships, freelance builds, and collaborations. Reach out
          and let's build something that ships.
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <a href="mailto:singh44shailesh@gmail.com">
          <ContactButton />
        </a>
      </FadeIn>

      <FadeIn delay={0.3}>
        <div className="flex items-center gap-6 mt-2">
          <a
            href="mailto:singh44shailesh@gmail.com"
            className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
          <a
            href="https://github.com/shailesh1921"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://linkedin.com/in/shailesh-singh-410b63324"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </FadeIn>

      <p className="text-[#D7E2EA]/30 text-xs mt-10 font-light">
        © 2026 Shailesh Singh. Built with React, TypeScript & Framer Motion.
      </p>
    </section>
  );
}
