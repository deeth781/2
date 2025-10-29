import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  delay?: number;
}

const FeatureCard = ({ title, description, icon, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
    >
      <Card className="h-full card-glow group relative overflow-hidden">
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        
        {/* Border glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-secondary/50 opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500" />
        
        <CardHeader className="relative">
          {icon && (
            <motion.div 
              className="text-primary mb-2"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              {icon}
            </motion.div>
          )}
          <CardTitle className="text-xl md:text-2xl text-gradient-gold group-hover:glow-text transition-all duration-300">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
        
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-2 h-16 bg-gradient-to-b from-primary/50 to-transparent" />
        <div className="absolute bottom-0 right-0 w-16 h-2 bg-gradient-to-l from-primary/50 to-transparent" />
      </Card>
    </motion.div>
  );
};

export default FeatureCard;
