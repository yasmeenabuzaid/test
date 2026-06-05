"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import DataGrid from '@/components/DataGrid';
import { useLanguage } from '@/lib/i18nContext';
import { anomaliesList, actionInsights } from '@/lib/mockData';
import { AlertTriangle, CheckCircle, Clock, Zap, ShieldAlert, ArrowRight } from 'lucide-react';

export default function AlertsPage() {
  const { t, locale } = useLanguage();
  const [anomalies, setAnomalies] = useState(anomaliesList);
  const [resolving, setResolving] = useState(null);

  const handleResolve = (id) => {
    setResolving(id);
    setTimeout(() => {
      setAnomalies(anomalies.filter(a => a.id !== id));
      setResolving(null);
    }, 600);
  };

  const anomalyColumns = [t('colAnomalyId'), t('colMetric'), t('colBranch'), t('colExpectedVsActual'), t('colSeverity'), t('colDetected'), t('colAction')];
  const formattedAnomalies = anomalies.map(a => ({
    id: <span className="text-white/40 text-xs font-mono">{a.id}</span>,
    metric: <span className="font-medium text-white">{t(a.metric)}</span>,
    branch: <span className="text-white/70">{t(a.branch)}</span>,
    expectedVsActual: (
      <div className="flex items-center gap-2">
        <span className="text-white/40 text-xs line-through">{a.expected}</span>
        <span className="text-brand-500 font-bold">{a.actual}</span>
      </div>
    ),
    severity: {
      render: () => (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider
          ${a.severity === 'P1' ? 'bg-red-500/20 text-red-500 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 
            a.severity === 'P2' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 
            'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'}`}>
          {a.severity} {t('critical')}
        </span>
      )
    },
    detected: <span className="text-white/50 text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> {t(a.time)}</span>,
    action: {
      render: () => (
        <button 
          onClick={() => handleResolve(a.id)}
          disabled={resolving === a.id}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
            ${resolving === a.id ? 'bg-green-500/20 text-green-400 opacity-50 cursor-not-allowed' : 'bg-white/5 hover:bg-green-500/20 text-white/70 hover:text-green-400 border border-white/10 hover:border-green-500/30'}`}
        >
          {resolving === a.id ? (
            <><div className="w-3 h-3 border-2 border-green-400/20 border-t-green-400 rounded-full animate-spin"></div> {t('resolving')}</>
          ) : (
            <><CheckCircle className="w-3 h-3" /> {t('acknowledge')}</>
          )}
        </button>
      )
    }
  }));

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-red-500" /> {t('anomaliesAlerts')}
          </h1>
          <p className="text-white/50 text-sm">{t('anomaliesDesc')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {actionInsights.map(insight => (
          <div key={insight.id} className="glass-card p-6 border-t-2 border-t-brand-500 relative overflow-hidden group">
            <div className="absolute -end-4 -top-4 w-24 h-24 bg-brand-500/10 rounded-full blur-xl group-hover:bg-brand-500/20 transition-colors"></div>
            <div className="flex items-center gap-2 mb-3 relative z-10">
              <Zap className="w-5 h-5 text-brand-500" />
              <h3 className="text-lg font-bold text-white">{t(insight.title)}</h3>
            </div>
            <p className="text-white/60 text-sm mb-6 leading-relaxed relative z-10">
              {t(insight.description)}
            </p>
            <button className={`flex items-center gap-2 text-brand-500 text-sm font-semibold hover:text-brand-400 transition-colors relative z-10 group-hover:${locale === 'ar' ? '-translate-x-1' : 'translate-x-1'} duration-300`}>
              {t(insight.action)} <ArrowRight className={`w-4 h-4 ${locale === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" /> {t('activeAnomalies')}
          </h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold cursor-pointer hover:bg-red-500/20 transition-colors">P1 (1)</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-bold cursor-pointer hover:bg-white/10 transition-colors">P2 (1)</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-bold cursor-pointer hover:bg-white/10 transition-colors">P3 (1)</span>
          </div>
        </div>
        
        {anomalies.length > 0 ? (
          <div className="transition-all duration-500">
            <DataGrid 
              columns={anomalyColumns} 
              data={formattedAnomalies} 
            />
          </div>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-1000">
            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.1)]">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{t('allClear')}</h3>
            <p className="text-white/50">{t('noActiveAnomalies')}</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
