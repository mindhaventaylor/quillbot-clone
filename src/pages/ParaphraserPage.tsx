import { motion } from 'framer-motion';
import { useState } from 'react';
import { RefreshCw, Crown, Settings, Copy, Check } from 'lucide-react';

const PARAPHRASE_MODES = [
  { id: 'standard', name: 'Standard', description: 'Balanced paraphrasing' },
  { id: 'fluency', name: 'Fluency', description: 'Natural flow' },
  { id: 'formal', name: 'Formal', description: 'Professional tone' },
  { id: 'simple', name: 'Simple', description: 'Easy to understand' },
  { id: 'creative', name: 'Creative', description: 'Unique variations' },
  { id: 'academic', name: 'Academic', description: 'Scholarly style', premium: true },
  { id: 'expand', name: 'Expand', description: 'Add more details', premium: true },
  { id: 'shorten', name: 'Shorten', description: 'Make it concise', premium: true },
  { id: 'humanize', name: 'Humanize', description: 'More human-like', premium: true },
];

export default function ParaphraserPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [selectedMode, setSelectedMode] = useState('standard');
  const [synonymLevel, setSynonymLevel] = useState(3);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [highlightedWords, setHighlightedWords] = useState<string[]>([]);

  const handleParaphrase = async () => {
    if (!inputText.trim()) return;

    const words = inputText.trim().split(/\s+/).length;
    setWordCount(words);

    if (words > 125) {
      alert('Free tier limited to 125 words. Upgrade to Premium for unlimited paraphrasing.');
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock paraphrasing
    const sentences = inputText.split(/[.!?]+/).filter(s => s.trim());
    const paraphrased = sentences.map(sentence => {
      const words = sentence.trim().split(' ');
      return words.map((word, i) => {
        if (i % 3 === 0 && word.length > 3) {
          return getSynonym(word);
        }
        return word;
      }).join(' ');
    }).join('. ') + '.';

    setOutputText(paraphrased);
    setHighlightedWords(getChangedWords(inputText, paraphrased));
    setIsProcessing(false);
  };

  const getSynonym = (word: string): string => {
    const synonyms: { [key: string]: string[] } = {
      'improve': ['enhance', 'better', 'upgrade'],
      'create': ['generate', 'produce', 'make'],
      'important': ['crucial', 'vital', 'essential'],
      'help': ['assist', 'aid', 'support'],
      'good': ['excellent', 'great', 'superior'],
      'make': ['create', 'produce', 'generate'],
      'use': ['utilize', 'employ', 'apply'],
    };

    const lowercaseWord = word.toLowerCase();
    if (synonyms[lowercaseWord]) {
      const options = synonyms[lowercaseWord];
      return options[Math.floor(Math.random() * options.length)];
    }
    return word;
  };

  const getChangedWords = (original: string, paraphrased: string): string[] => {
    const originalWords = original.toLowerCase().split(/\s+/);
    const paraphrasedWords = paraphrased.toLowerCase().split(/\s+/);
    const changed: string[] = [];

    paraphrasedWords.forEach((word, i) => {
      if (originalWords[i] && word !== originalWords[i]) {
        changed.push(word);
      }
    });

    return changed;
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
            <RefreshCw className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            <span className="text-gradient">Paraphraser</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Rephrase your text with 9+ intelligent modes and synonym slider
          </p>
        </motion.div>

        {/* Mode Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Select Mode</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {PARAPHRASE_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                disabled={mode.premium}
                className={`p-4 rounded-lg text-left transition-all ${
                  selectedMode === mode.id
                    ? 'bg-gradient-indigo-purple text-white'
                    : 'bg-card border border-border hover:border-primary'
                } ${mode.premium ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{mode.name}</span>
                  {mode.premium && <Crown className="w-4 h-4" />}
                </div>
                <span className="text-xs opacity-80">{mode.description}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Synonym Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Synonym Level</h3>
            <span className="text-sm text-muted-foreground">Level {synonymLevel}</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={synonymLevel}
            onChange={(e) => setSynonymLevel(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Less changes</span>
            <span>More changes</span>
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
                {inputText.trim().split(/\s+/).filter(w => w).length} / 125 words
              </span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter or paste your text here..."
              className="w-full h-80 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            />
          </div>

          {/* Output */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Paraphrased Text</h3>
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
                <p className="text-muted-foreground">Your paraphrased text will appear here...</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={handleParaphrase}
            disabled={!inputText.trim() || isProcessing}
            className="px-12 py-4 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg shadow-premium"
          >
            {isProcessing ? (
              <span className="flex items-center space-x-2">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Paraphrasing...</span>
              </span>
            ) : (
              'Paraphrase Text'
            )}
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
            { title: '9+ Modes', description: 'Choose from multiple paraphrasing styles' },
            { title: 'Synonym Slider', description: 'Control the level of text changes' },
            { title: 'Side-by-Side', description: 'Compare original and paraphrased text' }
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
