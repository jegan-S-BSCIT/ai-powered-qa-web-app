import React from 'react';
import { motion } from 'framer-motion';

const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-accent-blue text-white',
    secondary: 'bg-dark-border text-dark-text',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-600 text-white',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;