'use client';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import { Moon, Sun, Globe, Menu, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import i18n, { Language, languages } from '../../locales/i18n';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

const langLabels: Record<Language, string> = {
  vi: 'Tiếng Việt',
  en: 'English',
};

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const { t, i18n: i18nInstance } = useTranslation('common');
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>('vi');
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    setMounted(true);
    setLastUpdated(new Date().toLocaleTimeString('vi-VN'));
  }, []);

  useEffect(() => {
    setCurrentLang((i18nInstance.language as Language) || 'vi');
  }, [i18nInstance.language]);

  const handleChangeLang = (lang: Language) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
    setShowLangMenu(false);
  };

  const isDark = theme === 'dark';

  return (
    <header
      className="h-16 flex items-center justify-between px-4 border-b shrink-0"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Left: Mobile menu + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="p-2 rounded-md md:hidden transition-colors hover:bg-[var(--muted)]"
          style={{ color: 'var(--muted-foreground)' }}
        >
          <Menu size={20} />
        </button>
        <div className="hidden md:flex items-center gap-2 text-sm" style={{ color: 'var(--muted-foreground)' }}>
          <RefreshCw size={13} className="opacity-60" />
          <span className="text-xs">{t('common.updatedAt')}: {lastUpdated}</span>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2">
        {/* Language Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu((v) => !v)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
              'border hover:shadow-sm'
            )}
            style={{
              backgroundColor: 'var(--muted)',
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
          >
            <Globe size={14} />
            <span className="hidden sm:inline">{langLabels[currentLang]}</span>
            <span className="sm:hidden uppercase text-xs">{currentLang}</span>
          </button>
          {showLangMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowLangMenu(false)} />
              <div
                className="absolute right-0 top-full mt-1 rounded-lg border shadow-lg z-20 overflow-hidden min-w-[140px]"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
              >
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleChangeLang(lang)}
                    className={cn(
                      'w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left transition-colors',
                      currentLang === lang ? 'font-semibold' : 'font-normal'
                    )}
                    style={{
                      color: currentLang === lang ? 'var(--primary)' : 'var(--foreground)',
                      backgroundColor: currentLang === lang ? 'var(--muted)' : 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      if (currentLang !== lang)
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--muted)';
                    }}
                    onMouseLeave={(e) => {
                      if (currentLang !== lang)
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                    }}
                  >
                    {langLabels[lang]}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="p-2 rounded-lg border transition-all hover:shadow-sm"
            style={{
              backgroundColor: 'var(--muted)',
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
            title={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        )}
      </div>
    </header>
  );
}
