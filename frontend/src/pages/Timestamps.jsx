import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Timestamps = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <h1 className="text-3xl font-bold mb-8">Timestamps</h1>
      <Card>
        <p className="text-dark-muted">View key timestamps from your audio and video files.</p>
      </Card>
    </motion.div>
  );
};

export default Timestamps;