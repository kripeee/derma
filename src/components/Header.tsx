import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Clock, ChevronDown } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { 
    name: 'Services', 
    href: '#services',
    submenu: [
      { name: 'Medical Dermatology', href: '#medical' },
      { name: 'Cosmetic Treatments', href: '#cosmetic' },
      { name: 'Laser Therapy', href: '#laser' },
      { name: 'Skin Surgery', href: '#surgery' },
    ]
  },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-[#1a5f7a] text-white py-2">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} />
              <span>info@dermacare.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} />
            <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'glass shadow-lg py-3' 
            : 'bg-transparent py-5'
        }`}
        style={{ top: isScrolled ? 0 : '40px' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#1a5f7a] to-[#2b7a9e] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-serif text-xl font-bold">D</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-serif text-2xl font-semibold text-[#1a1a2e]">DermaCare</h1>
                <p className="text-xs text-gray-500 tracking-widest uppercase">Clinic</p>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative group"
                  onMouseEnter={() => setActiveSubmenu(link.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <a
                    href={link.href}
                    className={`flex items-center gap-1 font-medium transition-colors animated-underline ${
                      isScrolled ? 'text-gray-700 hover:text-[#1a5f7a]' : 'text-gray-800 hover:text-[#1a5f7a]'
                    }`}
                  >
                    {link.name}
                    {link.submenu && <ChevronDown size={16} />}
                  </a>

                  {/* Submenu */}
                  {link.submenu && (
                    <AnimatePresence>
                      {activeSubmenu === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                        >
                          {link.submenu.map((subItem) => (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-5 py-3 text-gray-600 hover:text-[#1a5f7a] hover:bg-[#faf8f5] transition-colors"
                            >
                              {subItem.name}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all magnetic-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Book Consultation</span>
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#1a5f7a] transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl">
              <div className="p-6 pt-20">
                <nav className="space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-lg font-medium text-gray-700 hover:text-[#1a5f7a] py-2 border-b border-gray-100"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone size={18} className="text-[#1a5f7a]" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail size={18} className="text-[#1a5f7a]" />
                    <span>info@dermacare.com</span>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="mt-8 block w-full text-center bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white py-4 rounded-xl font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
