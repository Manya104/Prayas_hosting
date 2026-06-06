import { motion } from 'framer-motion';
import { contentService } from '../../services/contentService';

export default function PartnersSection() {
  const partners = contentService.getPartners();

  return (
    <section className="py-20 bg-white" aria-label="Partners and associations">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-xs text-[#3c5e98] font-bold uppercase tracking-[0.2em] mb-2 block">Partners & Associations</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight mb-3">Collaborating for Greater Impact</h2>
          <p className="text-[#43474e] max-w-2xl mx-auto leading-relaxed">
            Prayas Foundation believes that meaningful change is achieved through strong partnerships and collective action. We work closely with government agencies, educational institutions, industry partners, CSR organizations, training providers, and community stakeholders to maximize our impact and reach.
          </p>
          <p className="text-sm text-[#43474e] mt-3 max-w-xl mx-auto">
            Together, we are creating opportunities that contribute to a more skilled, empowered, and inclusive society.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.id}
              className="partner-logo flex flex-col items-center gap-3 cursor-default"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              aria-label={partner.name}
            >
              <span className="material-symbols-outlined text-4xl text-[#74777f]">{partner.icon}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#43474e]">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
