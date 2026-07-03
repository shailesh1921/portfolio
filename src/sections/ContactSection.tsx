import { Mail, Github, Linkedin, Phone } from 'lucide-react';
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
        <div className="flex flex-col gap-4 mt-6 text-left border-t border-[#D7E2EA]/10 pt-8 w-full max-w-md">
          <a
            href="tel:+919173108730"
            className="flex items-center gap-4 text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors group"
          >
            <div className="p-2.5 rounded-xl bg-[#D7E2EA]/5 group-hover:bg-[#D7E2EA]/10 transition-colors border border-[#D7E2EA]/10">
              <Phone size={20} className="text-[#bbccd7]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest font-semibold">Phone</span>
              <span className="font-light tracking-wide text-sm sm:text-base">+91 91731 08730</span>
            </div>
          </a>
          
          <a
            href="mailto:singh44shailesh@gmail.com"
            className="flex items-center gap-4 text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors group"
          >
            <div className="p-2.5 rounded-xl bg-[#D7E2EA]/5 group-hover:bg-[#D7E2EA]/10 transition-colors border border-[#D7E2EA]/10">
              <Mail size={20} className="text-[#bbccd7]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest font-semibold">Email</span>
              <span className="font-light tracking-wide text-sm sm:text-base">singh44shailesh@gmail.com</span>
            </div>
          </a>

          <a
            href="https://github.com/shailesh1921"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors group"
          >
            <div className="p-2.5 rounded-xl bg-[#D7E2EA]/5 group-hover:bg-[#D7E2EA]/10 transition-colors border border-[#D7E2EA]/10">
              <Github size={20} className="text-[#bbccd7]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest font-semibold">GitHub</span>
              <span className="font-light tracking-wide text-sm sm:text-base">github.com/shailesh1921</span>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/shailesh-singh-410b63324"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors group"
          >
            <div className="p-2.5 rounded-xl bg-[#D7E2EA]/5 group-hover:bg-[#D7E2EA]/10 transition-colors border border-[#D7E2EA]/10">
              <Linkedin size={20} className="text-[#bbccd7]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest font-semibold">LinkedIn</span>
              <span className="font-light tracking-wide text-sm sm:text-base">linkedin.com/in/shailesh-singh-410b63324</span>
            </div>
          </a>
        </div>
      </FadeIn>

      <p className="text-[#D7E2EA]/30 text-xs mt-12 font-light">
        © 2026 Shailesh Singh. Built with React, TypeScript & Framer Motion.
      </p>
    </section>
  );
}
