import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2, Award, GraduationCap, Heart } from 'lucide-react';

const features = [
  { icon: Award, title: 'Board Certified', description: 'All our dermatologists are board-certified specialists' },
  { icon: GraduationCap, title: 'Continuous Learning', description: 'We stay updated with the latest advancements' },
  { icon: Heart, title: 'Patient-Centered', description: 'Your comfort and care is our top priority' },
];

const credentials = [
  'American Academy of Dermatology',
  'American Society for Dermatologic Surgery',
  'International Society of Dermatology',
  'American College of Mohs Surgery',
];

export default function About() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#faf8f5] -skew-x-12 translate-x-1/4" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  className="rounded-2xl overflow-hidden shadow-lg image-zoom"
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400"
                    alt="Modern clinic interior"
                    className="w-full h-64 object-cover"
                  />
                </motion.div>
                <motion.div
                  className="rounded-2xl overflow-hidden shadow-lg image-zoom"
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400"
                    alt="Treatment room"
                    className="w-full h-48 object-cover"
                  />
                </motion.div>
              </div>
              <div className="pt-8">
                <motion.div
                  className="rounded-2xl overflow-hidden shadow-lg image-zoom"
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
                    alt="Dr. consultation"
                    className="w-full h-80 object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#1a5f7a] to-[#2b7a9e] text-white rounded-2xl p-6 shadow-xl"
            >
              <p className="font-serif text-4xl font-bold">25+</p>
              <p className="text-sm opacity-90">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">About DermaCare</span>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
              Pioneering Dermatological Excellence Since 1998
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              At DermaCare Clinic, we believe everyone deserves to feel confident in their skin. 
              Our team of world-renowned dermatologists combines decades of expertise with cutting-edge 
              technology to deliver transformative results. From medical dermatology to advanced cosmetic 
              procedures, we offer comprehensive care tailored to your unique needs.
            </p>

            {/* Features */}
            <div className="grid gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-[#1a5f7a]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-[#1a5f7a]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a1a2e] mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Credentials */}
            <div className="bg-[#faf8f5] rounded-2xl p-6 mb-8">
              <h4 className="font-semibold text-[#1a1a2e] mb-4">Our Affiliations</h4>
              <div className="grid grid-cols-2 gap-3">
                {credentials.map((credential, index) => (
                  <motion.div
                    key={credential}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="text-[#1a5f7a]" size={18} />
                    <span className="text-sm text-gray-600">{credential}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.a
              href="#team"
              className="inline-flex items-center gap-2 text-[#1a5f7a] font-medium hover:gap-4 transition-all"
              whileHover={{ x: 5 }}
            >
              Meet Our Specialists
              <span className="text-xl">→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
