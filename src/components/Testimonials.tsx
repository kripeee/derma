import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Executive',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    rating: 5,
    text: "DermaCare completely transformed my skin. After years of struggling with acne, their personalized treatment plan gave me the clear, glowing skin I always dreamed of. The entire team is incredibly professional and caring.",
    treatment: 'Acne Treatment',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    rating: 5,
    text: "I was hesitant about cosmetic procedures, but Dr. Johnson made me feel completely at ease. The results from my laser treatment exceeded all expectations. I look 10 years younger!",
    treatment: 'Laser Rejuvenation',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    rating: 5,
    text: "The anti-aging program at DermaCare is absolutely phenomenal. My fine lines have diminished significantly, and my skin has never looked better. Worth every penny!",
    treatment: 'Anti-Aging Program',
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    rating: 5,
    text: "After my Mohs surgery for skin cancer, I can't thank the team enough. Their expertise and compassionate care made a difficult time much easier. The scar is barely visible.",
    treatment: 'Mohs Surgery',
  },
  {
    id: 5,
    name: 'Jennifer Park',
    role: 'Yoga Instructor',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    rating: 5,
    text: "I love that DermaCare offers natural skincare options. The organic facials and herbal treatments have given my skin a healthy, natural glow without harsh chemicals.",
    treatment: 'Natural Skincare',
  },
  {
    id: 6,
    name: 'Robert Williams',
    role: 'Retired Teacher',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    rating: 5,
    text: "At 65, I didn't think I could improve my skin much. DermaCare proved me wrong. The combination of treatments they recommended has rejuvenated my appearance remarkably.",
    treatment: 'Full Rejuvenation',
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-[#1a5f7a] via-[#1a5f7a] to-[#0f4156] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#c9a87c]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-white mt-4 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-white/70 leading-relaxed">
            Real stories from real patients who have experienced the transformative care at DermaCare Clinic.
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <Swiper
            modules={[Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            className="pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="py-4">
                <div className="bg-white rounded-3xl p-8 shadow-xl mx-2">
                  {/* Quote Icon */}
                  <div className="w-12 h-12 bg-[#1a5f7a]/10 rounded-full flex items-center justify-center mb-6">
                    <Quote className="text-[#1a5f7a]" size={24} />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" size={18} fill="currentColor" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 leading-relaxed mb-6 line-clamp-4">
                    "{testimonial.text}"
                  </p>

                  {/* Treatment Badge */}
                  <div className="inline-block bg-[#faf8f5] text-[#1a5f7a] text-sm px-4 py-1.5 rounded-full mb-6">
                    {testimonial.treatment}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-[#1a1a2e]">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="text-white" size={24} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronRight className="text-white" size={24} />
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
        >
          {[
            { value: '98%', label: 'Patient Satisfaction' },
            { value: '50K+', label: 'Successful Treatments' },
            { value: '4.9', label: 'Average Rating' },
            { value: '15+', label: 'Expert Dermatologists' },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <motion.p
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
                className="font-serif text-4xl lg:text-5xl font-bold text-white mb-2"
              >
                {stat.value}
              </motion.p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
