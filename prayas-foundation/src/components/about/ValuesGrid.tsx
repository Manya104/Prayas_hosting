import { motion } from 'framer-motion';

const values = [
  {
    icon: 'verified',
    title: 'Integrity',
    description: 'We uphold the highest standards of honesty, transparency, and accountability.',
  },
  {
    icon: 'diversity_3',
    title: 'Inclusiveness',
    description: 'We believe every individual deserves equal access to opportunities.',
  },
  {
    icon: 'workspace_premium',
    title: 'Excellence',
    description: 'We strive for quality and continuous improvement in everything we do.',
  },
  {
    icon: 'lightbulb',
    title: 'Innovation',
    description: 'We embrace creative solutions to address social challenges.',
  },
  {
    icon: 'rocket_launch',
    title: 'Empowerment',
    description: 'We focus on enabling individuals to become self-reliant and confident.',
  },
  {
    icon: 'eco',
    title: 'Sustainability',
    description: 'We work toward creating long-term and measurable impact.',
  },
];

export default function ValuesGrid() {
  return (
    <section className="py-20 bg-[#f4f3f3]" aria-label="Our core values">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-3 block">What Drives Us</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight mb-3">Our Core Values</h2>
          <p className="text-[#43474e] max-w-xl mx-auto">
            These principles guide every initiative, partnership, and decision at Prayas Foundation.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="bg-white border border-[#c3c6d0] p-8 hover:border-[#3c5e98] hover:shadow-sm transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 bg-[#f4f3f3] flex items-center justify-center mb-5 group-hover:bg-[#00132c] transition-colors duration-300">
                <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {value.icon}
                </span>
              </div>
              <h3 className="font-semibold text-[#00132c] mb-2 text-lg">{value.title}</h3>
              <p className="text-sm text-[#43474e] leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
