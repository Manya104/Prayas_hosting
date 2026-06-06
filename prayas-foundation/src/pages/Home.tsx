import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../components/home/HeroSection';
import ImpactBentoGrid from '../components/home/ImpactBentoGrid';
import PartnersSection from '../components/home/PartnersSection';
import NewsletterCTA from '../components/home/NewsletterCTA';
import { motion } from 'framer-motion';

function VisionMission() {
  return (
    <section className="py-20 bg-white" aria-label="Vision and Mission">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            className="bg-[#00132c] text-white p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="material-symbols-outlined text-[#f8bd2d] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
              <h2 className="text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-white/80 leading-relaxed">
              To build an empowered, skilled, and self-reliant society where every individual has access to opportunities for growth, dignity, and sustainable livelihoods.
            </p>
          </motion.div>

          <motion.div
            className="bg-[#f4f3f3] border border-[#c3c6d0] p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="material-symbols-outlined text-[#3c5e98] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
              <h2 className="text-2xl font-bold text-[#00132c]">Our Mission</h2>
            </div>
            <ul className="space-y-3">
              {[
                'Promote skill development and vocational education.',
                'Enhance employability and entrepreneurship opportunities.',
                'Empower women and underserved communities.',
                'Support community development through education and awareness.',
                'Collaborate with stakeholders to create sustainable social impact.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#43474e] leading-relaxed">
                  <span className="material-symbols-outlined text-[#f8bd2d] text-base mt-0.5 flex-shrink-0">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FocusAreas() {
  const areas = [
    { icon: 'engineering', title: 'Skill Development' },
    { icon: 'school', title: 'Vocational Education' },
    { icon: 'work', title: 'Youth Employability' },
    { icon: 'rocket_launch', title: 'Entrepreneurship Development' },
    { icon: 'diversity_3', title: 'Women Empowerment' },
    { icon: 'computer', title: 'Digital Literacy' },
    { icon: 'groups', title: 'Community Welfare' },
    { icon: 'handshake', title: 'CSR Implementation' },
  ];

  return (
    <section className="py-20 bg-[#f4f3f3]" aria-label="Focus areas">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-xs text-[#3c5e98] font-bold uppercase tracking-[0.2em] mb-2 block">What We Focus On</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight">Our Focus Areas</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {areas.map((area, i) => (
            <motion.div
              key={area.title}
              className="bg-white border border-[#c3c6d0] p-6 text-center hover:border-[#3c5e98] hover:shadow-sm transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="w-12 h-12 bg-[#f4f3f3] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#00132c] transition-colors duration-300">
                <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors duration-300">{area.icon}</span>
              </div>
              <h3 className="font-semibold text-[#00132c] text-sm">{area.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    { icon: 'verified_user', title: 'Experienced Leadership', desc: 'Experienced leadership and professional expertise driving impactful programs.' },
    { icon: 'hub', title: 'Strong Networks', desc: 'Strong industry and institutional networks enabling wider reach.' },
    { icon: 'groups', title: 'Community-Focused', desc: 'Community-focused development approach ensuring grassroots impact.' },
    { icon: 'account_balance', title: 'Project Implementation', desc: 'Government and CSR project implementation support across India.' },
    { icon: 'workspace_premium', title: 'Transparency & Quality', desc: 'Commitment to transparency, quality, and measurable impact.' },
  ];

  return (
    <section className="py-20 bg-white" aria-label="Why choose us">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-xs text-[#3c5e98] font-bold uppercase tracking-[0.2em] mb-2 block">Our Strengths</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight">Why Choose Prayas Foundation?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className="text-center p-6 border border-[#c3c6d0] hover:border-[#3c5e98] transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>{r.icon}</span>
              <h3 className="font-semibold text-[#00132c] text-sm mb-2">{r.title}</h3>
              <p className="text-xs text-[#43474e] leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageWrapper
      title="Prayas Foundation | Empowering Communities Through Skill Development"
      description="Prayas Foundation is a social development organization dedicated to empowering individuals and communities through skill development, vocational education, entrepreneurship promotion, and livelihood generation initiatives across India."
    >
      <HeroSection />
      <VisionMission />
      <FocusAreas />
      <ImpactBentoGrid />
      <WhyChooseUs />
      <PartnersSection />
      <NewsletterCTA />
    </PageWrapper>
  );
}
