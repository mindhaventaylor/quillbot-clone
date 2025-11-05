import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Writing Tools': [
      { name: 'Paraphraser', path: '/paraphraser' },
      { name: 'Grammar Checker', path: '/grammar-checker' },
      { name: 'Summarizer', path: '/summarizer' },
      { name: 'Word Counter', path: '/word-counter' }
    ],
    'AI Tools': [
      { name: 'AI Detector', path: '/ai-detector' },
      { name: 'AI Chat', path: '/ai-chat' },
      { name: 'AI Image Generator', path: '/ai-image-generator' },
      { name: 'Ask AI', path: '/ask-ai' }
    ],
    'Resources': [
      { name: 'All Tools', path: '/tools' },
      { name: 'Premium', path: '/premium' },
      { name: 'About', path: '/about' },
      { name: 'Privacy Policy', path: '/privacy' }
    ]
  };

  return (
    <footer className="bg-muted/50 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-indigo-purple flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <span className="text-lg font-heading font-bold">QuillBot Clone</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Premium AI-powered writing tools to enhance your content creation workflow.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="p-2 rounded-lg hover:bg-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-accent transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-heading font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} QuillBot Clone. All rights reserved. Built with React, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
