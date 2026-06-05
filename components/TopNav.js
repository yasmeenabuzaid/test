"use client";
import React from 'react';
import { Bell, Search, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/i18nContext';

export default function TopNav() {
  const { t, locale, toggleLanguage } = useLanguage();

  return (
    <header className="h-16 border-b border-white/5 glass-panel sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-64 md:w-96 hidden sm:block">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 ps-10 pe-4 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
        >
          <Globe className="w-4 h-4" />
          {locale === 'en' ? 'العربية' : 'English'}
        </button>
        <button className="relative p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 end-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-dark-900"></span>
        </button>
        <div className="h-6 w-px bg-white/10 mx-2 hidden sm:block"></div>
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-xs text-white/60">{t('lastSync')}</span>
          <span className="text-xs font-medium text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse"></span>
            {t('justNow')}
          </span>
        </div>
      </div>
    </header>
  );
}
