import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  delay?: number;
}

const StatCard = ({ value, label, icon, delay = 0 }: StatCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative bg-card border border-border rounded-lg p-6 card-glow shine-effect overflow-hidden">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent" />
        
        {icon && (
          <motion.div 
            className="text-primary mb-3"
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {icon}
          </motion.div>
        )}
        
        <motion.div 
          className="text-5xl md:text-6xl font-bold text-gradient-gold mb-2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: delay + 0.2, type: "spring" }}
        >
          {value}
        </motion.div>
        
        <div className="text-muted-foreground text-sm md:text-base font-medium">
          {label}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
