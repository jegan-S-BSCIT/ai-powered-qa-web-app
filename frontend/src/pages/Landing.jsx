import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Upload, MessageSquare, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import GradientText from '../components/GradientText';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      {/* Hero Section */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            AI-Powered Document &<br />
            <GradientText>Multimedia Q&A</GradientText>
          </h1>
          <p className="text-xl text-dark-muted mb-8 max-w-2xl mx-auto">
            Upload your documents, audio, and video files. Ask AI questions about your content and get instant answers.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/uploads')} className="flex items-center gap-2">
              Get Started <ArrowRight size={20} />
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-dark-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Upload className="w-12 h-12 text-accent-blue" />,
                title: 'Easy Upload',
                desc: 'Upload PDF, audio, and video files',
              },
              {
                icon: <MessageSquare className="w-12 h-12 text-accent-cyan" />,
                title: 'AI Chat',
                desc: 'Ask questions about your uploaded files',
              },
              {
                icon: <Zap className="w-12 h-12 text-accent-purple" />,
                title: 'Instant Answers',
                desc: 'Get responses powered by advanced AI',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 rounded-xl"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-dark-muted">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;