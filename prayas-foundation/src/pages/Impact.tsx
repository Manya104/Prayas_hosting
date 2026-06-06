import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import { Link } from 'react-router-dom';

function ImpactHero() {
  return (
    <section className="py-20 bg-[#00132c] text-white" aria-label="Impact hero">
      <div className="container text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-[#f8bd2d] text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Measurable Change</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-tight">Transforming Lives Through Action</h1>
          <p className="text-lg text-[#aac8f9] max-w-2xl mx-auto leading-relaxed">
            Our efforts are focused on creating measurable and meaningful outcomes that improve lives and strengthen communities. Through skill development, entrepreneurship support, education, and community engagement initiatives, we strive to create sustainable opportunities for growth and self-reliance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ImpactAreas() {
  const areas = [
    { icon: 'school', title: 'Individuals Trained', desc: 'Providing industry-relevant skills and knowledge to empower individuals for better career opportunities.' },
    { icon: 'diversity_3', title: 'Women Empowered', desc: 'Supporting women through entrepreneurship, skill development, and leadership initiatives.' },
    { icon: 'person', title: 'Youth Supported', desc: 'Helping young people build employable skills, confidence, and career readiness.' },
    { icon: 'groups', title: 'Communities Reached', desc: 'Extending our programs and services to communities across multiple states.' },
    { icon: 'work', title: 'Employment Opportunities Created', desc: 'Connecting trained individuals with employment and self-employment opportunities.' },
    { icon: 'handshake', title: 'CSR Projects Implemented', desc: 'Partnering with corporations to implement impactful social responsibility programs.' },
    { icon: 'campaign', title: 'Awareness Programs Conducted', desc: 'Organizing awareness campaigns on education, health, and community welfare.' },
  ];

  return (
    <section className="py-20 bg-[#f4f3f3]" aria-label="Impact areas">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-3 block">Where We Make A Difference</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight">Impact Areas</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, i) => (
            <motion.div
              key={area.title}
              className="bg-white border border-[#c3c6d0] p-8 hover:border-[#3c5e98] hover:shadow-sm transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 bg-[#f4f3f3] flex items-center justify-center mb-5 group-hover:bg-[#00132c] transition-colors duration-300">
                <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {area.icon}
                </span>
              </div>
              <h3 className="font-semibold text-[#00132c] mb-2 text-lg">{area.title}</h3>
              <p className="text-sm text-[#43474e] leading-relaxed">{area.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Commitment() {
  return (
    <section className="py-20 bg-white" aria-label="Our commitment">
      <div className="container">
        <motion.div
          className="bg-[#00132c] p-12 md:p-16 text-white text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute right-0 bottom-0 opacity-[0.04] pointer-events-none select-none">
            <span className="material-symbols-outlined text-[200px]">favorite</span>
          </div>
          <span className="material-symbols-outlined text-5xl text-[#f8bd2d] mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
          <h2 className="text-3xl font-semibold mb-5 tracking-tight">Our Commitment</h2>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed text-lg mb-8">
            We remain committed to creating positive change by helping individuals gain the skills, confidence, and opportunities they need to achieve long-term success.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/programs" className="bg-[#f8bd2d] text-[#00132c] px-8 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#ffdea0] transition-colors">
              Explore Programs
            </Link>
            <Link to="/donate" className="border border-white/40 text-white px-8 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
              Support Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Impact() {
  return (
    <PageWrapper
      title="Our Impact | Prayas Foundation"
      description="Explore Prayas Foundation's impact — individuals trained, women empowered, communities reached, and employment opportunities created across India."
    >
      <ImpactHero />
      <ImpactAreas />
      <Commitment />
    </PageWrapper>
  );
}
