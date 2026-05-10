import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Summaries = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <h1 className="text-3xl font-bold mb-8">Document Summaries</h1>
      <Card>
        <p className="text-dark-muted">Upload files to generate automatic summaries.</p>
      </Card>
    </motion.div>
  );
};

export default Summaries;