import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-xl font-bold mb-4">Total Files</h3>
          <p className="text-4xl font-bold text-accent-blue">0</p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold mb-4">Processed</h3>
          <p className="text-4xl font-bold text-accent-cyan">0</p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold mb-4">Conversations</h3>
          <p className="text-4xl font-bold text-accent-purple">0</p>
        </Card>
      </div>
    </motion.div>
  );
};

export default Dashboard;