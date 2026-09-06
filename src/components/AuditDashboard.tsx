import React, { useState } from 'react';
import {
  ShieldAlert,
  Sliders,
  Filter,
  ArrowRight,
  TrendingUp,
  FileCheck,
  CheckCircle2,
  Info,
  BarChart3,
  Layers,
  ChevronRight,
  Activity,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import {
  AUDIT_AREAS,
  RISK_MATRIX,
  AUDIT_WORKFLOW,
  ILLUSTRATIVE_FINANCIAL_DATA,
} from '../data/portfolioData';

interface AuditDashboardProps {
  darkMode: boolean;
}

export const AuditDashboard: React.FC<AuditDashboardProps> = ({ darkMode }) => {
  // Module A State
  const [selectedAuditAreaId, setSelectedAuditAreaId] = useState<string>(AUDIT_AREAS[0].id);

  // Module B State
  const [riskFilter, setRiskFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [selectedRiskItem, setSelectedRiskItem] = useState<string>(RISK_MATRIX[0].id);

  // Module C State
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(1);

  // Module D State
  const [chartMetric, setChartMetric] = useState<'revenue' | 'expenses' | 'profit' | 'assets' | 'liabilities'>('revenue');
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');

  const activeAuditArea = AUDIT_AREAS.find((a) => a.id === selectedAuditAreaId) || AUDIT_AREAS[0];
  const activeRisk = RISK_MATRIX.find((r) => r.id === selectedRiskItem) || RISK_MATRIX[0];
  const activeStep = AUDIT_WORKFLOW.find((w) => w.step === activeWorkflowStep) || AUDIT_WORKFLOW[0];

  const filteredRiskMatrix =
    riskFilter === 'All' ? RISK_MATRIX : RISK_MATRIX.filter((r) => r.riskLevel === riskFilter);

  const metricColors: Record<string, string> = {
    revenue: '#2563EB',
    expenses: '#DC2626',
    profit: '#16A34A',
    assets: '#0D9488',
    liabilities: '#D97706',
  };

  const metricLabels: Record<string, string> = {
    revenue: 'Revenue (₹ Lakhs)',
    expenses: 'Operating Expenses (₹ Lakhs)',
    profit: 'Operating Profit (PBT) (₹ Lakhs)',
    assets: 'Total Balance Sheet Assets (₹ Lakhs)',
    liabilities: 'Total Liabilities & Borrowings (₹ Lakhs)',
  };

  return (
    <section id="dashboard" className="py-20 bg-slate-100/70 dark:bg-[#0E1628]/80 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              02 // Interactive Laboratory
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Audit Intelligence
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            An interactive view of the audit principles, risk testing methodologies, and analytical reviews shaping my
            professional foundation.
          </p>

          {/* Mandatory Compliance Banner */}
          <div className="mt-4 p-3 rounded-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <Info className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
            <div>
              <span className="font-bold">Illustrative / Educational Dashboard — Not Client Data.</span> All data,
              financial metrics, and case scenarios presented across these modules are purely fictional and designed to
              demonstrate conceptual grasp of audit methodologies, risk prioritization, and analytical review workflows.
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MODULE A: AUDIT AREAS */}
        {/* ========================================================================= */}
        <div className="mb-16">
          <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Module A — Foundational Audit Areas
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Click any core area to inspect assertion mapping, statutory references, and procedural scope.
              </p>
            </div>
            <span className="hidden sm:inline-block font-mono text-[11px] text-slate-600 dark:text-slate-300">
              [ 6 Technical Domains ]
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
            {AUDIT_AREAS.map((area) => {
              const isActive = area.id === selectedAuditAreaId;
              return (
                <button
                  key={area.id}
                  onClick={() => setSelectedAuditAreaId(area.id)}
                  className={`p-3 rounded-xs text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-white dark:bg-[#1A253E] border-blue-600 dark:border-blue-500 shadow-sm ring-1 ring-blue-600/30'
                      : 'bg-white/80 dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-semibold block mb-1">
                    {area.code}
                  </span>
                  <span
                    className={`text-xs font-bold leading-snug ${
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {area.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expanded Detail Panel */}
          <div className="p-5 rounded-sm bg-white dark:bg-[#131C30] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-mono text-blue-800 dark:text-blue-400 font-bold uppercase tracking-wider">
                  {activeAuditArea.code} // Selected Area
                </span>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-slate-100">
                  {activeAuditArea.title}
                </h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Standard: <strong className="text-blue-600 dark:text-blue-400">{activeAuditArea.governingStandard}</strong>
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeAuditArea.description}
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-2">
                  Target Audit Assertions (SA 500)
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {activeAuditArea.assertionFocus.map((assertion, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 rounded-xs bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-900/80 font-medium"
                    >
                      {assertion}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-2">
                  Representative Audit Procedures
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {activeAuditArea.keyProcedures.map((proc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">•</span>
                      <span>{proc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MODULE B: RISK MATRIX */}
        {/* ========================================================================= */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                Module B — Illustrative Risk Assessment Matrix
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Risk-based audit approach assessing Inherent Risk &amp; Control Risk to calibrate substantive test depth.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#111827] p-1 rounded-xs border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 px-2 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Filter:
              </span>
              {(['All', 'High', 'Medium', 'Low'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setRiskFilter(lvl)}
                  className={`px-2.5 py-1 rounded-xs font-semibold transition-all cursor-pointer ${
                    riskFilter === lvl
                      ? 'bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Risk Items List */}
            <div className="lg:col-span-6 space-y-2">
              {filteredRiskMatrix.map((item) => {
                const isSelected = item.id === selectedRiskItem;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedRiskItem(item.id)}
                    className={`p-3.5 rounded-xs border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white dark:bg-[#19243C] border-blue-600 dark:border-blue-500 shadow-sm ring-1 ring-blue-600/30'
                        : 'bg-white/80 dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.area}</span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-xs font-bold ${
                          item.riskLevel === 'High'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                            : item.riskLevel === 'Medium'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        }`}
                      >
                        {item.riskLevel} Risk
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-2">{item.auditFocus}</p>
                  </div>
                );
              })}
            </div>

            {/* Selected Risk Item Inspector */}
            <div className="lg:col-span-6">
              <div className="p-5 rounded-sm bg-white dark:bg-[#131C30] border border-slate-200 dark:border-slate-800 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold block">
                        Audit Risk Profile
                      </span>
                      <h4 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100">
                        {activeRisk.area}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 block">Overall Rating</span>
                      <span
                        className={`text-xs font-bold font-mono px-2 py-0.5 rounded-xs inline-block ${
                          activeRisk.riskLevel === 'High'
                            ? 'text-rose-600 dark:text-rose-400'
                            : activeRisk.riskLevel === 'Medium'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {activeRisk.riskLevel}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 my-4">
                    <div className="p-3 rounded-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block">
                        Inherent Risk (IR)
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {activeRisk.inherentRisk}
                      </span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                        Susceptibility to misstatement absent internal controls.
                      </p>
                    </div>
                    <div className="p-3 rounded-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block">
                        Control Risk (CR)
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {activeRisk.controlRisk}
                      </span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                        Risk that client internal controls fail to prevent or detect misstatement.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-mono text-slate-600 dark:text-slate-300 block text-[11px] uppercase font-bold">
                        Substantive Audit Focus:
                      </span>
                      <p className="text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed font-medium">
                        {activeRisk.auditFocus}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-slate-600 dark:text-slate-300 block text-[11px] uppercase font-bold">
                        Key SA 500 Assertions Verified:
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {activeRisk.keyAssertions.map((a, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono text-[11px]"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-slate-600 dark:text-slate-300 block text-[11px] uppercase font-bold">
                        Indicative Substantive Procedure:
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {activeRisk.indicativeProcedures}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center justify-between">
                  <span>SA 315 &amp; SA 330 Audit Framework</span>
                  <span className="text-blue-600 dark:text-blue-400">Detection Risk Inversely Calibrated</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MODULE C: AUDIT WORKFLOW */}
        {/* ========================================================================= */}
        <div className="mb-16">
          <div className="mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Module C — Six-Stage Audit Execution Workflow
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Methodical progression from business comprehension to independent opinion formulation under ICAI Standards.
            </p>
          </div>

          {/* Workflow Stepper */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
            {AUDIT_WORKFLOW.map((wf) => {
              const isCurrent = wf.step === activeWorkflowStep;
              return (
                <button
                  key={wf.step}
                  onClick={() => setActiveWorkflowStep(wf.step)}
                  className={`p-3 rounded-xs border text-left transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-white dark:bg-[#1A253E] border-indigo-600 dark:border-indigo-400 shadow-sm ring-1 ring-indigo-600/30'
                      : 'bg-white/80 dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold block">
                    {wf.phase}
                  </span>
                  <span
                    className={`text-xs font-bold leading-tight block mt-1 ${
                      isCurrent ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {wf.title.split('&')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Workflow Step Detail */}
          <div className="p-5 rounded-sm bg-white dark:bg-[#131C30] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-serif font-bold text-sm flex items-center justify-center border border-indigo-200 dark:border-indigo-800">
                  {activeStep.step}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-semibold">
                    {activeStep.phase}
                  </span>
                  <h4 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100">
                    {activeStep.title}
                  </h4>
                </div>
              </div>

              <span className="text-xs font-mono px-2.5 py-1 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Governing Standard: <strong className="text-indigo-600 dark:text-indigo-400">{activeStep.standards}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
              <div className="md:col-span-8">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Audit Execution Description
                </h5>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeStep.description}
                </p>
              </div>
              <div className="md:col-span-4 p-3 rounded-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Audit Deliverable / Working Paper
                </h5>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {activeStep.deliverable}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MODULE D: FINANCIAL ANALYSIS WIDGET */}
        {/* ========================================================================= */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Module D — Analytical Review &amp; Financial Variance Widget
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Preliminary &amp; final analytical review (SA 520) visualizing 5-year multi-period trend deviations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Metric Selectors */}
              <div className="flex flex-wrap items-center gap-1 bg-white dark:bg-[#111827] p-1 rounded-xs border border-slate-200 dark:border-slate-800 text-xs max-w-full">
                {(['revenue', 'expenses', 'profit', 'assets', 'liabilities'] as const).map((metric) => (
                  <button
                    key={metric}
                    onClick={() => setChartMetric(metric)}
                    className={`px-2.5 py-1 rounded-xs font-mono capitalize transition-all cursor-pointer text-xs ${
                      chartMetric === metric
                        ? 'bg-blue-600 text-white font-bold shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {metric}
                  </button>
                ))}
              </div>

              {/* Chart type toggle */}
              <div className="flex items-center gap-1 bg-white dark:bg-[#111827] p-1 rounded-xs border border-slate-200 dark:border-slate-800 text-xs">
                <button
                  onClick={() => setChartType('bar')}
                  className={`px-2 py-1 rounded-xs font-mono text-[11px] cursor-pointer ${
                    chartType === 'bar' ? 'bg-slate-200 dark:bg-slate-700 font-bold' : 'text-slate-500'
                  }`}
                >
                  Bar
                </button>
                <button
                  onClick={() => setChartType('line')}
                  className={`px-2 py-1 rounded-xs font-mono text-[11px] cursor-pointer ${
                    chartType === 'line' ? 'bg-slate-200 dark:bg-slate-700 font-bold' : 'text-slate-500'
                  }`}
                >
                  Line
                </button>
              </div>
            </div>
          </div>

          {/* Chart Display Container */}
          <div className="p-4 sm:p-5 rounded-sm bg-white dark:bg-[#131C30] border border-slate-200 dark:border-slate-800 shadow-sm max-w-full overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800/80">
              <div>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase font-semibold">
                  Displayed Variable:
                </span>
                <span className="ml-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {metricLabels[chartMetric]}
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                Figures in ₹ Lakhs (Illustrative Dataset)
              </span>
            </div>

            <div className="w-full max-w-full min-w-0 h-64 sm:h-72 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart data={ILLUSTRATIVE_FINANCIAL_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1E293B' : '#E2E8F0'} />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11, fontFamily: 'monospace' }}
                    />
                    <YAxis
                      tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11, fontFamily: 'monospace' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? '#0F172A' : '#FFFFFF',
                        borderColor: darkMode ? '#334155' : '#CBD5E1',
                        borderRadius: '2px',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        color: darkMode ? '#F1F5F9' : '#0F172A',
                      }}
                      formatter={(val: unknown) => {
                        const num = typeof val === 'number' ? val : Number(val);
                        return [`₹ ${Number.isFinite(num) ? num.toLocaleString('en-IN') : String(val ?? 0)} Lakhs`, metricLabels[chartMetric]];
                      }}
                    />
                    <Bar
                      dataKey={chartMetric}
                      fill={metricColors[chartMetric]}
                      radius={[2, 2, 0, 0]}
                      maxBarSize={45}
                    />
                  </BarChart>
                ) : (
                  <LineChart data={ILLUSTRATIVE_FINANCIAL_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1E293B' : '#E2E8F0'} />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11, fontFamily: 'monospace' }}
                    />
                    <YAxis
                      tick={{ fill: darkMode ? '#94A3B8' : '#64748B', fontSize: 11, fontFamily: 'monospace' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? '#0F172A' : '#FFFFFF',
                        borderColor: darkMode ? '#334155' : '#CBD5E1',
                        borderRadius: '2px',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        color: darkMode ? '#F1F5F9' : '#0F172A',
                      }}
                      formatter={(val: unknown) => {
                        const num = typeof val === 'number' ? val : Number(val);
                        return [`₹ ${Number.isFinite(num) ? num.toLocaleString('en-IN') : String(val ?? 0)} Lakhs`, metricLabels[chartMetric]];
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey={chartMetric}
                      stroke={metricColors[chartMetric]}
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: metricColors[chartMetric] }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Analytical Review Takeaway */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-blue-800 dark:text-blue-400 font-bold uppercase">
                  SA 520 Analytical Perspective:
                </span>
                <span>
                  Compound annual growth evaluation identifies unexpected fluctuation triggers warranting substantive test of details.
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300">
                * Illustrative data for demonstration purposes only.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
