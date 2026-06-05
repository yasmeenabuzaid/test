"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/i18nContext';
import { reportsList, reportPreviewData, reportPreviewColumns } from '@/lib/mockData';
import { 
  FileText, Filter, Calendar, MapPin, ChevronDown, 
  Download, FileSpreadsheet, Eye, Search, CheckSquare
} from 'lucide-react';

export default function ReportsPage() {
  const { t } = useLanguage();
  const [selectedReport, setSelectedReport] = useState(reportsList[0]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1500);
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">{t('reportsCenter')}</h1>
          <p className="text-white/50 text-sm">{t('reportsCenterDesc')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Report List & Filters (Span 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Filters Card */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-500" /> {t('filters')}
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-white/50 mb-1 block">{t('dateRange')}</label>
                <div className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <Calendar className="w-4 h-4 text-white/40" /> {t('last7Days')}
                  </div>
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/50 mb-1 block">{t('branchesMultiSelect')}</label>
                <div className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <MapPin className="w-4 h-4 text-white/40" /> {t('3branchesSelected')}
                  </div>
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/50 mb-1 block">{t('category')}</label>
                <div className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <CheckSquare className="w-4 h-4 text-white/40" /> {t('allCategories')}
                  </div>
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </div>
              </div>
            </div>
          </div>

          {/* Report Library List */}
          <div className="glass-card flex flex-col h-[600px]">
            <div className="p-4 border-b border-white/10">
              <div className="relative">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder={t('searchReports')} 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 ps-9 pe-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {reportsList.map((report) => (
                <div 
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className={`p-3 rounded-lg cursor-pointer transition-all border ${
                    selectedReport.id === report.id 
                      ? 'bg-brand-500/10 border-brand-500/50' 
                      : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className={`text-sm font-medium ${selectedReport.id === report.id ? 'text-brand-500' : 'text-white'}`}>
                      {t(report.title)}
                    </h4>
                    <FileText className={`w-4 h-4 ${selectedReport.id === report.id ? 'text-brand-500' : 'text-white/20'}`} />
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-white/40 uppercase tracking-wider">
                    <span>{t(report.category)}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20"></span>
                    <span>{t(report.frequency)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Preview & Actions (Span 8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Actions & Header */}
          <div className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-500/20 text-brand-500">
                  {t(selectedReport.category)}
                </span>
                <span className="text-xs text-white/40 flex items-center gap-1">
                  {t('lastGenerated')} {t(selectedReport.lastGenerated)}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white">{t(selectedReport.title)}</h2>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold rounded-lg transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-brand-500/20"
              >
                {isGenerating ? (
                  <><div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> {t('generating')}</>
                ) : (
                  <>{t('generateNow')}</>
                )}
              </button>
              
              <div className="h-8 w-px bg-white/10 mx-1"></div>

              <button className="p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg transition-all" title={t('exportPdf')}>
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg transition-all" title={t('exportExcel')}>
                <FileSpreadsheet className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Rich Data Preview */}
          <div className="glass-card flex-1 flex flex-col min-h-[500px] overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
              <Eye className="w-4 h-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-white">{t('dataPreview')}</h3>
              <span className="text-xs text-white/40 ms-2">{t('showingFirst5Rows')}</span>
            </div>
            
            <div className="p-6 flex-1 overflow-x-auto relative">
              {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm z-10">
                  <div className="w-8 h-8 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin mb-4"></div>
                  <p className="text-brand-500 font-medium animate-pulse">{t('processingHugeData')}</p>
                </div>
              ) : null}

              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    {reportPreviewColumns.map((col, idx) => (
                      <th key={idx} className="pb-3 px-4 text-xs font-medium text-brand-500 uppercase tracking-wider whitespace-nowrap">
                        {t(col)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {reportPreviewData.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-white/5 transition-colors">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className={`py-4 px-4 text-sm whitespace-nowrap ${cellIndex === 0 ? 'text-white font-medium' : 'text-white/70'}`}>
                          {t(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {/* Faded row to indicate more data */}
                  <tr className="opacity-40">
                    {reportPreviewColumns.map((_, idx) => (
                      <td key={idx} className="py-4 px-4 text-sm whitespace-nowrap text-white/50">
                        ...
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
              
              <div className="mt-8 p-4 rounded-lg bg-brand-500/5 border border-brand-500/10 flex items-start gap-3">
                <FileText className="w-5 h-5 text-brand-500 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-brand-500 mb-1">Preview Note</h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {t('previewNoteDetail')}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
