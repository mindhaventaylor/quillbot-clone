import { motion } from 'framer-motion';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getToolById } from '../data/tools';
import * as Icons from 'lucide-react';
import { ArrowLeft, Upload, Download, Sparkles } from 'lucide-react';

export default function GenericToolPage() {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = getToolById(toolId || '');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Tool Not Found</h1>
          <Link to="/tools" className="text-primary hover:underline">
            Browse all tools
          </Link>
        </div>
      </div>
    );
  }

  const ToolIcon = Icons[tool.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
  
  const isPDFTool = tool.category === 'pdf';
  const isImageTool = tool.category === 'image' || tool.id.includes('image') || tool.id.includes('logo') || tool.id.includes('tattoo') || tool.id.includes('art') || tool.id.includes('character') || tool.id.includes('background');
  const isAudioTool = tool.id === 'speech-to-text' || tool.id === 'text-to-speech';

  const handleProcess = async () => {
    if (!inputText.trim() && !file) return;

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock processing based on tool type
    if (tool.id.includes('translator') || tool.id === 'translate') {
      setOutputText(`Translated: ${inputText}`);
    } else if (tool.id.includes('detector')) {
      setOutputText('Analysis Result: This text appears to be human-written with 95% confidence.');
    } else if (tool.id.includes('citation')) {
      setOutputText('Author, A. (2025). Sample Title. Publisher. https://example.com');
    } else if (isImageTool) {
      setOutputText('Image generated successfully! (Mock output)');
    } else if (isPDFTool) {
      setOutputText('PDF processed successfully! (Mock output)');
    } else if (tool.id === 'qr-code-generator') {
      setOutputText('QR Code generated successfully! (Mock output)');
    } else if (tool.id === 'invisible-character') {
      setOutputText('‎‎‎‎‎‎‎‎‎‎');
    } else {
      setOutputText(`Processed output for ${tool.name} (Mock result)`);
    }

    setIsProcessing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Back Link */}
        <Link
          to="/tools"
          className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all tools</span>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex p-4 rounded-xl bg-gradient-indigo-purple mb-4">
            {ToolIcon && <ToolIcon className="w-8 h-8 text-white" />}
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            <span className="text-gradient">{tool.name}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {tool.description}
          </p>
          {tool.premium && (
            <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-purple-cyan text-white text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Premium Feature</span>
            </div>
          )}
          {tool.freeLimit && (
            <div className="mt-4 text-sm text-muted-foreground">
              Free: {tool.freeLimit} | Premium: {tool.premiumLimit}
            </div>
          )}
        </motion.div>

        {/* Tool Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* File Upload for PDF/Image tools */}
          {(isPDFTool || isImageTool || isAudioTool) && (
            <div className="p-8 rounded-xl border-2 border-dashed border-border hover:border-primary transition-colors bg-card">
              <label className="flex flex-col items-center cursor-pointer">
                <Upload className="w-12 h-12 text-muted-foreground mb-4" />
                <span className="text-lg font-medium mb-2">
                  {isPDFTool ? 'Upload PDF' : isAudioTool ? 'Upload Audio' : 'Upload Image'}
                </span>
                <span className="text-sm text-muted-foreground">
                  Click to browse or drag and drop
                </span>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept={isPDFTool ? '.pdf' : isAudioTool ? 'audio/*' : 'image/*'}
                  className="hidden"
                />
              </label>
              {file && (
                <div className="mt-4 text-center text-sm text-green-500">
                  Selected: {file.name}
                </div>
              )}
            </div>
          )}

          {/* Text Input */}
          {!isImageTool && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Input</h3>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Enter your ${tool.id.includes('citation') ? 'source information' : 'text'} here...`}
                className="w-full h-64 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
              />
            </div>
          )}

          {/* Image Generation Input */}
          {isImageTool && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Describe Your Image</h3>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Describe the image you want to generate..."
                className="w-full h-32 p-6 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
              />
            </div>
          )}

          {/* Process Button */}
          <div className="text-center">
            <button
              onClick={handleProcess}
              disabled={(!inputText.trim() && !file) || isProcessing}
              className="px-12 py-4 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg shadow-premium"
            >
              {isProcessing ? (
                <span className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </span>
              ) : (
                `Process with ${tool.name}`
              )}
            </button>
          </div>

          {/* Output */}
          {outputText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Result</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <p className="whitespace-pre-wrap">{outputText}</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { title: 'AI-Powered', description: 'Advanced algorithms for best results' },
            { title: 'Fast Processing', description: 'Get results in seconds' },
            { title: 'High Quality', description: 'Professional-grade output' }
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
