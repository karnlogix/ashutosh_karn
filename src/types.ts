export interface Qualification {
  id: string;
  qualification: string;
  institute: string;
  year: string;
  score: string;
  scoreLabel?: string;
  remark: string;
  highlights: string[];
  keySubjects?: string[];
  status?: string;
}

export interface SkillCategory {
  category: string;
  items: {
    title: string;
    description: string;
    tags: string[];
  }[];
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  category: 'ERP & Systems' | 'ICAI Mandatory' | 'Leadership' | 'Finance & Analytical' | 'AI & Tech';
  description: string;
  skillsAcquired: string[];
  hours?: string;
}

export interface ToolItem {
  name: string;
  category: string;
  usedFor: string;
  relevantTo: string[];
  iconType: string;
}

export interface AuditArea {
  id: string;
  title: string;
  code?: string;
  description: string;
  assertionFocus: string[];
  keyProcedures: string[];
  governingStandard: string;
}

export interface RiskMatrixItem {
  id: string;
  area: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  inherentRisk: 'High' | 'Medium' | 'Low';
  controlRisk: 'High' | 'Medium' | 'Low';
  auditFocus: string;
  keyAssertions: string[];
  indicativeProcedures: string;
}

export interface CaroClause {
  clauseNumber: string;
  clauseTitle: string;
  category: string;
  statutoryScope: string;
  reportingRequirements: string[];
  relevanceToArticleship: string;
}

export interface WorkflowStep {
  step: number;
  phase: string;
  title: string;
  description: string;
  standards: string;
  deliverable: string;
}

export interface FinancialMetric {
  year: string;
  revenue: number;
  expenses: number;
  profit: number;
  assets: number;
  liabilities: number;
}
