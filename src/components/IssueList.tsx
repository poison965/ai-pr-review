import { useState } from 'react'
import type { AnalysisIssue } from '@/types'
import { ShieldAlert, AlertTriangle, Info, ChevronDown, ChevronRight, FileCode, MapPin } from 'lucide-react'

interface IssueListProps {
  issues: AnalysisIssue[]
}

const severityConfig = {
  critical: {
    label: '严重',
    icon: ShieldAlert,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
  },
  warning: {
    label: '警告',
    icon: AlertTriangle,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
  },
  info: {
    label: '建议',
    icon: Info,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
  },
}

const categoryLabels: Record<string, string> = {
  security: '安全',
  performance: '性能',
  'error-handling': '错误处理',
  'code-quality': '代码质量',
  maintainability: '可维护性',
  functionality: '功能正确性',
}

export default function IssueList({ issues }: IssueListProps) {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all')
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set())

  const filtered = filter === 'all' ? issues : issues.filter((i) => i.severity === filter)

  const toggle = (idx: number) => {
    const next = new Set(expandedIds)
    if (next.has(idx)) next.delete(idx)
    else next.add(idx)
    setExpandedIds(next)
  }

  const counts = {
    all: issues.length,
    critical: issues.filter((i) => i.severity === 'critical').length,
    warning: issues.filter((i) => i.severity === 'warning').length,
    info: issues.filter((i) => i.severity === 'info').length,
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-50 px-5 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">发现问题</h3>
          <div className="flex gap-1 rounded-xl bg-gray-50 p-1">
            {(['all', 'critical', 'warning', 'info'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  filter === f
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {f === 'all' ? '全部' : severityConfig[f].label}
                <span className="ml-1 opacity-50">{counts[f]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-400">
            <Info className="mb-2 h-8 w-8 opacity-50" />
            <p className="text-sm">
              {filter === 'all' ? '未发现问题' : `没有${severityConfig[filter].label}级别的问题`}
            </p>
          </div>
        ) : (
          filtered.map((issue, idx) => {
            const config = severityConfig[issue.severity]
            const isExpanded = expandedIds.has(idx)
            return (
              <div key={idx} className="px-5 py-4 transition-colors hover:bg-gray-50/50">
                <button
                  onClick={() => toggle(idx)}
                  className="flex w-full items-start gap-3 text-left"
                >
                  <config.icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.color}`} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${config.badge}`}>
                        {config.label}
                      </span>
                      <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                        {categoryLabels[issue.category] || issue.category}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{issue.title}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <FileCode className="h-3 w-3" />
                        {issue.file || '未知文件'}
                      </span>
                      {issue.line > 0 && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          L{issue.line}
                        </span>
                      )}
                    </div>
                    {isExpanded && (
                      <div
                        className="mt-3 space-y-3 rounded-xl border border-gray-100 bg-gray-50/50 p-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div>
                          <p className="mb-1 text-xs font-medium text-gray-700">问题描述</p>
                          <p className="text-sm text-gray-600">{issue.description}</p>
                        </div>
                        {issue.suggestion && (
                          <div>
                            <p className="mb-1 text-xs font-medium text-gray-700">修复建议</p>
                            <p className="whitespace-pre-wrap text-sm text-gray-600">{issue.suggestion}</p>
                          </div>
                        )}
                        {issue.codeSnippet && (
                          <div>
                            <p className="mb-1 text-xs font-medium text-gray-700">相关代码</p>
                            <pre className="overflow-x-auto rounded-lg bg-gray-900 p-3 text-xs text-gray-100">
                              <code>{issue.codeSnippet}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 pt-1 text-gray-400">
                    {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </div>
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
