import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AllToolsPage from './pages/AllToolsPage';
import CategoryPage from './pages/CategoryPage';
import ParaphraserPage from './pages/ParaphraserPage';
import GrammarCheckerPage from './pages/GrammarCheckerPage';
import SummarizerPage from './pages/SummarizerPage';
import WordCounterPage from './pages/WordCounterPage';
import GenericToolPage from './pages/GenericToolPage';
import PremiumPage from './pages/PremiumPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="tools" element={<AllToolsPage />} />
            <Route path="category/:categoryId" element={<CategoryPage />} />
            <Route path="premium" element={<PremiumPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="privacy" element={<div className="min-h-screen py-20 px-4"><div className="container mx-auto max-w-4xl"><h1 className="text-4xl font-bold mb-4">Privacy Policy</h1><p className="text-muted-foreground">Your privacy is important to us.</p></div></div>} />
            
            {/* Specific tool pages */}
            <Route path="paraphraser" element={<ParaphraserPage />} />
            <Route path="grammar-checker" element={<GrammarCheckerPage />} />
            <Route path="summarizer" element={<SummarizerPage />} />
            <Route path="word-counter" element={<WordCounterPage />} />
            
            {/* Generic tool pages for all other tools */}
            <Route path="sentence-rewriter" element={<GenericToolPage />} />
            <Route path="paragraph-rewriter" element={<GenericToolPage />} />
            <Route path="ai-humanizer" element={<GenericToolPage />} />
            <Route path="ai-detector" element={<GenericToolPage />} />
            <Route path="ai-chat" element={<GenericToolPage />} />
            <Route path="ai-search" element={<GenericToolPage />} />
            <Route path="ask-ai" element={<GenericToolPage />} />
            <Route path="ai-image-generator" element={<GenericToolPage />} />
            <Route path="ai-logo-generator" element={<GenericToolPage />} />
            <Route path="ai-tattoo-generator" element={<GenericToolPage />} />
            <Route path="ai-art-generator" element={<GenericToolPage />} />
            <Route path="ai-character-generator" element={<GenericToolPage />} />
            <Route path="ai-background-generator" element={<GenericToolPage />} />
            <Route path="ai-random-image-generator" element={<GenericToolPage />} />
            <Route path="citation-generator" element={<GenericToolPage />} />
            <Route path="apa-citation" element={<GenericToolPage />} />
            <Route path="mla-citation" element={<GenericToolPage />} />
            <Route path="chicago-citation" element={<GenericToolPage />} />
            <Route path="plagiarism-checker" element={<GenericToolPage />} />
            <Route path="chat-pdf" element={<GenericToolPage />} />
            <Route path="pdf-editor" element={<GenericToolPage />} />
            <Route path="pdf-converter" element={<GenericToolPage />} />
            <Route path="word-to-pdf" element={<GenericToolPage />} />
            <Route path="ppt-to-pdf" element={<GenericToolPage />} />
            <Route path="pdf-to-ppt" element={<GenericToolPage />} />
            <Route path="pdf-to-jpg" element={<GenericToolPage />} />
            <Route path="jpg-to-pdf" element={<GenericToolPage />} />
            <Route path="png-to-pdf" element={<GenericToolPage />} />
            <Route path="excel-to-pdf" element={<GenericToolPage />} />
            <Route path="background-remover" element={<GenericToolPage />} />
            <Route path="image-to-text" element={<GenericToolPage />} />
            <Route path="invisible-character" element={<GenericToolPage />} />
            <Route path="qr-code-generator" element={<GenericToolPage />} />
            <Route path="speech-to-text" element={<GenericToolPage />} />
            <Route path="text-to-speech" element={<GenericToolPage />} />
            <Route path="translate" element={<GenericToolPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
