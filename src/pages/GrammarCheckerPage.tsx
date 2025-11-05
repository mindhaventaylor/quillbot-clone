import { motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, AlertCircle, XCircle, Lightbulb } from 'lucide-react';

interface GrammarError {
  id: string;
  type: 'grammar' | 'spelling' | 'punctuation';
  text: string;
  position: number;
  suggestion: string;
  explanation: string;
}

export default function GrammarCheckerPage() {
  const [text, setText] = useState('');
  const [errors, setErrors] = useState<GrammarError[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [stats, setStats] = useState({
    totalErrors: 0,
    grammar: 0,
    spelling: 0,
    punctuation: 0
  });

  const checkGrammar = async () => {
    if (!text.trim()) return;

    setIsChecking(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock error detection
    const mockErrors: GrammarError[] = [];
    
    // Find simple errors
    if (text.includes('teh')) {
      mockErrors.push({
        id: '1',
        type: 'spelling',
        text: 'teh',
        position: text.indexOf('teh'),
        suggestion: 'the',
        explanation: 'Spelling error: "teh" should be "the"'
      });
    }

    if (text.includes('dont')) {
      mockErrors.push({
        id: '2',
        type: 'punctuation',
        text: 'dont',
        position: text.indexOf('dont'),
        suggestion: "don't",
        explanation: "Missing apostrophe in contraction"
      });
    }

    if (text.match(/\bi is\b/i)) {
      mockErrors.push({
        id: '3',
        type: 'grammar',
        text: 'I is',
        position: text.toLowerCase().indexOf('i is'),
        suggestion: 'I am',
        explanation: 'Subject-verb agreement error'
      });
    }

    setErrors(mockErrors);
    setStats({
      totalErrors: mockErrors.length,
      grammar: mockErrors.filter(e => e.type === 'grammar').length,
      spelling: mockErrors.filter(e => e.type === 'spelling').length,
      punctuation: mockErrors.filter(e => e.type === 'punctuation').length
    });
    setIsChecking(false);
  };

  const applyFix = (error: GrammarError) => {
    const newText = text.slice(0, error.position) + error.suggestion + text.slice(error.position + error.text.length);
    setText(newText);
    setErrors(errors.filter(e => e.id !== error.id));
    setStats(prev => ({
      ...prev,
      totalErrors: prev.totalErrors - 1,
      [error.type]: prev[error.type] - 1
    }));
  };

  const applyAllFixes = () => {
    let newText = text;
    [...errors].reverse().forEach(error => {
      newText = newText.slice(0, error.position) + error.suggestion + newText.slice(error.position + error.text.length);
    });
    setText(newText);
    setErrors([]);
    setStats({ totalErrors: 0, grammar: 0, spelling: 0, punctuation: 0 });
  };

  const getErrorColor = (type: string) => {
    switch (type) {
      case 'grammar': return 'text-red-500 bg-red-50 dark:bg-red-950';
      case 'spelling': return 'text-orange-500 bg-orange-50 dark:bg-orange-950';
      case 'punctuation': return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950';
      default: return 'text-gray-500 bg-gray-50 dark:bg-gray-950';
    }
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
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            <span className="text-gradient">Grammar Checker</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Detect and fix grammar, spelling, and punctuation errors instantly
          </p>
        </motion.div>

        {/* Stats Cards */}
        {stats.totalErrors > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="text-2xl font-bold text-gradient">{stats.totalErrors}</div>
              <div className="text-sm text-muted-foreground">Total Errors</div>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="text-2xl font-bold text-red-500">{stats.grammar}</div>
              <div className="text-sm text-muted-foreground">Grammar</div>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="text-2xl font-bold text-orange-500">{stats.spelling}</div>
              <div className="text-sm text-muted-foreground">Spelling</div>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="text-2xl font-bold text-yellow-500">{stats.punctuation}</div>
              <div className="text-sm text-muted-foreground">Punctuation</div>
            </div>
          </motion.div>
        )}

        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid lg:grid-cols-3 gap-6"
        >
          {/* Text Input */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your Text</h3>
              <span className="text-sm text-muted-foreground">
                {text.trim().split(/\s+/).filter(w => w).length} words
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your text here to check for grammar, spelling, and punctuation errors..."
              className="w-full h-96 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            />
            <div className="flex space-x-3">
              <button
                onClick={checkGrammar}
                disabled={!text.trim() || isChecking}
                className="flex-1 px-6 py-3 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isChecking ? 'Checking...' : 'Check Grammar'}
              </button>
              {errors.length > 0 && (
                <button
                  onClick={applyAllFixes}
                  className="px-6 py-3 bg-green-500 text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
                >
                  Apply All Fixes
                </button>
              )}
            </div>
          </div>

          {/* Errors Panel */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Lightbulb className="w-5 h-5" />
              <span>Suggestions</span>
            </h3>
            <div className="h-96 overflow-y-auto space-y-3">
              {errors.length === 0 ? (
                <div className="p-6 rounded-xl bg-card border border-border text-center">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-green-500 mb-3" />
                  <p className="text-sm text-muted-foreground">
                    {text.trim() ? 'No errors found!' : 'Enter text to check for errors'}
                  </p>
                </div>
              ) : (
                errors.map((error) => (
                  <div
                    key={error.id}
                    className={`p-4 rounded-xl border transition-all ${getErrorColor(error.type)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-medium uppercase">{error.type}</span>
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div className="mb-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <XCircle className="w-4 h-4" />
                        <span className="font-mono text-sm line-through">{error.text}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="font-mono text-sm font-medium">{error.suggestion}</span>
                      </div>
                    </div>
                    <p className="text-xs mb-3">{error.explanation}</p>
                    <button
                      onClick={() => applyFix(error)}
                      className="w-full px-3 py-1.5 bg-background rounded text-sm font-medium hover:opacity-80 transition-opacity"
                    >
                      Apply Fix
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { title: 'Real-time Detection', description: 'Instantly identify grammar, spelling, and punctuation errors' },
            { title: 'Smart Suggestions', description: 'Get contextual corrections with detailed explanations' },
            { title: 'One-click Fixes', description: 'Apply individual fixes or correct all errors at once' }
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
