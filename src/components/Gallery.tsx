import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const categories = ['All', 'Before & After', 'Clinic', 'Treatments', 'Team'];

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800',
    category: 'Clinic',
    title: 'Modern Reception Area',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800',
    category: 'Clinic',
    title: 'Treatment Room',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800',
    category: 'Treatments',
    title: 'Facial Treatment',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800',
    category: 'Team',
    title: 'Dr. Sarah Johnson',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800',
    category: 'Team',
    title: 'Dr. Michael Chen',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    category: 'Treatments',
    title: 'Advanced Skincare',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
    category: 'Clinic',
    title: 'Consultation Room',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800',
    category: 'Treatments',
    title: 'Natural Skincare',
  },
];

export default function Gallery() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const handlePrevious = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    setSelectedImage(filteredImages[prevIndex].id);
  };

  const handleNext = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    const nextIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(filteredImages[nextIndex].id);
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-[#c9a87c] font-medium tracking-wider uppercase text-sm">Gallery</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
            Our World-Class Facility
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Take a virtual tour of our state-of-the-art clinic and see the transformative results we achieve for our patients.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#1a5f7a] to-[#2b7a9e] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                  index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => setSelectedImage(image.id)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    index === 0 || index === 5 ? 'h-80 md:h-full' : 'h-48 md:h-64'
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-medium">{image.title}</p>
                    <p className="text-white/70 text-sm">{image.category}</p>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn className="text-white" size={24} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Before & After Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <h3 className="font-serif text-3xl font-semibold text-[#1a1a2e] text-center mb-12">
            Transformative Results
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Acne Treatment', improvement: '95%' },
              { title: 'Skin Rejuvenation', improvement: '90%' },
              { title: 'Laser Therapy', improvement: '98%' },
            ].map((item, index) => (
              <div key={item.title} className="relative">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  {/* Before Image */}
                  <img
                    src={`https://images.unsplash.com/photo-157009${1600 + index}550-2173dba999ef?w=600`}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* After Image Overlay */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: 'inset(0 50% 0 0)' }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600"
                      alt="After"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  {/* Slider Line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white shadow-lg -translate-x-1/2" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <div className="flex gap-0.5">
                      <ChevronLeft size={12} className="text-gray-600" />
                      <ChevronRight size={12} className="text-gray-600" />
                    </div>
                  </div>
                  {/* Labels */}
                  <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">Before</div>
                  <div className="absolute bottom-4 right-4 bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full">After</div>
                </div>
                <div className="mt-4 text-center">
                  <h4 className="font-semibold text-[#1a1a2e]">{item.title}</h4>
                  <p className="text-[#1a5f7a] font-medium">{item.improvement} Improvement</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
            >
              <ChevronLeft size={48} />
            </button>
            
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
              <ChevronRight size={48} />
            </button>

            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={filteredImages.find(img => img.id === selectedImage)?.src}
              alt=""
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
