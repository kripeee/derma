import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Stethoscope, Zap, Scissors, Shield, Leaf, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'Medical Dermatology',
    description: 'Comprehensive diagnosis and treatment of skin conditions including acne, eczema, psoriasis, and skin cancer screening.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600',
    features: ['Skin Cancer Screening', 'Acne Treatment', 'Eczema Care', 'Psoriasis Management'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Treatments',
    description: 'Advanced aesthetic procedures to enhance your natural beauty, from injectables to chemical peels.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
    features: ['Botox & Fillers', 'Chemical Peels', 'Microneedling', 'PRP Therapy'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'Laser Therapy',
    description: 'State-of-the-art laser treatments for skin rejuvenation, hair removal, and pigmentation correction.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600',
    features: ['Laser Resurfacing', 'Hair Removal', 'Tattoo Removal', 'Vein Treatment'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Scissors,
    title: 'Skin Surgery',
    description: 'Expert surgical procedures for mole removal, cyst excision, and Mohs micrographic surgery.',
    image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600',
    features: ['Mohs Surgery', 'Mole Removal', 'Cyst Excision', 'Scar Revision'],
    color: 'from-teal-500 to-green-500',
  },
  {
    icon: Shield,
    title: 'Anti-Aging Solutions',
    description: 'Comprehensive anti-aging protocols combining advanced treatments for youthful, radiant skin.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600',
    features: ['Skin Tightening', 'Wrinkle Reduction', 'Volume Restoration', 'Neck Rejuvenation'],
    color: 'from-amber-500 to-yellow-500',
  },
  {
    icon: Leaf,
    title: 'Natural Skincare',
    description: 'Holistic approach to skincare using organic ingredients and gentle, effective treatments.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600',
    features: ['Organic Facials', 'Natural Peels', 'Herbal Treatments', 'Wellness Therapy'],
    color: 'from-green-500 to-emerald-500',
  },
];

export default function Services() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="services" className="py-24 bg-[#faf8f5] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#1a5f7a]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#c9a87c]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">Our Services</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
            Comprehensive Dermatology Solutions
          </h2>
          <p className="text-gray-600 leading-relaxed">
            From medical treatments to aesthetic enhancements, our expert team provides 
            personalized care using the latest technologies and techniques.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 service-card"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <service.icon className="text-[#1a5f7a]" size={28} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#1a1a2e] mb-3 group-hover:text-[#1a5f7a] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#c9a87c] rounded-full" />
                      <span className="text-xs text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#1a5f7a] font-medium text-sm group/link"
                  whileHover={{ x: 5 }}
                >
                  Learn More
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">Not sure which treatment is right for you?</p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule a Free Consultation
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
