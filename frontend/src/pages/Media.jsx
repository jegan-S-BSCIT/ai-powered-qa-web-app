import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Media = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <h1 className="text-3xl font-bold mb-8">Media Library</h1>
      <Card>
        <p className="text-dark-muted">Your uploaded audio and video files will appear here.</p>
      </Card>
    </motion.div>
  );
};

export default Media;