export interface PRInfo {
  owner: string
  repo: string
  number: number
  title: string
  url: string
}

export interface FileChange {
  filename: string
  status: string
  additions: number
  deletions: number
  changes: number
  patch?: string
}

export interface AnalysisIssue {
  file: string
  line: number
  severity: 'critical' | 'warning' | 'info'
  category: string
  title: string
  description: string
  suggestion: string
  codeSnippet?: string
}

export interface AnalysisStats {
  totalFiles: number
  totalAdditions: number
  totalDeletions: number
  criticalCount: number
  warningCount: number
  infoCount: number
}

export interface AnalysisResult {
  summary: string
  stats: AnalysisStats
  issues: AnalysisIssue[]
}

export interface HistoryRecord {
  id: string
  prInfo: PRInfo
  result: AnalysisResult
  timestamp: number
}

export type AppStep = 'input' | 'analyzing' | 'report' | 'history'

export type Theme = 'light' | 'dark'
