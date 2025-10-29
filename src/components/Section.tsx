import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const Section = ({ id, title, subtitle, children, className = "", dark = false }: SectionProps) => {
  return (
    <section 
      id={id}
      className={`relative py-16 md:py-24 ${dark ? 'bg-card' : 'bg-background'} ${className} overflow-hidden`}
    >
      {/* Decorative Elements */}
      {dark && (
        <>
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        {(title || subtitle) && (
          <motion.div 
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {title && (
              <motion.h2 
                className="text-4xl md:text-6xl font-bold mb-4 text-gradient-gold glow-text relative inline-block"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {title}
                {/* Underline decoration */}
                <motion.div
                  className="absolute -bottom-2 left-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
                  initial={{ width: 0, x: "-50%" }}
                  whileInView={{ width: "100%", x: "-50%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </motion.h2>
            )}
            {subtitle && (
              <motion.p 
                className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {subtitle}
              </motion.p>
            )}
          </motion.div>
        )}
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default Section;
