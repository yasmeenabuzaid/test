"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/i18nContext';
import { chatHistory } from '@/lib/mockData';
import { 
  Bot, User, Send, Mic, Sparkles, Database, ChevronDown, ChevronUp, Copy, Check
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export default function SmartAssistantPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [showSql, setShowSql] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopySql = (sql) => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-brand-500" /> {t('smartAssistant')}
          </h1>
          <p className="text-white/50 text-sm">{t('smartAssistantDesc')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
        
        {/* Main Chat Area */}
        <div className="lg:col-span-3 flex flex-col glass-card overflow-hidden relative">
          
          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {chatHistory.map((msg) => (
              <div key={msg.id} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ms-auto' : ''}`}>
                {/* Avatar */}
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/20">
                    <Bot className="w-4 h-4 text-black" />
                  </div>
                )}
                
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  {/* Bubble */}
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-brand-500/10 border border-brand-500/20 text-white rounded-tr-sm rtl:rounded-tr-2xl rtl:rounded-tl-sm' 
                      : 'bg-white/5 border border-white/10 text-white/90 rounded-tl-sm rtl:rounded-tl-2xl rtl:rounded-tr-sm'
                  }`}>
                    {t(msg.content)}
                    
                    {/* Assistant specific content: Chart & SQL */}
                    {msg.role === 'assistant' && msg.chartData && (
                      <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Dynamic Chart */}
                        <div className="h-48 w-full min-w-[300px] bg-black/20 rounded-xl p-4 border border-white/5">
                          <h4 className="text-xs font-semibold text-white/60 mb-2 uppercase tracking-wider">{t('topItemsQty')}</h4>
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={msg.chartData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                              <XAxis type="number" hide />
                              <YAxis type="category" dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} width={100} tickFormatter={(val) => t(val)} />
                              <Tooltip 
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                contentStyle={{ backgroundColor: '#121212', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                              />
                              <Bar dataKey="sales" fill="#d4af37" radius={[0, 4, 4, 0]} barSize={20} animationDuration={1500} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        {/* SQL Accordion */}
                        {msg.sql && (
                          <div className="border border-white/10 rounded-xl overflow-hidden bg-black/40">
                            <button 
                              onClick={() => setShowSql(!showSql)}
                              className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-white/5 transition-colors text-xs font-mono text-white/50"
                            >
                              <span className="flex items-center gap-2"><Database className="w-3 h-3" /> {t('showSql')}</span>
                              {showSql ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            {showSql && (
                              <div className="p-4 border-t border-white/10 bg-[#0d0d0d] relative group text-start">
                                <button 
                                  onClick={() => handleCopySql(msg.sql)}
                                  className="absolute top-2 end-2 p-1.5 bg-white/10 hover:bg-white/20 rounded text-white/60 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                </button>
                                <pre className="text-xs text-brand-500 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed" dir="ltr">
                                  {msg.sql}
                                </pre>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-white/30 mt-1 px-1">{msg.time}</span>
                  
                  {/* Suggestions Chips */}
                  {msg.role === 'assistant' && msg.suggestions && (
                    <div className="flex flex-wrap gap-2 mt-4 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300 fill-mode-both">
                      {msg.suggestions.map((sug, idx) => (
                        <button key={idx} className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-brand-500/20 hover:text-brand-500 border border-white/10 text-xs text-white/60 transition-all">
                          {t(sug)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* User Avatar */}
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <User className="w-4 h-4 text-white/80" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
            <div className="relative flex items-center">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('askQuestion')} 
                className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 ps-4 pe-24 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all shadow-inner"
                dir="auto"
              />
              <div className="absolute end-2 flex items-center gap-1">
                <button className="p-2 text-white/40 hover:text-brand-500 transition-colors rounded-full hover:bg-brand-500/10">
                  <Mic className="w-5 h-5" />
                </button>
                <button className="p-2 bg-brand-500 hover:bg-brand-400 text-black transition-all rounded-full shadow-lg shadow-brand-500/20">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:flex flex-col glass-card p-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">{t('recentChats')}</h3>
          <div className="space-y-2 flex-1 overflow-y-auto">
            <div className="p-3 rounded-lg bg-brand-500/10 border border-brand-500/20 cursor-pointer">
              <p className="text-sm text-brand-500 font-medium truncate">{t('ramadanTopItems')}</p>
              <p className="text-xs text-white/40 mt-1">{t('today1024')}</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 border border-transparent cursor-pointer transition-colors">
              <p className="text-sm text-white/80 truncate">{t('mallBranchVsDowntown')}</p>
              <p className="text-xs text-white/40 mt-1">{t('yesterday415')}</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 border border-transparent cursor-pointer transition-colors">
              <p className="text-sm text-white/80 truncate">{t('topProductsProfitability')}</p>
              <p className="text-xs text-white/40 mt-1">{t('oct12200')}</p>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
