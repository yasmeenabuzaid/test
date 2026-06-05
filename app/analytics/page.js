"use client";
import React from 'react';
import Layout from '@/components/Layout';
import DataGrid from '@/components/DataGrid';
import { useLanguage } from '@/lib/i18nContext';
import { 
  hourlySalesData, 
  menuEngineeringData, 
  productPerformanceList,
  basketAnalysis
} from '@/lib/mockData';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ZAxis, Cell
} from 'recharts';
import { Calendar, Filter, ChevronDown, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const COLORS = ['#d4af37', '#b5952f', '#8c7322', '#6e5a1b', '#4d3f13'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#121212] border border-white/10 p-3 rounded-lg shadow-xl text-start" dir="auto">
        <p className="text-white/70 text-xs mb-1">{label}</p>
        {payload.map((p, idx) => (
          <p key={idx} className="font-semibold text-sm" style={{ color: p.color || p.fill }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ScatterTooltip = ({ active, payload, t }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#121212] border border-white/10 p-3 rounded-lg shadow-xl text-start" dir="auto">
        <p className="text-white font-medium mb-1">{t(data.name)}</p>
        <p className="text-white/60 text-xs">{t('popularity')}: <span className="text-white">{data.popularity}%</span></p>
        <p className="text-white/60 text-xs">{t('profitability')}: <span className="text-brand-500">{data.profitability}%</span></p>
        <div className="mt-2 inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/80">
          {t(data.type)}
        </div>
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const { t, locale } = useLanguage();
  
  const productColumns = [t('colItemId'), t('colName'), t('colCategory'), t('colSalesQty'), t('colRevenue'), t('colGrowth'), t('colStatus')];
  const formattedProductData = productPerformanceList.map(p => ({
    id: p.id,
    name: t(p.name),
    category: <span className="text-white/50">{t(p.category)}</span>,
    sales: p.sales,
    revenue: `$${p.revenue.toLocaleString()}`,
    growth: {
      render: () => (
        <span className={`flex items-center gap-1 ${p.growth.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
          {p.growth.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {p.growth}
        </span>
      )
    },
    status: {
      render: () => (
        <span className={`px-2 py-1 rounded text-xs font-medium 
          ${p.status === 'trending' ? 'bg-brand-500/20 text-brand-500' : 
            p.status === 'stable' ? 'bg-blue-500/20 text-blue-400' : 
            'bg-red-500/20 text-red-400'}`}>
          {t(p.status)}
        </span>
      )
    }
  }));

  const basketColumns = [t('colRuleId'), t('colPrimaryItem'), t('colFrequentlyBought'), t('colFrequency'), t('colConfidence')];
  const formattedBasketData = basketAnalysis.map(b => ({
    id: <span className="text-white/40 text-xs font-mono">{b.id}</span>,
    primary: <span className="font-medium text-white">{t(b.primary)}</span>,
    paired: <span className="text-white/80">{t(b.paired)}</span>,
    frequency: b.frequency,
    confidence: {
      render: () => (
        <span className={`px-2 py-1 rounded text-xs font-medium 
          ${b.confidence === 'high' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
          {t(b.confidence)}
        </span>
      )
    }
  }));

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">{t('salesAnalytics')}</h1>
          <p className="text-white/50 text-sm">{t('salesAnalyticsDesc')}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors">
            <Calendar className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/80">{t('thisWeek')}</span>
            <ChevronDown className="w-4 h-4 text-white/60" />
          </div>
          <button className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2 text-brand-500 hover:bg-brand-500/10 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">{t('export')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Hourly Sales Heatmap (Bar representation) */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">{t('hourlySalesHeatmap')}</h3>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlySalesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="Sat" name={t('saturday')} stackId="a" fill="#d4af37" animationDuration={1500} />
                <Bar dataKey="Fri" name={t('friday')} stackId="a" fill="#8c7322" animationDuration={1500} />
                <Bar dataKey="Sun" name={t('sunday')} stackId="a" fill="#4d3f13" animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Menu Engineering Matrix */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">{t('menuEngineeringMatrix')}</h3>
            <div className="text-xs text-white/40 flex gap-3">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-brand-500 rounded-full"></div> {t('star')}</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full"></div> {t('puzzle')}</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full"></div> {t('plowhorse')}</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full"></div> {t('dog')}</span>
            </div>
          </div>
          <div className="h-80 w-full relative" dir="ltr">
            {/* Quadrant Lines */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-8">
              <div className="w-full h-px bg-white/10 absolute top-1/2 -translate-y-1/2"></div>
              <div className="h-full w-px bg-white/10 absolute start-1/2 -translate-x-1/2"></div>
              <span className="absolute top-2 right-2 text-[10px] text-white/20 uppercase tracking-widest font-bold">{t('stars')}</span>
              <span className="absolute top-2 left-2 text-[10px] text-white/20 uppercase tracking-widest font-bold">{t('puzzles')}</span>
              <span className="absolute bottom-2 right-2 text-[10px] text-white/20 uppercase tracking-widest font-bold">{t('plowhorses')}</span>
              <span className="absolute bottom-2 left-2 text-[10px] text-white/20 uppercase tracking-widest font-bold">{t('dogs')}</span>
            </div>
            
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                <XAxis type="number" dataKey="popularity" name={t('popularity')} stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <YAxis type="number" dataKey="profitability" name={t('profitability')} stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <ZAxis type="category" dataKey="name" name="Item" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<ScatterTooltip t={t} />} />
                <Scatter name="Menu Items" data={menuEngineeringData} animationDuration={1500}>
                  {menuEngineeringData.map((entry, index) => {
                    let color = '#d4af37'; // Star
                    if (entry.type === 'puzzle') color = '#3b82f6';
                    if (entry.type === 'plowhorse') color = '#22c55e';
                    if (entry.type === 'dog') color = '#ef4444';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Product Performance Grid */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">{t('productPerformance')}</h3>
          <DataGrid columns={productColumns} data={formattedProductData} />
        </div>

        {/* Basket Analysis */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">{t('basketAnalysis')}</h3>
          <DataGrid columns={basketColumns} data={formattedBasketData} />
        </div>
      </div>

    </Layout>
  );
}
