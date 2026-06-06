import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#faf9f9] py-20 md:py-28"
      id="hero"
      aria-label="Hero section"
    >
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#3c5e98]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-72 h-72 bg-[#f8bd2d]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          className="order-2 lg:order-1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-block py-1 px-3 bg-[#ffdea0] text-[#261a00] text-xs font-bold rounded-sm tracking-[0.15em] uppercase mb-6">
            Empowering Futures
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-[#1a1c1c] leading-[1.12] tracking-tight mb-6 max-w-xl">
            Empowering Communities.{' '}
            <span className="text-[#3c5e98]">Building Skills.</span>{' '}
            Transforming Lives.
          </h1>
          <p className="text-lg text-[#43474e] leading-relaxed mb-5 max-w-lg">
            Prayas Foundation is a social development organization dedicated to empowering individuals and communities through skill development, vocational education, entrepreneurship promotion, and livelihood generation initiatives across India.
          </p>
          <p className="text-sm text-[#43474e] leading-relaxed mb-10 max-w-lg">
            We believe that sustainable progress begins when people are equipped with the right skills, opportunities, and support systems. Through partnerships with government agencies, industries, educational institutions, and CSR organizations, we work to create pathways that lead to employment, self-reliance, and inclusive growth.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/impact"
              className="bg-[#00132c] text-white px-8 py-3.5 rounded text-sm font-bold tracking-wide uppercase hover:bg-[#002850] transition-colors duration-200"
            >
              Discover Our Impact
            </Link>
            <Link
              to="/programs"
              className="border border-[#74777f] text-[#3c5e98] px-8 py-3.5 rounded text-sm font-bold tracking-wide hover:bg-[#f4f3f3] transition-colors duration-200"
            >
              View Programs
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#c3c6d0] bg-[#e3e2e2] relative">
            <img
              src="/homepage.jpeg"
              alt="Prayas Foundation skill development training session"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-[#c3c6d0] p-4 max-w-[220px]">
              <div className="text-xs text-[#3c5e98] font-bold uppercase tracking-wider">Our Commitment</div>
              <div className="text-sm text-[#43474e] mt-1">Creating meaningful and lasting impact across India</div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#f8bd2d]/20 border-2 border-[#f8bd2d]/40 -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
