import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', onClick = null }) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`glass-card p-6 rounded-xl ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;