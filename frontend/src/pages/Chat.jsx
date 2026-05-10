import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChatInterface from '../components/ChatInterface';
import Button from '../components/Button';
import Card from '../components/Card';

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant. Upload a file and ask me questions about it.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const aiMessage = {
      role: 'assistant',
      content: 'Thank you for your question. Please upload a file first to get context-specific answers.',
    };
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 max-w-4xl mx-auto h-screen flex flex-col"
    >
      <h1 className="text-3xl font-bold mb-8">Chat</h1>

      <Card className="flex-1 mb-6 overflow-y-auto">
        <ChatInterface messages={messages} />
      </Card>

      <Card>
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask a question..."
            className="flex-1 bg-dark-bg border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-accent-blue"
          />
          <Button onClick={handleSendMessage} disabled={isLoading || !input.trim()}>
            Send
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default Chat;