import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-carbon border-b border-slate">
      <div className="container mx-auto px-4 py-24 md:py-32 lg:py-48">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Enterprise Systems,<br />
            <span className="text-teal">Reimagined</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-secondary-text max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Building the next generation of enterprise platforms through semantic modeling, 
            domain-specific languages, and AI-assisted compilation.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a 
              href="#platform" 
              className="btn btn-primary"
            >
              Explore Our Platform
            </a>
            <a 
              href="#contact" 
              className="btn btn-outline"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Abstract background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-grid-teal-500/[0.05] [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
      </div>
    </section>
  );
};

export default Hero;
