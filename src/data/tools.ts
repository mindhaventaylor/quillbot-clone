export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  path: string;
  premium?: boolean;
  freeLimit?: string;
  premiumLimit?: string;
}

export interface ToolCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'writing',
    name: 'Writing Tools',
    description: 'Enhance your writing with AI-powered tools',
    icon: 'PenTool',
    gradient: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'ai',
    name: 'AI-Powered Features',
    description: 'Advanced AI tools for content creation',
    icon: 'Sparkles',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 'citation',
    name: 'Citation & Research',
    description: 'Academic citation and plagiarism tools',
    icon: 'BookOpen',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    id: 'pdf',
    name: 'PDF Tools Suite',
    description: 'Comprehensive PDF editing and conversion',
    icon: 'FileText',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 'image',
    name: 'Image Tools',
    description: 'Image manipulation and generation',
    icon: 'Image',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 'utility',
    name: 'Utility Tools',
    description: 'Essential productivity utilities',
    icon: 'Zap',
    gradient: 'from-yellow-500 to-orange-500'
  }
];

export const tools: Tool[] = [
  // Writing Tools (9)
  {
    id: 'paraphraser',
    name: 'Paraphraser',
    description: '9+ modes including Standard, Fluency, Formal, Simple, Creative, Academic, Expand, Shorten, and Humanize',
    category: 'writing',
    icon: 'RefreshCw',
    path: '/paraphraser',
    premium: true,
    freeLimit: '125 words',
    premiumLimit: 'Unlimited'
  },
  {
    id: 'grammar-checker',
    name: 'Grammar Checker',
    description: 'Detect and fix grammar, spelling, and punctuation errors with color-coded highlighting',
    category: 'writing',
    icon: 'CheckCircle2',
    path: '/grammar-checker'
  },
  {
    id: 'summarizer',
    name: 'Summarizer',
    description: '3 modes: Paragraph, Bullet Points, Custom with adjustable length slider',
    category: 'writing',
    icon: 'FileText',
    path: '/summarizer',
    premium: true,
    freeLimit: '600 words',
    premiumLimit: 'Unlimited'
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Detailed text analysis with word count, character count, reading time estimation',
    category: 'writing',
    icon: 'Hash',
    path: '/word-counter'
  },
  {
    id: 'sentence-rewriter',
    name: 'Sentence Rewriter',
    description: 'Individual sentence paraphrasing with multiple alternatives',
    category: 'writing',
    icon: 'Type',
    path: '/sentence-rewriter'
  },
  {
    id: 'paragraph-rewriter',
    name: 'Paragraph Rewriter',
    description: 'Paragraph-level paraphrasing with tone adjustment',
    category: 'writing',
    icon: 'AlignLeft',
    path: '/paragraph-rewriter'
  },
  {
    id: 'ai-humanizer',
    name: 'AI Humanizer',
    description: 'Transform AI-generated text into natural human-like writing',
    category: 'writing',
    icon: 'User',
    path: '/ai-humanizer',
    premium: true
  },
  
  // AI-Powered Features (11)
  {
    id: 'ai-detector',
    name: 'AI Detector',
    description: 'Detect AI-generated content with confidence scores',
    category: 'ai',
    icon: 'Scan',
    path: '/ai-detector'
  },
  {
    id: 'ai-chat',
    name: 'AI Chat',
    description: 'Interactive AI assistant for any question or task',
    category: 'ai',
    icon: 'MessageCircle',
    path: '/ai-chat'
  },
  {
    id: 'ai-search',
    name: 'AI Search',
    description: 'AI-powered search with intelligent results',
    category: 'ai',
    icon: 'Search',
    path: '/ai-search'
  },
  {
    id: 'ask-ai',
    name: 'Ask AI',
    description: 'Question-answering system for any topic',
    category: 'ai',
    icon: 'HelpCircle',
    path: '/ask-ai'
  },
  {
    id: 'ai-image-generator',
    name: 'AI Image Generator',
    description: 'Text-to-image generation with advanced AI',
    category: 'ai',
    icon: 'Palette',
    path: '/ai-image-generator',
    premium: true,
    freeLimit: '3 images',
    premiumLimit: '300 images/month'
  },
  {
    id: 'ai-logo-generator',
    name: 'AI Logo Generator',
    description: 'Create professional logos with AI',
    category: 'ai',
    icon: 'Hexagon',
    path: '/ai-logo-generator',
    premium: true
  },
  {
    id: 'ai-tattoo-generator',
    name: 'AI Tattoo Generator',
    description: 'Design custom tattoos with AI',
    category: 'ai',
    icon: 'Star',
    path: '/ai-tattoo-generator',
    premium: true
  },
  {
    id: 'ai-art-generator',
    name: 'AI Art Generator',
    description: 'Generate artistic images from text',
    category: 'ai',
    icon: 'Brush',
    path: '/ai-art-generator',
    premium: true
  },
  {
    id: 'ai-character-generator',
    name: 'AI Character Generator',
    description: 'Create unique character designs',
    category: 'ai',
    icon: 'Users',
    path: '/ai-character-generator',
    premium: true
  },
  {
    id: 'ai-background-generator',
    name: 'AI Background Generator',
    description: 'Generate custom background images',
    category: 'ai',
    icon: 'Layout',
    path: '/ai-background-generator',
    premium: true
  },
  {
    id: 'ai-random-image-generator',
    name: 'AI Random Image Generator',
    description: 'Generate random creative images',
    category: 'ai',
    icon: 'Shuffle',
    path: '/ai-random-image-generator',
    premium: true
  },
  
  // Citation & Research Tools (5)
  {
    id: 'citation-generator',
    name: 'Citation Generator',
    description: '1000+ citation styles including APA, MLA, Chicago, Harvard',
    category: 'citation',
    icon: 'Quote',
    path: '/citation-generator'
  },
  {
    id: 'apa-citation',
    name: 'APA Citation Generator',
    description: 'Specialized APA formatting tool',
    category: 'citation',
    icon: 'FileEdit',
    path: '/apa-citation'
  },
  {
    id: 'mla-citation',
    name: 'MLA Citation Generator',
    description: 'Specialized MLA formatting tool',
    category: 'citation',
    icon: 'FileEdit',
    path: '/mla-citation'
  },
  {
    id: 'chicago-citation',
    name: 'Chicago Citation Generator',
    description: 'Specialized Chicago formatting tool',
    category: 'citation',
    icon: 'FileEdit',
    path: '/chicago-citation'
  },
  {
    id: 'plagiarism-checker',
    name: 'Plagiarism Checker',
    description: 'Detect plagiarism with detailed source analysis',
    category: 'citation',
    icon: 'Shield',
    path: '/plagiarism-checker',
    premium: true
  },
  
  // PDF Tools Suite (10)
  {
    id: 'chat-pdf',
    name: 'Chat PDF',
    description: 'AI-powered PDF interaction and Q&A',
    category: 'pdf',
    icon: 'MessageSquare',
    path: '/chat-pdf',
    premium: true
  },
  {
    id: 'pdf-editor',
    name: 'PDF Editor',
    description: 'Edit PDFs with text boxes, images, and annotations',
    category: 'pdf',
    icon: 'Edit3',
    path: '/pdf-editor'
  },
  {
    id: 'pdf-converter',
    name: 'PDF Converter',
    description: 'Universal PDF conversion tool',
    category: 'pdf',
    icon: 'FileType',
    path: '/pdf-converter'
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Convert Word documents to PDF',
    category: 'pdf',
    icon: 'FileDown',
    path: '/word-to-pdf'
  },
  {
    id: 'ppt-to-pdf',
    name: 'PPT to PDF',
    description: 'Convert PowerPoint to PDF',
    category: 'pdf',
    icon: 'Presentation',
    path: '/ppt-to-pdf'
  },
  {
    id: 'pdf-to-ppt',
    name: 'PDF to PPT',
    description: 'Convert PDF to PowerPoint',
    category: 'pdf',
    icon: 'Presentation',
    path: '/pdf-to-ppt'
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Extract images from PDF files',
    category: 'pdf',
    icon: 'ImageDown',
    path: '/pdf-to-jpg'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert images to PDF format',
    category: 'pdf',
    icon: 'ImagePlus',
    path: '/jpg-to-pdf'
  },
  {
    id: 'png-to-pdf',
    name: 'PNG to PDF',
    description: 'Convert PNG images to PDF',
    category: 'pdf',
    icon: 'ImagePlus',
    path: '/png-to-pdf'
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description: 'Convert spreadsheets to PDF',
    category: 'pdf',
    icon: 'Table',
    path: '/excel-to-pdf'
  },
  
  // Image Tools (2)
  {
    id: 'background-remover',
    name: 'Background Remover',
    description: 'Remove image backgrounds with AI',
    category: 'image',
    icon: 'Eraser',
    path: '/background-remover',
    premium: true
  },
  {
    id: 'image-to-text',
    name: 'Image to Text (OCR)',
    description: 'Extract text from images with OCR',
    category: 'image',
    icon: 'ScanText',
    path: '/image-to-text'
  },
  
  // Utility Tools (5)
  {
    id: 'invisible-character',
    name: 'Invisible Character Tool',
    description: 'Generate and detect invisible characters',
    category: 'utility',
    icon: 'Eye',
    path: '/invisible-character'
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    description: 'Create custom QR codes',
    category: 'utility',
    icon: 'QrCode',
    path: '/qr-code-generator'
  },
  {
    id: 'speech-to-text',
    name: 'Speech to Text',
    description: 'Convert audio to text transcription',
    category: 'utility',
    icon: 'Mic',
    path: '/speech-to-text',
    premium: true
  },
  {
    id: 'text-to-speech',
    name: 'Text to Speech',
    description: 'Convert text to natural audio',
    category: 'utility',
    icon: 'Volume2',
    path: '/text-to-speech',
    premium: true
  },
  {
    id: 'translate',
    name: 'Translate',
    description: 'Multi-language translation with AI',
    category: 'utility',
    icon: 'Languages',
    path: '/translate'
  }
];

export const getToolsByCategory = (categoryId: string) => {
  return tools.filter(tool => tool.category === categoryId);
};

export const getToolById = (toolId: string) => {
  return tools.find(tool => tool.id === toolId);
};

export const getCategoryById = (categoryId: string) => {
  return toolCategories.find(cat => cat.id === categoryId);
};
