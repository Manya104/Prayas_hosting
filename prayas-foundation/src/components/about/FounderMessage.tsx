import { motion } from 'framer-motion';

export default function FounderMessage() {
  return (
    <section className="py-20 bg-white" aria-label="Founder's message">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-3 block">Leadership</span>
          <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight">Message from the Founder</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Founder Photo */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[3/4] bg-[#e3e2e2] overflow-hidden border border-[#c3c6d0]">
              <img
                src="/founder.jpeg"
                alt="Navneet Johri — Founder & Chairman, Prayas Foundation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-5 text-center">
              <h3 className="text-xl font-bold text-[#00132c]">Navneet Johri</h3>
              <p className="text-sm text-[#3c5e98] font-semibold">Founder & Chairman</p>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative">
              <span className="text-8xl text-[#f8bd2d]/20 font-serif absolute -top-6 -left-4 leading-none select-none">"</span>
              <div className="space-y-5 pl-6">
                <p className="text-[#43474e] leading-relaxed text-lg">
                  At Prayas Foundation, we believe that every individual possesses the potential to achieve success when provided with the right opportunities, guidance, and support.
                </p>
                <p className="text-[#43474e] leading-relaxed">
                  Our mission is to empower people through skill development, education, entrepreneurship, and community-focused initiatives that help build confidence, capability, and self-reliance.
                </p>
                <p className="text-[#43474e] leading-relaxed">
                  Throughout my professional journey, I have witnessed how access to knowledge and opportunities can transform lives. This belief continues to inspire our efforts to create programs that promote employability, encourage innovation, and contribute to social progress.
                </p>
                <p className="text-[#43474e] leading-relaxed font-medium">
                  Together, through collaboration and commitment, we can create lasting impact and build a future where every individual has the opportunity to thrive.
                </p>
              </div>
            </div>

            {/* Professional Background */}
            <div className="mt-10 pt-8 border-t border-[#c3c6d0]">
              <h4 className="text-lg font-semibold text-[#00132c] mb-4">Professional Background</h4>
              <p className="text-sm text-[#43474e] leading-relaxed">
                With over 35 years of professional experience across education, training, marketing, media, strategic management, and corporate leadership, Navneet Johri has worked with leading organizations and contributed to initiatives focused on workforce development, organizational growth, and community empowerment.
              </p>
              <p className="text-sm text-[#43474e] leading-relaxed mt-3">
                His vision and leadership continue to guide Prayas Foundation in its mission to create sustainable opportunities for individuals and communities across India.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
