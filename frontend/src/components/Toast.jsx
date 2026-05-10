import React from 'react';
import { motion } from 'framer-motion';

const Toast = ({ message, type = 'info', onClose }) => {
  const variants = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    warning: 'bg-yellow-600',
    info: 'bg-accent-blue',
  };

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className={`${variants[type]} text-white px-6 py-3 rounded-lg shadow-lg fixed bottom-4 right-4`}
    >
      {message}
    </motion.div>
  );
};

export default Toast;