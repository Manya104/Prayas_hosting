import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';

function ProgramsHero() {
  return (
    <section className="bg-[#00132c] py-20 text-white relative overflow-hidden" aria-label="Programs hero">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f8bd2d] rounded-full blur-3xl -mr-48 -mt-48" />
      </div>
      <div className="container text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-[#f8bd2d] text-xs font-bold uppercase tracking-[0.2em] mb-4 block">What We Offer</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Building Skills for a Better Future
          </h1>
          <p className="text-lg text-[#aac8f9] max-w-2xl mx-auto mb-10 leading-relaxed">
            Prayas Foundation offers industry-relevant training programs designed to enhance employability, entrepreneurship, and workforce readiness. Our programs combine practical learning, expert guidance, and skill-based training to help individuals achieve their career goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#govt" className="bg-[#f8bd2d] text-[#00132c] px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#ffdea0] transition-colors">
              Government Projects
            </a>
            <a href="#csr" className="border border-[#aac8f9] text-[#aac8f9] px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
              CSR Initiatives
            </a>
            <a href="#skills" className="border border-[#aac8f9] text-[#aac8f9] px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
              Skill Programs
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function GovernmentProjects() {
  const keyInitiatives = [
    {
      icon: 'military_tech',
      title: 'Skill India Mission',
      desc: "Supporting India's vision of creating a skilled and future-ready workforce through training and vocational education.",
    },
    {
      icon: 'construction',
      title: 'PM Vishwakarma',
      desc: 'Supporting traditional artisans and craftspeople through skill enhancement, capacity building, and entrepreneurship development.',
    },
    {
      icon: 'school',
      title: 'PMKVY',
      desc: 'Facilitating skill training, certification, and employment-focused learning opportunities under Pradhan Mantri Kaushal Vikas Yojana.',
    },
  ];

  const stateMissions = [
    'Karnataka Skill Development Mission',
    'Bihar Skill Development Mission',
    'Uttar Pradesh Skill Development Mission',
  ];

  const approach = [
    { icon: 'groups', label: 'Community Outreach and Mobilization' },
    { icon: 'person_search', label: 'Candidate Identification and Enrollment' },
    { icon: 'cast_for_education', label: 'Training Delivery and Capacity Building' },
    { icon: 'verified', label: 'Assessment and Certification' },
    { icon: 'work', label: 'Placement Support' },
    { icon: 'lightbulb', label: 'Entrepreneurship Guidance and Mentorship' },
  ];

  return (
    <section className="py-24 bg-white" id="govt" aria-label="Government projects">
      <div className="container">
        <div className="mb-14">
          <span className="text-[#f8bd2d] text-sm font-bold uppercase tracking-[0.2em]">Public Sector Partnership</span>
          <h2 className="text-3xl font-semibold text-[#00132c] mt-2 mb-3 tracking-tight">Government Projects & Skill Missions</h2>
          <div className="w-16 h-1 bg-[#f8bd2d] mt-4" />
          <p className="text-[#43474e] mt-6 max-w-3xl leading-relaxed">
            Prayas Foundation actively contributes to various skill development and workforce enhancement initiatives aimed at improving employability, entrepreneurship, and economic participation. By working alongside government-led programs and missions, we help individuals acquire industry-relevant skills and access opportunities for growth and self-employment.
          </p>
        </div>

        {/* Key Initiatives */}
        <h3 className="text-xl font-semibold text-[#00132c] mb-6">Key Initiatives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {keyInitiatives.map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-[#f4f3f3] border border-[#c3c6d0] p-8 hover:border-[#3c5e98] transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 bg-[#00132c] flex items-center justify-center mb-5">
                <span className="material-symbols-outlined text-[#f8bd2d]">{item.icon}</span>
              </div>
              <h4 className="text-lg font-semibold text-[#00132c] mb-3">{item.title}</h4>
              <p className="text-sm text-[#43474e] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* State Missions */}
        <div className="bg-[#00132c] p-8 mb-14">
          <h3 className="text-lg font-semibold text-white mb-5">State Skill Development Missions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stateMissions.map((mission) => (
              <div key={mission} className="flex items-center gap-3 text-white/80">
                <span className="material-symbols-outlined text-[#f8bd2d] text-base">location_on</span>
                <span className="text-sm">{mission}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Approach */}
        <h3 className="text-xl font-semibold text-[#00132c] mb-6">Our Implementation Approach</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {approach.map((step, i) => (
            <motion.div
              key={step.label}
              className="flex items-center gap-4 bg-white border border-[#c3c6d0] p-5 hover:border-[#3c5e98] transition-all"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="w-10 h-10 bg-[#f4f3f3] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#3c5e98] text-sm">{step.icon}</span>
              </div>
              <span className="text-sm font-medium text-[#00132c]">{step.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CSRSection() {
  const areas = [
    { icon: 'school', title: 'Education', desc: 'Promoting access to quality education and learning opportunities.' },
    { icon: 'diversity_3', title: 'Women Empowerment', desc: 'Supporting women through skill development, entrepreneurship, and leadership initiatives.' },
    { icon: 'payments', title: 'Livelihood Development', desc: 'Creating opportunities for sustainable income generation and employment.' },
    { icon: 'holiday_village', title: 'Rural Development', desc: 'Strengthening communities through capacity building and awareness programs.' },
    { icon: 'health_and_safety', title: 'Health & Awareness', desc: 'Conducting programs that promote health, hygiene, and community well-being.' },
    { icon: 'rocket_launch', title: 'Entrepreneurship Promotion', desc: 'Encouraging innovation and self-employment through training and mentorship.' },
  ];

  const whyPartner = [
    'Professional project management',
    'Strong community engagement',
    'Transparent implementation processes',
    'Outcome-driven approach',
    'Sustainable impact model',
  ];

  return (
    <section className="py-24 bg-[#f4f3f3] border-y border-[#c3c6d0]" id="csr" aria-label="CSR initiatives">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-[#f8bd2d] text-sm font-bold uppercase tracking-[0.2em]">Corporate Responsibility</span>
          <h2 className="text-3xl font-semibold text-[#00132c] mt-2 tracking-tight">CSR Initiatives</h2>
          <p className="text-[#43474e] mt-4 max-w-2xl mx-auto leading-relaxed">
            Prayas Foundation collaborates with corporate organizations and institutions to implement impactful Corporate Social Responsibility (CSR) initiatives that contribute to inclusive growth and social development. Our CSR projects are designed to address critical challenges related to education, employability, livelihoods, women empowerment, and community welfare.
          </p>
        </div>

        <h3 className="text-xl font-semibold text-[#00132c] mb-6 text-center">Areas of Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {areas.map((area, i) => (
            <motion.div
              key={area.title}
              className="bg-white p-8 border-b-4 border-[#f8bd2d] shadow-sm hover:shadow-md transition-shadow group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 bg-[#002850] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#f8bd2d]">{area.icon}</span>
              </div>
              <h4 className="text-lg font-semibold text-[#00132c] mb-2">{area.title}</h4>
              <p className="text-sm text-[#43474e] leading-relaxed">{area.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Partner */}
        <motion.div
          className="bg-[#00132c] p-10 text-white flex flex-col md:flex-row items-center gap-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex-grow">
            <h3 className="text-2xl font-semibold mb-4">Why Partner With Us?</h3>
            <ul className="space-y-3">
              {whyPartner.map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="material-symbols-outlined text-[#f8bd2d] text-base">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Link to="/contact" className="bg-[#f8bd2d] text-[#00132c] px-8 py-4 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#ffdea0] transition-colors whitespace-nowrap flex-shrink-0">
            Get In Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function SkillPrograms() {
  const trainingAreas = [
    { icon: 'hotel', title: 'Hospitality & Tourism', desc: 'Preparing candidates for opportunities in hospitality, tourism, and customer service industries.' },
    { icon: 'storefront', title: 'Retail Management', desc: 'Developing skills required for modern retail operations and customer engagement.' },
    { icon: 'account_balance', title: 'Banking & Financial Services', desc: 'Training individuals for careers in banking, finance, and financial services sectors.' },
    { icon: 'campaign', title: 'Digital Marketing', desc: 'Providing practical knowledge in social media marketing, content creation, branding, and digital outreach.' },
    { icon: 'computer', title: 'IT & Computer Skills', desc: 'Enhancing digital literacy and technology-related competencies.' },
    { icon: 'spa', title: 'Beauty & Wellness', desc: 'Offering professional training for careers in beauty, wellness, and personal care services.' },
    { icon: 'rocket_launch', title: 'Entrepreneurship Development', desc: 'Supporting aspiring entrepreneurs with business planning and growth strategies.' },
    { icon: 'psychology', title: 'Soft Skills & Personality Development', desc: 'Building communication, leadership, teamwork, and workplace readiness skills.' },
  ];

  const benefits = [
    { icon: 'menu_book', label: 'Industry-Oriented Curriculum' },
    { icon: 'build', label: 'Practical Learning' },
    { icon: 'person', label: 'Expert Trainers' },
    { icon: 'verified', label: 'Certification Support' },
    { icon: 'explore', label: 'Career Guidance' },
    { icon: 'work', label: 'Placement Assistance' },
  ];

  return (
    <section className="py-24 bg-white" id="skills" aria-label="Skill development programs">
      <div className="container">
        <div className="mb-14">
          <span className="text-[#f8bd2d] text-sm font-bold uppercase tracking-[0.2em]">Training Programs</span>
          <h2 className="text-3xl font-semibold text-[#00132c] mt-2 tracking-tight">Skill Development Programs</h2>
          <div className="w-16 h-1 bg-[#f8bd2d] mt-4" />
        </div>

        <h3 className="text-xl font-semibold text-[#00132c] mb-6">Training Areas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {trainingAreas.map((area, i) => (
            <motion.div
              key={area.title}
              className="bg-white border border-[#c3c6d0] p-7 hover:border-[#3c5e98] hover:shadow-sm transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="w-10 h-10 bg-[#f4f3f3] flex items-center justify-center mb-5 group-hover:bg-[#00132c] transition-colors">
                <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors">{area.icon}</span>
              </div>
              <h4 className="font-semibold text-[#00132c] mb-2">{area.title}</h4>
              <p className="text-sm text-[#43474e] leading-relaxed">{area.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Program Benefits */}
        <motion.div
          className="bg-[#f4f3f3] border border-[#c3c6d0] p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-[#00132c] mb-6 text-center">Program Benefits</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.label}
                className="text-center"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-2 block" style={{ fontVariationSettings: "'FILL' 1" }}>{b.icon}</span>
                <span className="text-xs font-semibold text-[#00132c]">{b.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-10 bg-[#00132c] p-10 text-white flex flex-col md:flex-row items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex-grow">
            <h3 className="text-2xl font-semibold mb-2">Interested in Our Programs?</h3>
            <p className="text-white/75 max-w-3xl text-sm leading-relaxed">Get in touch to learn more about enrollment, partnerships, or custom training programs tailored to your organization's needs.</p>
          </div>
          <Link to="/contact" className="bg-[#f8bd2d] text-[#00132c] px-8 py-4 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#ffdea0] transition-colors whitespace-nowrap flex-shrink-0">
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Programs() {
  return (
    <PageWrapper
      title="Programs | Prayas Foundation"
      description="Explore Prayas Foundation's skill development programs, government projects, CSR initiatives, and vocational training across India."
    >
      <ProgramsHero />
      <GovernmentProjects />
      <CSRSection />
      <SkillPrograms />
    </PageWrapper>
  );
}
