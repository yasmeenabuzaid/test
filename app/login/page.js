"use client";
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18nContext';

export default function LoginPage() {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [isSyncing, setIsSyncing] = useState(false);
  
  const handleLogin = (e) => {
    e.preventDefault();
    router.push('/');
  };

  const handleOAuth = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      router.push('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dark-900">
      {/* Left side - Branding */}
      <div className="hidden md:flex md:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-dark-900 z-0" />
        <div className="absolute -start-48 -top-48 w-96 h-96 bg-brand-500/30 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute end-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-dark-900 to-transparent z-0" />
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-black font-bold text-2xl">
            N
          </div>
          <span className="text-2xl font-semibold tracking-wide text-white">Nabrix</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight whitespace-pre-line">
            {t('restaurantIntelligence')}<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-amber-200">{t('elevated')}</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md">
            {t('heroDesc')}
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md space-y-8 glass-card p-8 md:p-10 border border-white/10">
          <div className="text-center md:text-start">
            <h2 className="text-3xl font-bold text-white mb-2">{t('welcomeBack')}</h2>
            <p className="text-white/50">{t('signInDesc')}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-medium text-white/70">{t('emailAddress')}</label>
              <div className="relative">
                <Mail className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input 
                  id="email"
                  type="email" 
                  placeholder="admin@restaurant.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 ps-10 pe-4 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-white/70">{t('password')}</label>
                <a href="#" className="text-xs text-brand-500 hover:text-brand-400 focus:outline-none focus:underline">{t('forgot')}</a>
              </div>
              <div className="relative">
                <Lock className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input 
                  id="password"
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 ps-10 pe-4 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full py-3 px-4 bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg text-white font-medium transition-all flex items-center justify-center gap-2">
              {t('signIn')}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#0a0a0a] text-white/40">{locale === 'en' ? 'Or connect with' : 'أو سجل عبر'}</span>
            </div>
          </div>

          <button 
            onClick={handleOAuth}
            disabled={isSyncing}
            className="w-full py-3 px-4 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-black font-semibold rounded-lg shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSyncing ? (
              <>
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                {t('syncingData')}
              </>
            ) : (
              <>
                {t('connectFoodics')} <ArrowRight className={`w-4 h-4 ${locale === 'ar' ? 'rotate-180' : ''}`} />
              </>
            )}
          </button>
          
          <div className="flex items-center justify-center gap-2 text-xs text-white/40 mt-4">
            <CheckCircle2 className="w-3 h-3 text-green-500" /> {t('secureSsl')}
          </div>
        </div>
      </div>
    </div>
  );
}
