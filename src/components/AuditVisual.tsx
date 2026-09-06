import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, AlertTriangle, FileText, Database, Layers, ArrowRight, Eye } from 'lucide-react';

interface AuditLineItem {
  id: string;
  statement: 'Balance Sheet' | 'P&L';
  code: string;
  item: string;
  figure: string;
  variance: string;
  tick: string;
  tickMeaning: string;
  risk: 'Low' | 'Medium' | 'High';
  assertion: string;
  procedureRef: string;
  testNote: string;
}

export const AuditVisual: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>('line-1');
  const [selectedTab, setSelectedTab] = useState<'all' | 'P&L' | 'Balance Sheet'>('all');

  const lineItems: AuditLineItem[] = [
    {
      id: 'line-1',
      statement: 'P&L',
      code: 'PL-101',
      item: 'Revenue from Operations',
      figure: '₹ 9,100.00 L',
      variance: '+16.7%',
      tick: '✓ ⟁',
      tickMeaning: 'Vouched to GST E-way bills & customer acceptance',
      risk: 'High',
      assertion: 'Occurrence & Cut-Off',
      procedureRef: 'SA 500 / SA 240',
      testNote: 'Sampled 45 invoices surrounding 31st March; verified dispatch log & customer confirmation with 0 cut-off mismatch.',
    },
    {
      id: 'line-2',
      statement: 'Balance Sheet',
      code: 'BS-204',
      item: 'Property, Plant & Equipment',
      figure: '₹ 5,840.50 L',
      variance: '+8.2%',
      tick: '✓ ⌗',
      tickMeaning: 'Physical count verified & recomputed depreciation',
      risk: 'Low',
      assertion: 'Existence & Valuation',
      procedureRef: 'CARO Cl. 1 / Schedule II',
      testNote: 'Reconciled PPE register with physical verification reports; verified title deeds in company name without encumbrances.',
    },
    {
      id: 'line-3',
      statement: 'Balance Sheet',
      code: 'BS-310',
      item: 'Inventory (Valued at Lower of Cost & NRV)',
      figure: '₹ 2,340.80 L',
      variance: '-3.4%',
      tick: '⟁ ⌗',
      tickMeaning: 'Attended physical count; tested NRV realization',
      risk: 'Medium',
      assertion: 'Completeness & Valuation',
      procedureRef: 'CARO Cl. 2 / AS 2',
      testNote: 'Reconciled quarterly statements submitted to working capital bankers against general ledger without material discrepancy.',
    },
    {
      id: 'line-4',
      statement: 'Balance Sheet',
      code: 'BS-420',
      item: 'Trade Receivables (Ageing < 6 Mo)',
      figure: '₹ 1,790.20 L',
      variance: '+5.1%',
      tick: '✓ Ø',
      tickMeaning: 'External balance confirmation circularized (SA 505)',
      risk: 'Medium',
      assertion: 'Rights & Existence',
      procedureRef: 'SA 505 / Schedule III',
      testNote: '82% coverage circularized via positive external confirmations; unconfirmed balances tested via subsequent receipts.',
    },
  ];

  const filteredItems = selectedTab === 'all' ? lineItems : lineItems.filter((i) => i.statement === selectedTab);
  const currentDetail = lineItems.find((i) => i.id === activeItem) || lineItems[0];

  return (
    <div
      id="hero-audit-visual"
      className="w-full bg-[#0D1527] text-slate-100 rounded-sm border border-slate-700/80 shadow-2xl p-4 sm:p-5 font-sans relative overflow-hidden"
    >
      {/* Subtle Financial Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

      {/* Header bar: Terminal style */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 relative z-10">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-slate-300 flex items-center gap-1.5 ml-1 sm:ml-2 truncate">
            <Database className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            AUDIT_INTELLIGENCE // WORKING_PAPER
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-blue-950/80 text-blue-300 border border-blue-800/80">
            SA 500 COMPLIANT
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> DEMO ENGINE
          </span>
        </div>
      </div>

      {/* Materiality Banner */}
      <div className="my-3 py-2 px-3 rounded-xs bg-[#131D33] border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 relative z-10">
        <div className="flex items-center gap-2 text-slate-300 flex-wrap">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-semibold">
            Overall Materiality (OM):
          </span>
          <span className="font-mono font-bold text-amber-400">₹ 68.25 L</span>
          <span className="text-slate-500 text-[11px]">(0.75% of Turnover)</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono flex-wrap">
          <span>Performance Mat: <strong className="text-slate-200">₹ 51.18 L</strong></span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span>Trivial Threshold: <strong className="text-slate-200">₹ 3.41 L</strong></span>
        </div>
      </div>

      {/* Statement Switcher */}
      <div className="flex flex-wrap items-center gap-1 mb-3 text-xs relative z-10">
        <span className="text-[11px] text-slate-400 font-mono mr-2">Scope:</span>
        {(['all', 'Balance Sheet', 'P&L'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-2.5 py-1 rounded-xs font-mono text-[11px] transition-all cursor-pointer ${
              selectedTab === tab
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            {tab === 'all' ? 'All Statements' : tab}
          </button>
        ))}
      </div>

      {/* Table grid of working paper line items */}
      <div className="space-y-2 relative z-10">
        {filteredItems.map((item) => {
          const isSelected = item.id === activeItem;
          return (
            <div
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`p-2.5 rounded-xs border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#18243E] border-blue-500 shadow-md ring-1 ring-blue-500/40'
                  : 'bg-[#111A2E]/70 border-slate-800/80 hover:bg-[#152037] hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-xs bg-slate-800 text-slate-300 shrink-0">
                    {item.code}
                  </span>
                  <p className="text-xs font-semibold text-slate-100 truncate">{item.item}</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 shrink-0 flex-wrap sm:flex-nowrap">
                  <span className="text-xs font-mono font-bold text-slate-200">{item.figure}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-xs font-bold ${
                      item.risk === 'High'
                        ? 'bg-rose-950/70 text-rose-300 border border-rose-800/60'
                        : item.risk === 'Medium'
                        ? 'bg-amber-950/70 text-amber-300 border border-amber-800/60'
                        : 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/60'
                    }`}
                  >
                    {item.risk} Risk
                  </span>
                  <span
                    className="text-xs font-mono font-bold text-blue-400 bg-blue-950/60 px-1.5 py-0.5 rounded-xs border border-blue-900/60"
                    title={item.tickMeaning}
                  >
                    {item.tick}
                  </span>
                </div>
              </div>

              {isSelected && (
                <div className="mt-2.5 pt-2 border-t border-slate-700/60 text-[11px] grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-300 animate-in fade-in duration-150">
                  <div>
                    <span className="text-slate-400 font-mono text-[10px] block">Assertion:</span>
                    <span className="font-semibold text-blue-300">{item.assertion}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono text-[10px] block">Audit Ref:</span>
                    <span className="font-semibold text-amber-300">{item.procedureRef}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono text-[10px] block">Verification Status:</span>
                    <span className="font-semibold text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Substantive Test Clear
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Procedure Detail Panel */}
      <div className="mt-3 p-3 rounded-xs bg-[#0F182A] border border-blue-900/40 text-xs text-slate-300 relative z-10">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-1.5 border-b border-slate-800">
          <span className="flex items-center gap-1.5 text-blue-300 font-semibold">
            <Eye className="w-3.5 h-3.5" /> AUDIT AUDIT TRAIL LOG
          </span>
          <span>SA 230 DOCUMENTATION</span>
        </div>
        <p className="mt-1.5 text-slate-200 text-[11px] leading-relaxed">
          <strong className="text-blue-400 font-mono">[{currentDetail.code}]</strong> {currentDetail.testNote}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-400">
          <span className="flex items-center gap-1">
            <span className="text-blue-400">✓</span> Cast & Agree to Ledger
          </span>
          <span className="flex items-center gap-1">
            <span className="text-blue-400">⟁</span> Vouched to External Invoices / Shipping
          </span>
          <span className="flex items-center gap-1">
            <span className="text-blue-400">⌗</span> Recomputed Schedule
          </span>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="mt-2.5 text-center text-[10px] font-mono text-slate-300 dark:text-slate-400">
        * Illustrative / Educational Demonstration — No Client Data. Built to demonstrate audit testing principles.
      </div>
    </div>
  );
};
