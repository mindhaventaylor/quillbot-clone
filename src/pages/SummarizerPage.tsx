import { motion } from 'framer-motion';
import { useState } from 'react';
import { FileText, Copy, Check } from 'lucide-react';

const SUMMARY_MODES = [
  { id: 'paragraph', name: 'Paragraph', description: 'Concise paragraph summary' },
  { id: 'bullets', name: 'Bullet Points', description: 'Key points in bullets' },
  { id: 'custom', name: 'Custom', description: 'Custom instructions', premium: true }
];

const LENGTH_LEVELS = [
  { value: 1, label: 'Very Short' },
  { value: 2, label: 'Short' },
  { value: 3, label: 'Medium' },
  { value: 4, label: 'Long' }
];

export default function SummarizerPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [selectedMode, setSelectedMode] = useState('paragraph');
  const [lengthLevel, setLengthLevel] = useState(2);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSummarize = async () => {
    if (!inputText.trim()) return;

    const words = inputText.trim().split(/\s+/).length;

    if (words > 600) {
      alert('Free tier limited to 600 words. Upgrade to Premium for unlimited summarization.');
      return;
    }

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock summarization
    const sentences = inputText.split(/[.!?]+/).filter(s => s.trim());
    const numSentences = Math.max(1, Math.floor(sentences.length / (5 - lengthLevel)));

    if (selectedMode === 'bullets') {
      const bullets = sentences.slice(0, Math.min(5, numSentences)).map((s, i) => `${i + 1}. ${s.trim()}.`);
      setOutputText(bullets.join('\n'));
    } else {
      const summary = sentences.slice(0, numSentences).join('. ') + '.';
      setOutputText(summary);
    }

    setIsProcessing(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            <span className="text-gradient">Summarizer</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Condense long text into clear, concise summaries
          </p>
        </motion.div>

        {/* Mode Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">Summary Mode</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {SUMMARY_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                disabled={mode.premium}
                className={`p-6 rounded-lg text-left transition-all ${
                  selectedMode === mode.id
                    ? 'bg-gradient-indigo-purple text-white'
                    : 'bg-card border border-border hover:border-primary'
                } ${mode.premium ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <div className="font-medium mb-1">{mode.name}</div>
                <div className="text-sm opacity-80">{mode.description}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Length Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Summary Length</h3>
            <span className="text-sm text-muted-foreground">
              {LENGTH_LEVELS[lengthLevel - 1].label}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="4"
            value={lengthLevel}
            onChange={(e) => setLengthLevel(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            {LENGTH_LEVELS.map(level => (
              <span key={level.value}>{level.label}</span>
            ))}
          </div>
        </motion.div>

        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid lg:grid-cols-2 gap-6 mb-8"
        >
          {/* Input */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Original Text</h3>
              <span className="text-sm text-muted-foreground">
                {inputText.trim().split(/\s+/).filter(w => w).length} / 600 words
              </span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your text here to summarize..."
              className="w-full h-80 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            />
          </div>

          {/* Output */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Summary</h3>
              {outputText && (
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="w-full h-80 p-6 rounded-xl border border-border bg-card overflow-y-auto">
              {outputText ? (
                <p className="whitespace-pre-wrap">{outputText}</p>
              ) : (
                <p className="text-muted-foreground">Your summary will appear here...</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={handleSummarize}
            disabled={!inputText.trim() || isProcessing}
            className="px-12 py-4 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg shadow-premium"
          >
            {isProcessing ? 'Summarizing...' : 'Generate Summary'}
          </button>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { title: '3 Summary Modes', description: 'Paragraph, bullet points, or custom format' },
            { title: 'Adjustable Length', description: 'Control how concise your summary is' },
            { title: 'Smart Extraction', description: 'AI identifies key points automatically' }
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
