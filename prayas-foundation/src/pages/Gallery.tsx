import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';

const galleryImages = [
  ...Array.from({ length: 39 }, (_, i) => ({
    src: `/gallery/gallery-${String(i + 1).padStart(2, '0')}.jpeg`,
    alt: `Prayas Foundation activity ${i + 1}`,
  })),
  { src: '/gallery/gallery-40.png', alt: 'Prayas Foundation activity 40' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const goPrev = () => setLightbox(prev => (prev !== null && prev > 0 ? prev - 1 : prev));
  const goNext = () => setLightbox(prev => (prev !== null && prev < galleryImages.length - 1 ? prev + 1 : prev));

  return (
    <PageWrapper
      title="Gallery | Prayas Foundation"
      description="Explore photographs and highlights from Prayas Foundation's programs, workshops, training sessions, community initiatives, CSR activities, and special events."
    >
      {/* Hero */}
      <section className="py-20 bg-[#f4f3f3]" aria-label="Gallery hero">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-4 block">Visual Archive</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1a1c1c] leading-tight mb-5 tracking-tight">Moments of Learning, Growth, and Impact</h1>
            <p className="text-lg text-[#43474e] max-w-xl mx-auto leading-relaxed">
              Explore photographs and highlights from our programs, workshops, training sessions, community initiatives, CSR activities, and special events.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Categories Info */}
      <section className="py-10 bg-white border-b border-[#c3c6d0]" aria-label="Gallery categories">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Training Programs', 'Workshops & Seminars', 'Government Projects', 'CSR Activities',
              'Community Outreach Programs', 'Placement Drives', 'Awareness Campaigns', 'Awards & Recognition',
            ].map((cat) => (
              <span key={cat} className="text-xs bg-[#f4f3f3] text-[#43474e] px-3 py-1.5 font-semibold border border-[#c3c6d0]">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white" aria-label="Gallery grid">
        <div className="container">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                className="relative group overflow-hidden border border-[#c3c6d0] cursor-pointer break-inside-avoid"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`View photo ${i + 1}`}
                onKeyDown={(e) => e.key === 'Enter' && openLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#00132c]/0 group-hover:bg-[#00132c]/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white w-10 h-10 flex items-center justify-center border border-white/30 hover:bg-white/10 z-10"
              aria-label="Close lightbox"
              onClick={closeLightbox}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {lightbox > 0 && (
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white w-10 h-10 flex items-center justify-center border border-white/30 hover:bg-white/10 z-10"
                aria-label="Previous photo"
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
            )}

            {lightbox < galleryImages.length - 1 && (
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white w-10 h-10 flex items-center justify-center border border-white/30 hover:bg-white/10 z-10"
                aria-label="Next photo"
                onClick={(e) => { e.stopPropagation(); goNext(); }}
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            )}

            <motion.img
              key={lightbox}
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            />

            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="text-white/80 text-sm bg-black/50 px-4 py-2">
                {lightbox + 1} / {galleryImages.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
