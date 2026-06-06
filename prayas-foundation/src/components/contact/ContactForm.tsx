import { useState } from 'react';

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '', email: '', phone: '', subject: 'General Inquiry', message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formState.name.trim()) e.name = 'Name is required';
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) e.email = 'Valid email required';
    if (!formState.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setFormState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const field = (id: keyof typeof formState, label: string, type = 'text', placeholder = '') => (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">{label}</label>
      <input
        id={id}
        type={type}
        value={formState[id]}
        onChange={e => setFormState(p => ({ ...p, [id]: e.target.value }))}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] focus:border-[#3c5e98] transition-all ${errors[id] ? 'border-red-400' : 'border-[#c3c6d0]'}`}
      />
      {errors[id] && <p className="text-red-500 text-xs mt-1">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 md:p-10 border border-[#c3c6d0]">
        {status === 'sent' ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-6xl text-green-500 mb-4 block">check_circle</span>
            <h3 className="text-xl font-semibold text-[#00132c] mb-2">Message Sent!</h3>
            <p className="text-[#43474e]">Our team will get back to you as soon as possible.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {field('name', 'Full Name *', 'text', 'Your full name')}
              {field('email', 'Email Address *', 'email', 'you@example.com')}
            </div>
            {field('phone', 'Phone Number (Optional)', 'tel', '+91 XXXXXXXXXX')}
            <div>
              <label htmlFor="subject" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Subject</label>
              <select
                id="subject"
                value={formState.subject}
                onChange={e => setFormState(p => ({ ...p, subject: e.target.value }))}
                className="w-full px-4 py-3 border border-[#c3c6d0] text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] bg-white appearance-none"
              >
                {['General Inquiry', 'Partnership', 'Volunteering', 'Support / Donation', 'Media & Press', 'CSR Collaboration', 'Programs Information'].map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-bold text-[#43474e] uppercase tracking-wider mb-2">Message *</label>
              <textarea
                id="message"
                rows={5}
                value={formState.message}
                onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                placeholder="How can we help you?"
                className={`w-full px-4 py-3 border text-sm focus:outline-none focus:ring-1 focus:ring-[#3c5e98] focus:border-[#3c5e98] resize-none transition-all ${errors.message ? 'border-red-400' : 'border-[#c3c6d0]'}`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full md:w-auto bg-[#00132c] text-white px-10 py-4 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#002850] transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
