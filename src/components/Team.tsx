import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Linkedin, Twitter, Mail, Award } from 'lucide-react';

const team = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Founder & Chief Dermatologist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600',
    bio: 'Board-certified dermatologist with 25+ years of experience specializing in medical and cosmetic dermatology.',
    credentials: ['MD, Harvard Medical School', 'FAAD Board Certified', 'Fellowship at Mayo Clinic'],
    social: { linkedin: '#', twitter: '#', email: 'sarah@dermacare.com' },
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Cosmetic Dermatology Director',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600',
    bio: 'Pioneer in non-invasive cosmetic procedures with expertise in laser treatments and injectables.',
    credentials: ['MD, Johns Hopkins', 'Cosmetic Surgery Fellow', 'ASLMS Member'],
    social: { linkedin: '#', twitter: '#', email: 'michael@dermacare.com' },
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Mohs Surgery Specialist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600',
    bio: 'Fellowship-trained Mohs surgeon specializing in skin cancer treatment with exceptional cure rates.',
    credentials: ['MD, Stanford University', 'Mohs Fellowship', 'ACMS Member'],
    social: { linkedin: '#', twitter: '#', email: 'emily@dermacare.com' },
  },
  {
    name: 'Dr. David Park',
    role: 'Pediatric Dermatologist',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600',
    bio: 'Specialist in childhood skin conditions with a gentle, patient-centered approach to care.',
    credentials: ['MD, UCLA', 'Pediatric Derm Fellow', 'SPD Member'],
    social: { linkedin: '#', twitter: '#', email: 'david@dermacare.com' },
  },
];

export default function Team() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="team" className="py-24 bg-[#faf8f5] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-white" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">Our Team</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
            Meet Our Expert Specialists
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our team of board-certified dermatologists brings together decades of experience 
            and a passion for helping you achieve your best skin.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a5f7a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Social Links - Show on Hover */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <a
                      href={member.social.linkedin}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1a5f7a] hover:text-white transition-colors"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1a5f7a] hover:text-white transition-colors"
                    >
                      <Twitter size={18} />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1a5f7a] hover:text-white transition-colors"
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-[#1a1a2e] mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[#1a5f7a] text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  {/* Credentials */}
                  <div className="space-y-2">
                    {member.credentials.map((credential) => (
                      <div key={credential} className="flex items-center gap-2 text-xs text-gray-500">
                        <Award size={12} className="text-[#c9a87c]" />
                        <span>{credential}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">Ready to meet our team and start your skincare journey?</p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule Your Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
