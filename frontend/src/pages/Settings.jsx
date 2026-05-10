import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Settings = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      <Card>
        <h2 className="text-xl font-bold mb-4">Account Settings</h2>
        <p className="text-dark-muted">Manage your profile and preferences here.</p>
      </Card>
    </motion.div>
  );
};

export default Settings;