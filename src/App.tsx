import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Preloader from './components/Preloader';

export default function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      {/* Preloader */}
      <Preloader />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Trusted By Section */}
        <section className="py-16 bg-white border-b">
          <div className="max-w-7xl mx-auto px-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-gray-400 text-sm uppercase tracking-wider mb-8"
            >
              Trusted by Leading Organizations
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center items-center gap-12 opacity-60"
            >
              {[
                'American Academy of Dermatology',
                'Mayo Clinic',
                'Johns Hopkins',
                'Stanford Health',
                'Cleveland Clinic',
              ].map((org) => (
                <div key={org} className="text-center">
                  <p className="font-serif text-lg text-gray-600">{org}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services />

        {/* Why Choose Us Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">Why Choose Us</span>
              <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
                The DermaCare Difference
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  number: '01',
                  title: 'Expert Team',
                  description: 'Board-certified dermatologists with decades of combined experience.',
                },
                {
                  number: '02',
                  title: 'Advanced Technology',
                  description: 'State-of-the-art equipment and cutting-edge treatment methods.',
                },
                {
                  number: '03',
                  title: 'Personalized Care',
                  description: 'Customized treatment plans tailored to your unique skin needs.',
                },
                {
                  number: '04',
                  title: 'Proven Results',
                  description: '98% patient satisfaction rate with visible, lasting improvements.',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1a5f7a] to-[#c9a87c] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur" />
                  <div className="relative bg-white rounded-2xl p-8 border border-gray-100 h-full">
                    <span className="font-serif text-5xl font-bold text-[#1a5f7a]/10">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#1a1a2e] mt-4 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <Gallery />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Team Section */}
        <Team />

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#c9a87c]/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-6"
            >
              Ready to Transform Your Skin?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Book your complimentary consultation today and discover how our expert team 
              can help you achieve the healthy, radiant skin you deserve.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-3 bg-white text-[#1a5f7a] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Free Consultation
              </motion.a>
              <motion.a
                href="tel:+15551234567"
                className="inline-flex items-center gap-3 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#1a5f7a] transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Call Us: +1 (555) 123-4567
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </motion.div>
  );
}
