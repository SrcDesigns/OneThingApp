import { ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', icon: Icon, className = '', ...props }) => {
  const baseClass = 'btn';
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={`${baseClass} ${variantClass} ${className}`}
      {...props}
    >
      {variant === 'primary' && <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {children} {Icon && <Icon size={18} />}
      </span>}
      {variant !== 'primary' && children}
    </motion.button>
  );
};

export default Button;
