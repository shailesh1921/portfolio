import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

interface Project {
  number: string;
  category: string;
  name: string;
  tagline: string;
  link?: string;
  image1: string;
  image2: string;
  image3: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Client',
    name: 'Textile Mill ERP',
    tagline: 'React.js · Node.js · Express.js · MySQL',
    image1:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    image2:
      'https://images.unsplash.com/photo-1565514020179-026b92b2d70b?w=800&q=80',
    image3:
      'https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=800&q=80',
  },
  {
    number: '02',
    category: 'Personal',
    name: 'FitAura',
    tagline: 'React.js · Node.js · Claude API · Firebase · PWA',
    link: 'https://shailesh1921.github.io/fitaura',
    image1:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    image2:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    image3:
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
  },
  {
    number: '03',
    category: 'Personal',
    name: 'Aylthra',
    tagline: 'React.js · Express.js · Supabase · MongoDB',
    link: 'https://aylthra.vercel.app',
    image1:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    image2:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    image3:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  },
];

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-24 md:top-32 h-[85vh]"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 h-full flex flex-col"
      >
        {/* Top row */}
        <div className="flex items-start justify-between gap-4 flex-wrap mb-6 sm:mb-8">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="text-[#D7E2EA] font-black"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1 }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-medium">
                {project.category}
              </span>
              <span
                className="hero-heading font-black uppercase leading-none"
                style={{ fontSize: 'clamp(1.4rem, 4vw, 3rem)' }}
              >
                {project.name}
              </span>
              <span className="text-[#D7E2EA]/50 text-xs sm:text-sm font-light tracking-wide">
                {project.tagline}
              </span>
            </div>
          </div>
          {project.link && <LiveProjectButton href={project.link} />}
        </div>

        {/* Bottom row: image grid */}
        <div className="flex gap-3 sm:gap-4 flex-1">
          <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
            <img
              src={project.image1}
              alt={`${project.name} preview 1`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.image2}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <div style={{ width: '60%' }}>
            <img
              src={project.image3}
              alt={`${project.name} preview 3`}
              loading="lazy"
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-5 sm:px-8 md:px-10 pt-20 pb-32 sm:pb-40"
    >
      <FadeIn delay={0}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} total={PROJECTS.length} />
        ))}
      </div>
    </section>
  );
}
