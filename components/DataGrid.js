"use client";
import React from 'react';
import { ChevronDown, MoreHorizontal } from 'lucide-react';

export default function DataGrid({ columns, data, className = "" }) {
  return (
    <div className={`overflow-x-auto ${className}`} role="region" aria-label="Data table region" tabIndex={0}>
      <table className="w-full text-start border-collapse" role="table">
        <thead>
          <tr className="border-b border-white/10" role="row">
            {columns.map((col, idx) => (
              <th key={idx} role="columnheader" aria-sort="none" className="pb-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">
                <button className="flex items-center gap-1 w-full text-start hover:text-white/60 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-500 rounded p-1 -ms-1">
                  {col}
                  <ChevronDown className="w-3 h-3" />
                </button>
              </th>
            ))}
            <th className="pb-3 px-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5" role="rowgroup">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} role="row" className="group hover:bg-white/5 transition-colors">
              {Object.values(row).map((cell, cellIndex) => (
                <td key={cellIndex} role="cell" className="py-4 px-4 text-sm text-white/80">
                  {typeof cell === 'object' && cell.render ? cell.render() : cell}
                </td>
              ))}
              <td role="cell" className="py-4 px-4 text-end">
                <button aria-label="More actions" className="text-white/40 hover:text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all focus:outline-none focus:ring-1 focus:ring-brand-500 rounded p-1">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
