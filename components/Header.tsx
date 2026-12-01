
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { COMPANY_CONTACT } from '../constants';

const Header: React.FC = () => {
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
  ];

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    setShowLanguageSelector(false);
  };

  const currentLanguage = i18n.language;

  useEffect(() => {
    setMobileOpen(false);
    setShowLanguageSelector(false);
  }, [location.pathname]);

  const navLinkClass = "text-white text-sm font-medium hover:text-gold transition-colors min-h-11 inline-flex items-center";
  const mobileLinkClass = "text-white text-base font-medium hover:text-gold transition-colors min-h-11 flex items-center px-1";

  return (
    <header className="sticky top-0 z-50 w-full bg-background-dark/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-20 py-3 sm:py-4">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-8 xl:gap-12 min-w-0">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0" style={{ backgroundColor: 'transparent' }}>
            <img src="/image/logo.png" alt="KARYON RETON logo" style={{ width: '40px', height: '40px', objectFit: 'contain', backgroundColor: 'transparent', border: 'none', outline: 'none', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="flex flex-col min-w-0">
              <h1 className="text-white text-base sm:text-xl font-bold leading-none tracking-tight serif-title truncate">KARYON RETON</h1>
            </div>
          </Link>
          
          <nav className="hidden xl:flex items-center gap-8">
            <Link className={navLinkClass} to="/">{t('home')}</Link>
            <Link className={navLinkClass} to="/collections">{t('products')}</Link>
            <Link className={navLinkClass} to="/about">{t('about')}</Link>
            <Link className={navLinkClass} to="/contact">{t('contact')}</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden xl:flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 focus-within:border-gold/50 transition-all">
            <span className="material-symbols-outlined text-white/50 text-xl">search</span>
            <input className="bg-transparent border-none text-sm focus:ring-0 text-white placeholder:text-white/30 w-48 lg:w-64" placeholder={t('search')} type="text"/>
          </div>
          <a
            href={COMPANY_CONTACT.WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 bg-green-600 hover:bg-green-500 text-white px-2.5 sm:px-3 py-2 rounded-lg transition-all text-sm font-semibold"
            aria-label="WhatsApp"
          >
            <span className="material-symbols-outlined text-xl">chat</span>
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <div className="flex gap-2">
            <div className="relative">
              <button 
                type="button"
                className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition-all flex items-center justify-center gap-1 min-h-11 min-w-11"
                aria-label={t('language')}
                onClick={() => { setShowLanguageSelector(!showLanguageSelector); setMobileOpen(false); }}
              >
                <span className="material-symbols-outlined">language</span>
                <span className="hidden sm:inline text-sm">{currentLanguage === 'en' ? t('english') : currentLanguage === 'ar' ? t('arabic') : t('chinese')}</span>
              </button>
              {showLanguageSelector && (
                <div className="absolute end-0 mt-2 w-48 bg-background-dark border border-white/10 rounded-lg shadow-xl py-2 z-50">
                  <button
                    type="button"
                    className={`w-full text-start px-4 py-3 text-sm min-h-11 transition-colors ${currentLanguage === 'en' || currentLanguage?.startsWith('en') ? 'text-gold bg-white/5' : 'text-white hover:bg-white/5'}`}
                    onClick={() => handleLanguageChange('en')}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇺🇸</span>
                      <span>{t('english')}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`w-full text-start px-4 py-3 text-sm min-h-11 transition-colors ${currentLanguage === 'ar' || currentLanguage?.startsWith('ar') ? 'text-gold bg-white/5' : 'text-white hover:bg-white/5'}`}
                    onClick={() => handleLanguageChange('ar')}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇸🇦</span>
                      <span>{t('arabic')}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`w-full text-start px-4 py-3 text-sm min-h-11 transition-colors ${currentLanguage === 'zh' || currentLanguage?.startsWith('zh') ? 'text-gold bg-white/5' : 'text-white hover:bg-white/5'}`}
                    onClick={() => handleLanguageChange('zh')}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇨🇳</span>
                      <span>{t('chinese')}</span>
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center min-h-11 min-w-11 bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition-all"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => { setMobileOpen(!mobileOpen); setShowLanguageSelector(false); }}
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="xl:hidden max-w-[1440px] mx-auto pt-3 pb-1 flex flex-col border-t border-white/10 mt-3">
          <Link className={mobileLinkClass} to="/" onClick={() => setMobileOpen(false)}>{t('home')}</Link>
          <Link className={mobileLinkClass} to="/collections" onClick={() => setMobileOpen(false)}>{t('products')}</Link>
          <Link className={mobileLinkClass} to="/about" onClick={() => setMobileOpen(false)}>{t('about')}</Link>
          <Link className={mobileLinkClass} to="/contact" onClick={() => setMobileOpen(false)}>{t('contact')}</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
