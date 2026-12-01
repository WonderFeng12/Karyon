
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './views/Home';
import Collections from './views/Collections';
import ProductDetail from './views/ProductDetail';
import Contact from './views/Contact';
import About from './views/About';
import GeminiAssistant from './components/GeminiAssistant';
import WhatsAppFab from './components/WhatsAppFab';
import i18n from './i18n';

const applyDocumentLanguage = (lng: string) => {
  const lang = (lng || 'en').split('-')[0];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
};

const App: React.FC = () => {
  useEffect(() => {
    applyDocumentLanguage(i18n.language);
    i18n.on('languageChanged', applyDocumentLanguage);
    return () => {
      i18n.off('languageChanged', applyDocumentLanguage);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300">
        <Header />
        <main className="flex-grow pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFab />
        <GeminiAssistant />
      </div>
    </Router>
  );
};

export default App;
