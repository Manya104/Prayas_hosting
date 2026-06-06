import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

interface ImpactCardProps {
  icon: string;
  title: string;
  description: string;
  variant: 'light' | 'navy' | 'gold';
  delay?: number;
}

function ImpactCard({ icon, title, description, variant, delay = 0 }: ImpactCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '-60px' });

  const variants = {
    light: 'bg-white border border-[#c3c6d0] text-[#1a1c1c]',
    navy: 'bg-[#00132c] text-white',
    gold: 'bg-[#f8bd2d] text-[#261a00]',
  };

  const iconColor = {
    light: 'text-[#3c5e98]',
    navy: 'text-[#f8bd2d]',
    gold: 'text-[#261a00]',
  };

  const descColor = {
    light: 'text-[#43474e]',
    navy: 'text-white/75',
    gold: 'text-[#5c4300]',
  };

  return (
    <motion.div
      ref={cardRef}
      className={`bento-card p-8 flex flex-col justify-between min-h-[200px] ${variants[variant]}`}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      <span className={`material-symbols-outlined text-4xl ${iconColor[variant]}`}
        style={{ fontVariationSettings: "'FILL' 1" }}>
        {icon}
      </span>
      <div className="mt-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className={`text-sm leading-relaxed ${descColor[variant]}`}>{description}</p>
      </div>
    </motion.div>
  );
}

export default function ImpactBentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#f4f3f3] border-y border-[#c3c6d0]/30"
      id="impact"
      aria-label="Our impact"
    >
      <div className="container">
        <div className="mb-14">
          <span className="text-xs text-[#43474e] uppercase tracking-[0.2em] font-semibold">Transforming Lives Through Action</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] mt-2 mb-3 tracking-tight">
            Our Impact
          </h2>
          <p className="text-[#43474e] max-w-2xl">
            Our efforts are focused on creating measurable and meaningful outcomes that improve lives and strengthen communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <ImpactCard
              icon="school"
              title="Individuals Trained"
              description="Providing industry-relevant skills and knowledge to empower individuals for better career opportunities across India."
              variant="light"
              delay={0}
            />
          </div>

          <ImpactCard
            icon="diversity_3"
            title="Women Empowered"
            description="Supporting women through entrepreneurship, skill development, and leadership initiatives."
            variant="navy"
            delay={0.1}
          />

          <ImpactCard
            icon="work"
            title="Employment Created"
            description="Connecting trained individuals with employment and self-employment opportunities."
            variant="gold"
            delay={0.2}
          />

          <motion.div
            className="md:col-span-2 bento-card bg-white border border-[#c3c6d0] p-8 flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="z-10">
              <h3 className="text-lg font-semibold text-[#1a1c1c] mb-2">Communities Reached</h3>
              <p className="text-sm text-[#43474e] max-w-sm">
                Through skill development, entrepreneurship support, education, and community engagement initiatives, we strive to create sustainable opportunities for growth and self-reliance.
              </p>
            </div>
            <Link
              to="/impact"
              className="flex-shrink-0 flex items-center gap-2 text-[#3c5e98] font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all group z-10"
            >
              View Impact
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
            <div className="absolute right-0 bottom-0 opacity-[0.04] pointer-events-none select-none">
              <span className="material-symbols-outlined text-[200px]">trending_up</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
