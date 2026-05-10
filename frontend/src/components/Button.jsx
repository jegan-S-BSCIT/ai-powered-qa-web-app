import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '', ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-semibold transition-all duration-200';
  const variants = {
    primary: 'bg-accent-blue hover:bg-accent-cyan text-white',
    secondary: 'bg-dark-card hover:bg-dark-border text-dark-text border border-dark-border',
    ghost: 'text-dark-text hover:bg-dark-card',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;