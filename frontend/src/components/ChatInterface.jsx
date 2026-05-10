import React from 'react';

const ChatInterface = ({ messages = [] }) => {
  return (
    <div className="space-y-4">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`p-4 rounded-lg ${msg.role === 'user' ? 'bg-accent-blue text-white ml-8' : 'bg-dark-card text-dark-text mr-8'}`}
        >
          {msg.content}
        </div>
      ))}
    </div>
  );
};

export default ChatInterface;