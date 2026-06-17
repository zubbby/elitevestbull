import { motion } from 'framer-motion';

const PageHero = ({ title, subtitle, image }) => {
  return (
    <div 
      className="relative w-full flex items-center justify-center overflow-hidden bg-black mb-16"
      style={{ height: '70vh', minHeight: '600px' }}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
      
      {/* Transparent Dark Film Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)' }}></div>
      
      {/* Bottom Gradient for seamless blending into page */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--bg-color) 0%, transparent 40%)' }}></div>
      
      {/* Content */}
      <div className="container relative z-10 pt-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default PageHero;
