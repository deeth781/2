import { motion } from "framer-motion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

const ImageReveal = ({ src, alt, className = "", delay = 0 }: ImageRevealProps) => {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg group ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      {/* Image */}
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Overlay gradient on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.8 }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)"
        }}
      />
      
      {/* Glow border on hover */}
      <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500 rounded-lg" />
    </motion.div>
  );
};

export default ImageReveal;
