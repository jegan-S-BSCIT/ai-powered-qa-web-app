import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Upload', path: '/uploads' },
    { label: 'Chat', path: '/chat' },
    { label: 'Summaries', path: '/summaries' },
  ];

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 md:hidden z-50"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>

      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-dark-card border-r border-dark-border p-4 md:relative md:translate-x-0 z-40"
      >
        <h2 className="text-2xl font-bold mb-8 mt-12 md:mt-0 gradient-text">AI Q&A</h2>
        <nav className="space-y-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="block px-4 py-2 rounded-lg hover:bg-dark-border transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </motion.div>
    </>
  );
};

export default Sidebar;