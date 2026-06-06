import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import TestimonialsCarousel from '../components/story/TestimonialsCarousel';
import NewsSection from '../components/story/NewsSection';

function StoryHero() {
  return (
    <section className="py-20 bg-[#f4f3f3]" aria-label="Success stories hero">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-4 block">Success Stories & Testimonials</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a1c1c] leading-tight mb-6 tracking-tight">
            Inspiring Journeys of <span className="text-[#00132c]">Growth and Success</span>
          </h1>
          <p className="text-lg text-[#43474e] max-w-2xl leading-relaxed mb-4">
            The true measure of our impact lies in the success stories of the individuals and communities we serve.
          </p>
          <p className="text-sm text-[#43474e] max-w-2xl leading-relaxed">
            From students securing employment opportunities to entrepreneurs launching successful ventures, every achievement reflects the power of skills, determination, and support. This section showcases the experiences, testimonials, and success stories of beneficiaries whose lives have been positively transformed through our initiatives.
          </p>
        </motion.div>
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="aspect-square bg-[#e3e2e2] overflow-hidden border border-[#c3c6d0] p-3">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80"
              alt="Success stories from Prayas Foundation programs"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MediaNewsHero() {
  return (
    <section className="py-16 bg-white" aria-label="Media and news intro">
      <div className="container text-center">
        <span className="text-xs font-bold text-[#3c5e98] uppercase tracking-[0.2em] mb-3 block">Media & News</span>
        <h2 className="text-3xl font-semibold text-[#1a1c1c] tracking-tight mb-4">Latest Updates and Announcements</h2>
        <p className="text-[#43474e] max-w-2xl mx-auto leading-relaxed">
          Stay informed about our recent activities, project launches, partnerships, achievements, and community initiatives. This section features news articles, media coverage, event highlights, press releases, and important organizational updates.
        </p>
      </div>
    </section>
  );
}

export default function Story() {
  return (
    <PageWrapper
      title="Success Stories & Media | Prayas Foundation"
      description="Discover inspiring success stories, testimonials, and the latest media coverage and news from Prayas Foundation."
    >
      <StoryHero />
      <TestimonialsCarousel />
      <MediaNewsHero />
      <NewsSection />
    </PageWrapper>
  );
}
