"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/i18nContext';
import { 
  kpiData, 
  topProducts, 
  channelMix, 
  salesTrend, 
  activeAlerts 
} from '@/lib/mockData';
import { 
  TrendingUp, 
  TrendingDown, 
  Filter, 
  Download, 
  Calendar, 
  ChevronDown, 
  AlertTriangle 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#d4af37', '#b5952f', '#8c7322', '#6e5a1b', '#4d3f13'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#121212] border border-white/10 p-3 rounded-lg shadow-xl">
        <p className="text-white/70 text-xs mb-1">{label}</p>
        <p className="text-brand-500 font-semibold">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">{t('overview')}</h1>
          <p className="text-white/50 text-sm">{t('overviewDesc')}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors">
            <Calendar className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/80">{t('today')}</span>
            <ChevronDown className="w-4 h-4 text-white/60" />
          </div>
          <div className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/80">{t('allBranches')}</span>
            <ChevronDown className="w-4 h-4 text-white/60" />
          </div>
          <button className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2 text-brand-500 hover:bg-brand-500/10 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">{t('export')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Content (Left 3 Columns) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 relative overflow-hidden group">
              <div className="absolute top-0 end-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <TrendingUp className="w-16 h-16 text-brand-500" />
              </div>
              <p className="text-white/50 text-sm font-medium mb-1">{t('totalSales')}</p>
              <h3 className="text-3xl font-bold text-white mb-4">{kpiData.totalSales.value}</h3>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-400 flex items-center gap-1 bg-green-400/10 px-2 py-0.5 rounded text-xs font-medium">
                  <TrendingUp className="w-3 h-3" /> {kpiData.totalSales.trend}
                </span>
                <span className="text-white/40 text-xs">{t('vsLastPeriod')}</span>
              </div>
            </div>

            <div className="glass-card p-6 relative overflow-hidden group">
              <p className="text-white/50 text-sm font-medium mb-1">{t('orderCount')}</p>
              <h3 className="text-3xl font-bold text-white mb-4">{kpiData.orderCount.value}</h3>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-400 flex items-center gap-1 bg-green-400/10 px-2 py-0.5 rounded text-xs font-medium">
                  <TrendingUp className="w-3 h-3" /> {kpiData.orderCount.trend}
                </span>
                <span className="text-white/40 text-xs">{t('vsLastPeriod')}</span>
              </div>
            </div>

            <div className="glass-card p-6 relative overflow-hidden group">
              <p className="text-white/50 text-sm font-medium mb-1">{t('atv')}</p>
              <h3 className="text-3xl font-bold text-white mb-4">{kpiData.atv.value}</h3>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-red-400 flex items-center gap-1 bg-red-400/10 px-2 py-0.5 rounded text-xs font-medium">
                  <TrendingDown className="w-3 h-3" /> {kpiData.atv.trend}
                </span>
                <span className="text-white/40 text-xs">{t('vsLastPeriod')}</span>
              </div>
            </div>
          </div>

          {/* Sales Trend Chart */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">{t('salesTrend')}</h3>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-white/60">
                  <span className="w-2 h-2 rounded-full bg-brand-500"></span> {t('actual')}
                </div>
                <div className="flex items-center gap-1.5 text-white/40">
                  <span className="w-2 h-2 rounded-full bg-white/20 border border-white/30 border-dashed"></span> {t('forecast')}
                </div>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="sales" stroke="#d4af37" strokeWidth={3} dot={{ fill: '#d4af37', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#fff', stroke: '#d4af37' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Products */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-white mb-6">{t('topProducts')}</h3>
              <div className="space-y-4">
                {topProducts.map((product, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-white/40 text-sm font-medium w-4">{idx + 1}</span>
                      <div>
                        <p className="text-white font-medium text-sm">{t(product.name)}</p>
                        <p className="text-white/40 text-xs">{product.sales} {t('units')}</p>
                      </div>
                    </div>
                    <span className="text-white font-semibold text-sm">${product.revenue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Channel Mix */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-white mb-6">{t('channelMix')}</h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={channelMix}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {channelMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-4">
                {channelMix.map((entry, index) => (
                  <div key={index} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    <span className="text-white/60 text-xs">{t(entry.name)} ({entry.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel (Right Column) */}
        <div className="space-y-6">
          <div className="glass-card p-6 h-full border-t-4 border-t-red-500/50">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="text-lg font-bold text-white">{t('smartAlerts')}</h3>
              <span className="ms-auto bg-red-500/10 text-red-400 text-xs font-bold px-2 py-0.5 rounded-full">{activeAlerts.length}</span>
            </div>
            
            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider
                        ${alert.severity === 'P1' ? 'bg-red-500/20 text-red-400' : 
                          alert.severity === 'P2' ? 'bg-orange-500/20 text-orange-400' : 
                          'bg-blue-500/20 text-blue-400'}`}
                      >
                        {alert.severity}
                      </span>
                      <span className="text-white/40 text-xs">{t(alert.time)}</span>
                    </div>
                  </div>
                  <h4 className="text-white font-medium text-sm mb-1">{t(alert.title)}</h4>
                  <p className="text-white/50 text-xs leading-relaxed">{t(alert.description)}</p>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2 border border-white/10 rounded-lg text-white/60 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors">
              {t('viewAllAnomalies')}
            </button>
          </div>
        </div>
        
      </div>
    </Layout>
  );
}
