import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 right-0 left-0 md:left-64 bg-dark-card/50 backdrop-blur border-b border-dark-border p-4 z-30">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold gradient-text">AI Q&A Platform</h1>
        <div className="flex gap-4"></div>
      </div>
    </nav>
  );
};

export default Navbar;