import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import FounderMessage from '../components/about/FounderMessage';
import ValuesGrid from '../components/about/ValuesGrid';

function AboutHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-white to-[#f4f3f3]" aria-label="About page hero">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-4 block">Who We Are</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#00132c] leading-tight mb-6 tracking-tight">
            Empowering Through<br />Education & Skills
          </h1>
          <p className="text-lg text-[#43474e] leading-relaxed mb-4">
            Prayas Foundation is a non-profit organization committed to empowering individuals and communities through education, skill development, entrepreneurship, and livelihood enhancement initiatives.
          </p>
          <p className="text-sm text-[#43474e] leading-relaxed mb-4">
            Established with a vision to bridge the gap between opportunity and aspiration, the foundation works toward creating sustainable solutions that improve employability, promote self-reliance, and strengthen communities.
          </p>
          <p className="text-sm text-[#43474e] leading-relaxed">
            Our programs are designed to address the evolving needs of youth, women, job seekers, artisans, and aspiring entrepreneurs by providing access to quality training, career guidance, industry exposure, and development opportunities.
          </p>
        </motion.div>
        <motion.div
          className="relative h-[380px] overflow-hidden border border-[#c3c6d0]"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <img
            src="/AbouUs.jpeg"
            alt="Prayas Foundation team collaborating"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section className="py-20 bg-white" aria-label="Our story">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-3 block">Our Journey</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight mb-4">Our Story</h2>
        </div>
        <div className="space-y-6">
          <motion.p
            className="text-[#43474e] leading-relaxed text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Prayas Foundation was established with the belief that meaningful change begins when people are empowered with knowledge, skills, and confidence.
          </motion.p>
          <motion.p
            className="text-[#43474e] leading-relaxed text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Recognizing the growing need for workforce development, entrepreneurship support, and community empowerment, the foundation was created to serve as a catalyst for social and economic transformation.
          </motion.p>
          <motion.p
            className="text-[#43474e] leading-relaxed text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Today, Prayas Foundation continues to work towards building a stronger and more inclusive society by helping individuals unlock their full potential and contribute positively to their communities.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <PageWrapper
      title="About Us | Prayas Foundation"
      description="Prayas Foundation is a non-profit organization committed to empowering individuals and communities through education, skill development, entrepreneurship, and livelihood enhancement initiatives."
    >
      <AboutHero />
      <OurStory />
      <ValuesGrid />
      <FounderMessage />
    </PageWrapper>
  );
}
