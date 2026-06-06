import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';

export default function Donate() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', amount: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setStatus('sending');
    setTimeout(() => setStatus('done'), 1800);
  };

  const waysToSupport = [
    { icon: 'school', title: 'Sponsor a Student', desc: 'Help a student access quality education and skill development training.' },
    { icon: 'cast_for_education', title: 'Support Training Programs', desc: 'Fund vocational and skill development programs for youth and communities.' },
    { icon: 'holiday_village', title: 'Fund Community Projects', desc: 'Contribute to community welfare, rural development, and awareness programs.' },
    { icon: 'diversity_3', title: 'Support Women Empowerment', desc: 'Empower women through entrepreneurship, skill training, and leadership initiatives.' },
    { icon: 'handshake', title: 'Partner Through CSR Programs', desc: 'Collaborate with us to implement impactful corporate social responsibility projects.' },
  ];

  return (
    <PageWrapper
      title="Support Us | Prayas Foundation"
      description="Support Prayas Foundation's mission. Your contribution can help provide education, skill development, mentorship, and livelihood opportunities."
    >
      {/* Hero */}
      <section className="py-20 bg-[#00132c] text-white" aria-label="Donate hero">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#f8bd2d] text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Support Our Mission</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight tracking-tight">Support Our Mission</h1>
            <p className="text-lg text-[#aac8f9] max-w-2xl mx-auto leading-relaxed mb-3">
              Your contribution can help provide education, skill development, mentorship, and livelihood opportunities to individuals who need them most.
            </p>
            <p className="text-sm text-[#aac8f9]/80 max-w-xl mx-auto">
              Every contribution, regardless of size, helps us extend our reach and create greater social impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ways to Support */}
      <section className="py-20 bg-[#f4f3f3]" aria-label="Ways to support">
        <div className="container">
          <h2 className="text-3xl font-semibold text-[#1a1c1c] mb-3 tracking-tight text-center">Ways to Support</h2>
          <p className="text-[#43474e] text-center mb-12 max-w-xl mx-auto">Choose how you'd like to make a difference. Every form of support creates lasting impact.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {waysToSupport.map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-white border border-[#c3c6d0] p-8 hover:border-[#3c5e98] hover:shadow-sm transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="w-12 h-12 bg-[#f4f3f3] flex items-center justify-center mb-5 group-hover:bg-[#00132c] transition-colors duration-300">
                  <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-semibold text-[#00132c] mb-2">{item.title}</h3>
                <p className="text-sm text-[#43474e] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Donation Form */}
          {status === 'done' ? (
            <div className="text-center bg-white border border-[#c3c6d0] p-12 max-w-xl mx-auto">
              <span className="material-symbols-outlined text-6xl text-[#3c5e98] mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              <h3 className="text-xl font-semibold text-[#00132c] mb-2">Thank You, {form.name}!</h3>
              <p className="text-[#43474e] mb-4">Your interest in supporting our mission has been noted. Our team will reach out to you at {form.email} with details on how to proceed.</p>
              <p className="text-sm text-[#43474e]">Together, we can create opportunities and transform lives.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#c3c6d0] p-8 max-w-xl mx-auto">
              <h3 className="text-xl font-semibold text-[#00132c] mb-6">Get In Touch to Contribute</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <label htmlFor="dname" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Full Name *</label>
                  <input id="dname" required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98]" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="demail" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Email Address *</label>
                  <input id="demail" type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98]" placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="dphone" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Phone Number</label>
                  <input id="dphone" type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98]" placeholder="+91 XXXXXXXXXX" />
                </div>
                <div>
                  <label htmlFor="damount" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">How Would You Like to Support?</label>
                  <select id="damount" value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] bg-white">
                    <option value="">Select an option...</option>
                    <option value="sponsor-student">Sponsor a Student</option>
                    <option value="training-programs">Support Training Programs</option>
                    <option value="community-projects">Fund Community Projects</option>
                    <option value="women-empowerment">Support Women Empowerment</option>
                    <option value="csr-partnership">Partner Through CSR</option>
                    <option value="general">General Contribution</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-[#00132c] text-white py-4 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#002850] transition-colors">
                {status === 'sending' ? 'Submitting…' : 'Submit'}
              </button>
              <p className="text-xs text-[#74777f] mt-4 text-center">Together, we can create opportunities and transform lives.</p>
            </form>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
