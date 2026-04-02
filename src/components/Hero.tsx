import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Award, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#faf8f5] via-white to-[#e8d5c4]/30">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-[#1a5f7a]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#c9a87c]/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />
        
        {/* Decorative Dots Pattern */}
        <div className="absolute top-20 left-20 grid grid-cols-5 gap-4 opacity-20">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-[#1a5f7a] rounded-full" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-32 lg:py-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6"
            >
              <div className="flex -space-x-2">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100" alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100" alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100" alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              </div>
              <span className="text-sm font-medium text-gray-700">Trusted by 10,000+ patients</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-[#1a1a2e] leading-tight mb-6"
            >
              Your Journey to
              <span className="relative">
                <span className="relative z-10 text-[#1a5f7a]"> Radiant Skin</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <motion.path
                    d="M2 8 Q 50 2 100 8 Q 150 14 198 6"
                    stroke="#c9a87c"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
              <br />
              Starts Here
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed"
            >
              Experience world-class dermatological care with our team of board-certified specialists. 
              We combine cutting-edge technology with personalized treatment plans to reveal your skin's natural beauty.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Free Consultation
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.a>
              
              <motion.button
                className="group inline-flex items-center gap-3 bg-white text-gray-700 px-8 py-4 rounded-full font-medium shadow-md hover:shadow-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-10 h-10 bg-[#1a5f7a]/10 rounded-full flex items-center justify-center group-hover:bg-[#1a5f7a] transition-colors">
                  <Play className="text-[#1a5f7a] group-hover:text-white transition-colors ml-0.5" size={16} fill="currentColor" />
                </div>
                Watch Our Story
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6"
            >
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-2">
                  <Award className="text-[#c9a87c]" size={24} />
                  <span className="font-serif text-3xl font-bold text-[#1a1a2e]">25+</span>
                </div>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-2">
                  <Users className="text-[#c9a87c]" size={24} />
                  <span className="font-serif text-3xl font-bold text-[#1a1a2e]">50K+</span>
                </div>
                <p className="text-sm text-gray-500">Happy Patients</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-2">
                  <Star className="text-[#c9a87c]" size={24} />
                  <span className="font-serif text-3xl font-bold text-[#1a1a2e]">4.9</span>
                </div>
                <p className="text-sm text-gray-500">Patient Rating</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800"
                  alt="Professional dermatologist"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a5f7a]/40 to-transparent" />
              </motion.div>

              {/* Floating Card - Experience */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute -left-8 top-1/4 bg-white rounded-2xl p-4 shadow-xl z-20"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1a5f7a] to-[#2b7a9e] rounded-xl flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-2xl text-[#1a1a2e]">15+</p>
                    <p className="text-sm text-gray-500">Specialists</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card - Rating */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -right-4 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl z-20"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400" size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">"Best dermatology clinic!"</p>
                <p className="text-xs text-gray-400 mt-1">- Sarah M.</p>
              </motion.div>

              {/* Background Decorative Elements */}
              <div className="absolute -z-10 -top-8 -right-8 w-full h-full bg-[#c9a87c]/20 rounded-3xl" />
              <div className="absolute -z-20 -top-16 -right-16 w-full h-full bg-[#1a5f7a]/10 rounded-3xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-sm text-gray-500">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-[#1a5f7a] rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
