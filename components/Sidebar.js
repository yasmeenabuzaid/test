"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/i18nContext';
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Bot, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  Settings 
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { name: t('dashboard'), href: '/', icon: LayoutDashboard },
    { name: t('salesAnalytics'), href: '/analytics', icon: BarChart3 },
    { name: t('reportsCenter'), href: '/reports', icon: FileText },
    { name: t('smartAssistant'), href: '/assistant', icon: Bot },
    { name: t('predictiveForecasting'), href: '/forecasting', icon: TrendingUp },
    { name: t('anomaliesAlerts'), href: '/alerts', icon: AlertTriangle },
    { name: t('dataHealth'), href: '/health', icon: Activity },
    { name: t('administration'), href: '/admin', icon: Settings },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-e border-white/5 glass-panel hidden md:flex flex-col h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-black font-bold text-xl">
            N
          </div>
          <span className="text-xl font-semibold tracking-wide text-white">Nabrix</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <div className="text-xs font-medium text-white/40 uppercase tracking-wider mb-4 px-2">{t('menu')}</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-white/10 text-brand-500 font-medium" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon size={20} className={cn("transition-colors", isActive ? "text-brand-500" : "text-white/40 group-hover:text-white/80")} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
            <span className="text-sm font-medium text-white">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">John Doe</div>
            <div className="text-xs text-white/40 truncate">Admin • All Branches</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
