import React from 'react';
import { motion } from 'framer-motion';

const GradientText = ({ children, className = '' }) => {
  return (
    <motion.span
      className={`gradient-text font-bold ${className}`}
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      {children}
    </motion.span>
  );
};

export default GradientText;