import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Hash, Clock, FileText, Type } from 'lucide-react';

export default function WordCounterPage() {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0,
    speakingTime: 0
  });

  useEffect(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim()).length;
    const readingTime = Math.ceil(words / 200); // 200 words per minute
    const speakingTime = Math.ceil(words / 150); // 150 words per minute

    setStats({
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTime,
      speakingTime
    });
  }, [text]);

  const pieData = [
    { name: 'Words', value: stats.words, color: '#6366f1' },
    { name: 'Characters', value: stats.characters, color: '#a855f7' },
    { name: 'Sentences', value: stats.sentences, color: '#06b6d4' }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex p-4 rounded-xl bg-gradient-indigo-purple mb-4">
            <Hash className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            <span className="text-gradient">Word Counter</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive text analysis with detailed statistics
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Words', value: stats.words, icon: Type, color: 'from-indigo-500 to-purple-500' },
            { label: 'Characters', value: stats.characters, icon: Hash, color: 'from-purple-500 to-pink-500' },
            { label: 'Sentences', value: stats.sentences, icon: FileText, color: 'from-cyan-500 to-blue-500' },
            { label: 'Reading Time', value: `${stats.readingTime}m`, icon: Clock, color: 'from-green-500 to-emerald-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-card-hover transition-all"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.color} mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-3 gap-6"
        >
          {/* Text Input */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-lg font-semibold">Enter Your Text</h3>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here to analyze..."
              className="w-full h-96 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            />
          </div>

          {/* Detailed Stats */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-4">Detailed Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Words</span>
                  <span className="font-semibold">{stats.words}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Characters (with spaces)</span>
                  <span className="font-semibold">{stats.characters}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Characters (no spaces)</span>
                  <span className="font-semibold">{stats.charactersNoSpaces}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Sentences</span>
                  <span className="font-semibold">{stats.sentences}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Paragraphs</span>
                  <span className="font-semibold">{stats.paragraphs}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">Reading Time</span>
                  <span className="font-semibold">{stats.readingTime} min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Speaking Time</span>
                  <span className="font-semibold">{stats.speakingTime} min</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            {stats.words > 0 && (
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="text-lg font-semibold mb-4">Text Composition</h3>
                <div className="space-y-3">
                  {pieData.map((entry) => (
                    <div key={entry.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: entry.color }} />
                        <span className="text-sm">{entry.name}</span>
                      </div>
                      <span className="font-semibold">{entry.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { title: 'Real-time Analysis', description: 'Instant updates as you type' },
            { title: 'Comprehensive Stats', description: 'Words, characters, sentences, and more' },
            { title: 'Reading Time', description: 'Estimated reading and speaking duration' }
          ].map((feature) => (
            <div key={feature.title} className="p-6 rounded-xl bg-card border border-border">
              <h4 className="font-semibold mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
