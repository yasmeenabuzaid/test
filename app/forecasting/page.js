"use client";
import React from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/i18nContext';
import { forecastingData } from '@/lib/mockData';
import { 
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { TrendingUp, Target, AlertCircle, Info } from 'lucide-react';

const ForecastTooltip = ({ active, payload, label, t }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#121212] border border-white/10 p-3 rounded-lg shadow-xl min-w-[180px]">
        <p className="text-white/70 text-xs mb-2 font-medium border-b border-white/10 pb-1 flex justify-between">
          {label}
          {data.event && <span className="text-brand-500 text-[10px] uppercase tracking-widest">{t(data.event)}</span>}
        </p>
        
        {data.actual && (
          <div className="flex justify-between items-center mb-1">
            <span className="text-white/60 text-xs flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white"></div> {t('actualSales')}:
            </span>
            <span className="text-white font-semibold">{data.actual.toLocaleString()}</span>
          </div>
        )}
        
        {data.forecast && (
          <>
            <div className="flex justify-between items-center mb-1">
              <span className="text-white/60 text-xs flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-brand-500 border border-brand-500 border-dashed"></div> {t('forecast')}:
              </span>
              <span className="text-brand-500 font-semibold">{data.forecast.toLocaleString()}</span>
            </div>
            <div className="mt-2 pt-1 border-t border-white/5 flex justify-between items-center text-[10px]">
              <span className="text-white/40">{t('confidenceInterval')}:</span>
              <span className="text-white/60">{data.lower.toLocaleString()} - {data.upper.toLocaleString()}</span>
            </div>
          </>
        )}
      </div>
    );
  }
  return null;
};

export default function ForecastingPage() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">{t('predictiveForecasting')}</h1>
          <p className="text-white/50 text-sm">{t('predictiveForecastingDesc')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        {/* Stat Cards */}
        <div className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-sm font-medium">{t('modelAccuracy')}</span>
            <Info className="w-3 h-3 ms-auto text-white/30 hover:text-white transition-colors cursor-help" />
          </div>
          <h3 className="text-4xl font-bold text-white mb-2">94.2%</h3>
          <span className="text-green-400 text-xs font-medium bg-green-400/10 px-2 py-0.5 rounded inline-flex w-max">
            {t('highlyAccurate')}
          </span>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">{t('projectedVolume')}</span>
          </div>
          <h3 className="text-4xl font-bold text-brand-500 mb-2">35,050</h3>
          <span className="text-brand-500 text-xs font-medium bg-brand-500/10 px-2 py-0.5 rounded inline-flex w-max items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.5% vs Last Week
          </span>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center lg:col-span-2 relative overflow-hidden">
          <div className="absolute end-0 top-0 w-32 h-32 bg-brand-500/10 blur-3xl rounded-full"></div>
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-brand-500" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">{t('aiInsightPromo')}</h4>
              <p className="text-white/60 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t('aiInsightPromoDesc') }}></p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="glass-card p-6 min-h-[500px] flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold text-white">{t('salesProjection')}</h3>
          
          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-3 h-0.5 bg-white"></div> {t('actualSales')}
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-3 h-0.5 bg-brand-500 border-t border-brand-500 border-dashed"></div> {t('forecast')}
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-3 h-3 bg-brand-500/20 rounded-sm"></div> {t('confidenceInterval')}
            </div>
          </div>
        </div>

        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastingData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
              <defs>
                <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => val.toLocaleString()} />
              <Tooltip content={<ForecastTooltip t={t} />} />
              
              {/* Context Overlay Lines */}
              <ReferenceLine x="Oct 7" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" label={{ position: 'top', value: t('nationalHoliday'), fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} />
              <ReferenceLine x="Oct 11" stroke="#d4af37" strokeOpacity={0.5} strokeDasharray="3 3" label={{ position: 'top', value: t('weekendPromo'), fill: '#d4af37', fontSize: 10 }} />
              <ReferenceLine x="Oct 8" stroke="rgba(255,255,255,0.1)" strokeWidth={2} label={{ position: 'insideBottomLeft', value: t('today'), fill: 'rgba(255,255,255,0.4)', fontSize: 10, dy: -10 }} />

              {/* Confidence Interval Area */}
              <Area 
                type="monotone" 
                dataKey="upper" 
                stroke="none" 
                fill="url(#colorConfidence)" 
                isAnimationActive={true}
                animationDuration={2000}
              />
              <Area 
                type="monotone" 
                dataKey="lower" 
                stroke="none" 
                fill="#050505" /* Cover the bottom part of upper to create a range band */
                isAnimationActive={false}
              />

              {/* Forecast Line */}
              <Line 
                type="monotone" 
                dataKey="forecast" 
                stroke="#d4af37" 
                strokeWidth={2} 
                strokeDasharray="5 5" 
                dot={{ r: 3, fill: '#0a0a0a', stroke: '#d4af37', strokeWidth: 2 }} 
                activeDot={{ r: 6, fill: '#d4af37', stroke: '#fff' }}
                isAnimationActive={true}
                animationDuration={2000}
              />
              
              {/* Actual Line */}
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#ffffff" 
                strokeWidth={2} 
                dot={{ r: 3, fill: '#0a0a0a', stroke: '#fff', strokeWidth: 2 }} 
                activeDot={{ r: 6, fill: '#fff', stroke: '#d4af37' }}
                isAnimationActive={true}
                animationDuration={1500}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  );
}
