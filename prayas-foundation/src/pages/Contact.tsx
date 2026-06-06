import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import ContactForm from '../components/contact/ContactForm';

function ContactHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#faf9f9] to-[#f4f3f3]" aria-label="Contact page hero">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-4 block">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a1c1c] leading-tight mb-6 tracking-tight">
            Get in Touch
          </h1>
          <p className="text-lg text-[#43474e] mb-6 max-w-xl leading-relaxed">
            We would love to hear from you. Whether you are interested in partnering with us, volunteering, supporting our initiatives, or learning more about our programs, our team is here to help.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact-form" className="bg-[#00132c] text-white px-6 py-3 rounded text-sm font-bold uppercase tracking-wider hover:bg-[#002850] transition-colors">
              Send a Message
            </a>
            <a href="#contact-info" className="border border-[#3c5e98] text-[#3c5e98] px-6 py-3 rounded text-sm font-bold hover:bg-[#f4f3f3] transition-colors">
              View Contact Info
            </a>
          </div>
        </motion.div>
        <motion.div
          className="relative overflow-hidden aspect-video border border-[#c3c6d0] shadow-lg"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80"
            alt="Prayas Foundation office and team"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo() {
  return (
    <section className="py-16 bg-[#f4f3f3]" id="contact-info" aria-label="Contact information">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            className="bg-white border border-[#c3c6d0] p-7 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
            <h3 className="font-semibold text-[#00132c] mb-2 text-sm">Office Address</h3>
            <p className="text-sm text-[#43474e]">Prayas Foundation</p>
          </motion.div>

          <motion.div
            className="bg-white border border-[#c3c6d0] p-7 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>call</span>
            <h3 className="font-semibold text-[#00132c] mb-2 text-sm">Phone Number</h3>
            <p className="text-sm text-[#43474e]">+91 XXXXXXXXXX</p>
          </motion.div>

          <motion.div
            className="bg-white border border-[#c3c6d0] p-7 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
            <h3 className="font-semibold text-[#00132c] mb-2 text-sm">Email Address</h3>
            <p className="text-sm text-[#43474e]">info@prayasfoundation.org</p>
          </motion.div>

          <motion.div
            className="bg-white border border-[#c3c6d0] p-7 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="material-symbols-outlined text-3xl text-[#3c5e98] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
            <h3 className="font-semibold text-[#00132c] mb-2 text-sm">Working Hours</h3>
            <p className="text-sm text-[#43474e]">Monday to Saturday</p>
            <p className="text-sm text-[#43474e]">9:00 AM – 6:00 PM</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialFollow() {
  return (
    <section className="py-12 bg-white" aria-label="Follow us">
      <div className="container text-center">
        <h3 className="text-lg font-semibold text-[#00132c] mb-3">Follow Us</h3>
        <p className="text-sm text-[#43474e] mb-6 max-w-lg mx-auto">
          Connect with us through our social media channels to stay updated on our latest programs, events, and success stories.
        </p>
        <div className="flex justify-center gap-4">
          {[
            { icon: 'language', label: 'Website' },
            { icon: 'share', label: 'Social Media' },
            { icon: 'diversity_1', label: 'Community' },
          ].map(({ icon, label }) => (
            <button
              key={label}
              aria-label={label}
              className="w-11 h-11 rounded-full border border-[#c3c6d0] flex items-center justify-center text-[#43474e] hover:text-[#3c5e98] hover:border-[#3c5e98] transition-all duration-200"
            >
              <span className="material-symbols-outlined text-lg">{icon}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <PageWrapper
      title="Contact Us | Prayas Foundation"
      description="Get in touch with Prayas Foundation. Whether you are interested in partnering, volunteering, supporting our initiatives, or learning more about our programs."
    >
      <ContactHero />
      <ContactInfo />
      <section className="py-16 bg-white" id="contact-form" aria-label="Contact form">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-[#1a1c1c] tracking-tight mb-3">Send Us a Message</h2>
            <p className="text-[#43474e] max-w-lg mx-auto">Fill out our contact form and our team will get back to you as soon as possible.</p>
          </div>
          <ContactForm />
        </div>
      </section>
      <SocialFollow />
    </PageWrapper>
  );
}
