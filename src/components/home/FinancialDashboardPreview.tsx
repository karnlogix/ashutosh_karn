import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { CheckCircle2, CalendarClock, FileText } from 'lucide-react';
import { HERO_DEMO_CHART_DATA, HERO_DEMO_COMPLIANCE_ITEMS } from '../../data/homeData';

export function FinancialDashboardPreview() {
  const [periodMode, setPeriodMode] = useState<'quarterly' | 'monthly'>('quarterly');
  const chartData =
    periodMode === 'quarterly'
      ? HERO_DEMO_CHART_DATA.quarterly
      : HERO_DEMO_CHART_DATA.monthly;

  const totals =
    periodMode === 'quarterly'
      ? { revenue: '₹92.7L', expenses: '₹53.8L', margin: '₹38.9L', periodLabel: 'FY 25–26' }
      : { revenue: '₹52.7L', expenses: '₹29.4L', margin: '₹23.3L', periodLabel: 'H2 FY 25–26' };

  return (
    <div className="w-full max-w-full min-w-0 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(16,28,53,0.06)]">
      {/* Top Executive Frame Header */}
      <div className="bg-[#101C35] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-white">
            Financial &amp; Compliance Overview
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">
            Illustrative Sample View (Demo Data · INR Lakhs)
          </p>
        </div>

        {/* Interactive period segmented control */}
        <div
          role="group"
          aria-label="Sample period view"
          className="inline-flex items-center p-0.5 bg-white/10 rounded-md"
        >
          <button
            type="button"
            onClick={() => setPeriodMode('quarterly')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
              periodMode === 'quarterly'
                ? 'bg-white text-[#101C35]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Quarterly
          </button>
          <button
            type="button"
            onClick={() => setPeriodMode('monthly')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
              periodMode === 'monthly'
                ? 'bg-white text-[#101C35]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* KPI Summary Strip — Hairline separated, zero nested cards */}
      <div className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200 bg-[#F7F9FC]">
        <div className="px-4 py-3.5 min-w-0">
          <p className="text-[11px] font-medium text-slate-500 truncate">Sample Revenue</p>
          <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#101C35] mt-0.5">
            {totals.revenue}
          </p>
        </div>
        <div className="px-4 py-3.5 min-w-0">
          <p className="text-[11px] font-medium text-slate-500 truncate">Sample Expenses</p>
          <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#101C35] mt-0.5">
            {totals.expenses}
          </p>
        </div>
        <div className="px-4 py-3.5 min-w-0">
          <p className="text-[11px] font-medium text-slate-500 truncate">Operating Surplus</p>
          <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#2457D6] mt-0.5">
            {totals.margin}
          </p>
        </div>
      </div>

      {/* Revenue vs Expense Chart */}
      <div className="px-5 pt-4 pb-3 border-b border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101C35]">
            <FileText className="w-3.5 h-3.5 text-[#2457D6]" aria-hidden="true" />
            <span>Revenue &amp; Expense Tracking ({totals.periodLabel})</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#101C35] inline-block" aria-hidden="true" />
              Revenue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#2457D6] inline-block" aria-hidden="true" />
              Expenses
            </span>
          </div>
        </div>

        <div className="w-full h-[175px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 6, right: 6, left: -20, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="period"
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${v}L`}
              />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: '#101C35',
                }}
                formatter={(value: number | string) => [`₹${value}L (Sample)`, '']}
              />
              <Bar dataKey="revenue" name="Revenue" fill="#101C35" radius={[3, 3, 0, 0]} maxBarSize={24} />
              <Bar dataKey="expenses" name="Expenses" fill="#2457D6" radius={[3, 3, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Compliance Calendar & GST / Tax Status Preview */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101C35]">
            <CalendarClock className="w-3.5 h-3.5 text-[#2457D6]" aria-hidden="true" />
            <span>Compliance Calendar &amp; Report Status</span>
          </div>
          <span className="text-[11px] text-slate-500">Sample workflow tracker</span>
        </div>

        <div className="divide-y divide-slate-100">
          {HERO_DEMO_COMPLIANCE_ITEMS.map((item) => {
            const isComplete = item.status === 'Completed' || item.status === 'Reconciled';
            return (
              <div
                key={item.filing}
                className="py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#101C35] truncate">{item.filing}</p>
                  <p className="font-mono tabular-nums text-[11px] text-slate-500">
                    Due: {item.dueDate}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 font-medium whitespace-nowrap shrink-0 ${
                    isComplete ? 'text-emerald-700' : 'text-[#2457D6]'
                  }`}
                >
                  {isComplete && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{item.status}</span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer note transparently identifying sample data */}
        <p className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500">
          Note: Figures and statuses displayed above are illustrative sample data showing typical
          monthly MIS and compliance tracking deliverables.
        </p>
      </div>
    </div>
  );
}
