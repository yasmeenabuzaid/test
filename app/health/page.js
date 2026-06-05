"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/i18nContext';
import { healthStatus, healthLogs } from '@/lib/mockData';
import { Activity, RefreshCw, Server, AlertCircle, CheckCircle2, Terminal } from 'lucide-react';

export default function HealthPage() {
  const { t } = useLanguage();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleResync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 3000);
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Activity className="w-8 h-8 text-brand-500" /> {t('dataHealth')}
          </h1>
          <p className="text-white/50 text-sm">{t('dataHealthDesc')}</p>
        </div>
        
        <button 
          onClick={handleResync}
          disabled={isSyncing}
          className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold rounded-lg transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-brand-500/20"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? t('forceSyncing') : t('resyncData')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {healthStatus.map((status, idx) => (
          <div key={idx} className="glass-card p-6 border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-white">
                <Server className="w-5 h-5 text-white/50" />
                <h3 className="font-bold">{t(status.branch)}</h3>
              </div>
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
                ${status.status === 'healthy' ? 'bg-green-500/20 text-green-400' : 
                  status.status === 'syncing' ? 'bg-blue-500/20 text-blue-400 animate-pulse' : 
                  'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {status.status === 'healthy' && <CheckCircle2 className="w-3 h-3" />}
                {status.status === 'syncing' && <RefreshCw className="w-3 h-3 animate-spin" />}
                {status.status === 'disconnected' && <AlertCircle className="w-3 h-3" />}
                {t(status.status)}
              </span>
            </div>
            
            <div className="space-y-2 mt-6">
              <div className="flex justify-between text-xs">
                <span className="text-white/40">{t('integration')}</span>
                <span className="text-white/80 font-medium">{status.integration}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">{t('uptime30d')}</span>
                <span className={`font-medium ${status.uptime.startsWith('99') ? 'text-green-400' : 'text-red-400'}`}>
                  {status.uptime}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">{t('lastSync')}</span>
                <span className="text-white/80">{t(status.lastSync)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Terminal Log Viewer */}
      <div className="glass-card flex flex-col h-[400px] border border-white/10 overflow-hidden">
        <div className="bg-[#0a0a0a] px-4 py-3 border-b border-white/10 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-white/40" />
          <h3 className="text-xs font-mono text-white/60 uppercase tracking-wider">{t('ingestionLogs')}</h3>
          <div className="ms-auto flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
          </div>
        </div>
        <div className="flex-1 bg-[#050505] p-4 font-mono text-xs overflow-y-auto space-y-1.5 relative text-start" dir="ltr">
          <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-brand-500/20 to-transparent"></div>
          {healthLogs.map((log, idx) => (
            <div key={idx} className={`ps-2 ${
              log.includes('ERROR') ? 'text-red-400 bg-red-500/5 py-0.5' : 
              log.includes('WARN') ? 'text-yellow-400' : 
              'text-white/60'
            }`}>
              {log}
            </div>
          ))}
          {isSyncing && (
            <div className="ps-2 text-blue-400 animate-pulse">
              {t('forceSyncingAll')}
            </div>
          )}
          <div className="ps-2 text-brand-500 mt-2 flex items-center gap-2">
            <span className="animate-pulse">_</span>
          </div>
        </div>
      </div>
    </Layout>
  );
}
