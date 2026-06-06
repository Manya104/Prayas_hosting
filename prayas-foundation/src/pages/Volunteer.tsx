import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';

function JoinUsForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', city: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => { setStatus('sent'); }, 1500);
  };

  if (status === 'sent') return (
    <div className="text-center py-16 bg-white border border-[#c3c6d0] p-8">
      <span className="material-symbols-outlined text-6xl text-[#3c5e98] mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
      <h3 className="text-xl font-semibold text-[#00132c] mb-2">Thank You for Your Interest!</h3>
      <p className="text-[#43474e]">Our team will reach out to you within 3 business days to discuss next steps.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#c3c6d0] p-8 space-y-5">
      <h3 className="text-xl font-semibold text-[#00132c] mb-2">Express Your Interest</h3>
      <p className="text-sm text-[#43474e] mb-4">Fill out the form below and our team will get back to you.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[['name', 'Full Name', 'text', 'Your name'], ['email', 'Email', 'email', 'you@example.com'], ['phone', 'Phone', 'tel', '+91 XXXXXXXXXX'], ['city', 'City', 'text', 'Your city']].map(([id, label, type, ph]) => (
          <div key={id}>
            <label htmlFor={id} className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">{label}</label>
            <input id={id} type={type} placeholder={ph} value={(form as any)[id]} onChange={e => setForm(p => ({ ...p, [id]: e.target.value }))}
              className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98]" required={id !== 'phone'} />
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="role" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Area of Interest</label>
        <select id="role" value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
          className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] bg-white">
          <option value="">Select a role...</option>
          <option value="trainer">Trainers & Facilitators</option>
          <option value="volunteer">Volunteers</option>
          <option value="intern">Interns</option>
          <option value="coordinator">Program Coordinators</option>
          <option value="csr-partner">CSR Partners</option>
          <option value="mobilizer">Community Mobilizers</option>
          <option value="knowledge-partner">Knowledge Partners</option>
        </select>
      </div>
      <div>
        <label htmlFor="vmessage" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Tell Us About Yourself</label>
        <textarea id="vmessage" rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          placeholder="Share your motivation, relevant experience, and how you'd like to contribute..."
          className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] resize-none" />
      </div>
      <button type="submit" className="bg-[#3c5e98] text-white px-8 py-3.5 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#00132c] transition-colors">
        {status === 'sending' ? 'Submitting…' : 'Submit Application'}
      </button>
    </form>
  );
}

export default function Volunteer() {
  const opportunities = [
    { icon: 'school', title: 'Trainers & Facilitators', desc: 'Share your expertise by conducting training sessions and workshops.' },
    { icon: 'volunteer_activism', title: 'Volunteers', desc: 'Contribute your time and skills to support our programs and community initiatives.' },
    { icon: 'assignment_ind', title: 'Interns', desc: 'Gain hands-on experience while contributing to meaningful social impact projects.' },
    { icon: 'manage_accounts', title: 'Program Coordinators', desc: 'Help plan, manage, and execute programs across various locations.' },
    { icon: 'handshake', title: 'CSR Partners', desc: 'Collaborate with us to implement impactful corporate social responsibility projects.' },
    { icon: 'groups', title: 'Community Mobilizers', desc: 'Help identify and engage communities for program outreach and enrollment.' },
    { icon: 'lightbulb', title: 'Knowledge Partners', desc: 'Contribute domain expertise, research, and insights to strengthen our programs.' },
  ];

  return (
    <PageWrapper
      title="Join Us | Prayas Foundation"
      description="Join Prayas Foundation. We welcome passionate individuals, professionals, volunteers, and organizations who share our vision of social transformation."
    >
      {/* Hero */}
      <section className="py-20 bg-[#00132c] text-white" aria-label="Join us hero">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#f8bd2d] text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Careers / Join Us</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-tight">Be a Part of the Change</h1>
            <p className="text-lg text-[#aac8f9] max-w-2xl mx-auto leading-relaxed">
              We welcome passionate individuals, professionals, volunteers, and organizations who share our vision of social transformation. Join us in creating meaningful impact and empowering communities across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 bg-[#f4f3f3]" aria-label="Opportunities to get involved">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight mb-3">Opportunities to Get Involved</h2>
            <p className="text-[#43474e] max-w-xl mx-auto">We have diverse opportunities for individuals and organizations to contribute.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, i) => (
              <motion.div
                key={opp.title}
                className="bg-white border border-[#c3c6d0] p-8 hover:border-[#3c5e98] hover:shadow-sm transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-[#f4f3f3] flex items-center justify-center flex-shrink-0 group-hover:bg-[#00132c] transition-colors">
                    <span className="material-symbols-outlined text-[#3c5e98] group-hover:text-[#f8bd2d] transition-colors">{opp.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#00132c] mb-1">{opp.title}</h3>
                    <p className="text-sm text-[#43474e] leading-relaxed">{opp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 bg-white" aria-label="Join us form">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <JoinUsForm />
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
