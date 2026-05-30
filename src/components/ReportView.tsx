import { useState } from 'react'
import type { AnalysisResult, PRInfo } from '@/types'
import StatsCards from './StatsCards'
import SummaryCard from './SummaryCard'
import IssueList from './IssueList'
import { Copy, Download, RefreshCw, Check } from 'lucide-react'

interface ReportViewProps {
  result: AnalysisResult
  prInfo: PRInfo
  onReanalyze: () => void
}

export default function ReportView({ result, prInfo, onReanalyze }: ReportViewProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = generateMarkdown(result, prInfo)
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExport = () => {
    const text = generateMarkdown(result, prInfo)
    const blob = new Blob([text], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pr-review-${prInfo.owner}-${prInfo.repo}-${prInfo.number}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const totalIssues = result.stats.criticalCount + result.stats.warningCount + result.stats.infoCount
  const score = totalIssues === 0 ? 100 : Math.max(0, 100 - result.stats.criticalCount * 20 - result.stats.warningCount * 5 - result.stats.infoCount * 1)

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12">
      {/* Score banner */}
      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {prInfo.owner}/{prInfo.repo}#{prInfo.number}
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">{prInfo.title}</p>
          </div>
          <div className="flex items-center gap-2">
            <ScoreBadge score={score} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <StatsCards stats={result.stats} />
      </div>

      {/* Summary */}
      <div className="mb-6">
        <SummaryCard summary={result.summary} prTitle={prInfo.title} />
      </div>

      {/* Issues */}
      <div className="mb-6">
        <IssueList issues={result.issues} />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
          {copied ? '已复制' : '复制报告'}
        </button>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
        >
          <Download className="h-4 w-4" />
          导出 Markdown
        </button>
        <button
          onClick={onReanalyze}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all hover:bg-violet-700 active:scale-[0.98]"
        >
          <RefreshCw className="h-4 w-4" />
          重新分析
        </button>
      </div>
    </div>
  )
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? 'text-emerald-600 bg-emerald-50' : score >= 60 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50'

  return (
    <div className={`flex items-center gap-2 rounded-xl px-4 py-2 ${color}`}>
      <span className="text-xs font-medium">代码评分</span>
      <span className="text-xl font-bold">{score}</span>
    </div>
  )
}

function generateMarkdown(result: AnalysisResult, prInfo: PRInfo): string {
  let md = `# AI PR Review 报告\n\n`
  md += `**PR**: [${prInfo.owner}/${prInfo.repo}#${prInfo.number}](${prInfo.url})\n`
  md += `**标题**: ${prInfo.title}\n\n`
  md += `---\n\n`
  md += `## 变更统计\n\n`
  md += `| 指标 | 数值 |\n|------|------|\n`
  md += `| 变更文件 | ${result.stats.totalFiles} |\n`
  md += `| 增加行数 | ${result.stats.totalAdditions} |\n`
  md += `| 删除行数 | ${result.stats.totalDeletions} |\n`
  md += `| 严重问题 | ${result.stats.criticalCount} |\n`
  md += `| 警告 | ${result.stats.warningCount} |\n`
  md += `| 建议 | ${result.stats.infoCount} |\n\n`
  md += `---\n\n`
  md += `## 变更总结\n\n${result.summary}\n\n`

  if (result.issues.length > 0) {
    md += `---\n\n## 发现问题\n\n`
    result.issues.forEach((issue, idx) => {
      md += `### ${idx + 1}. ${issue.title}\n\n`
      md += `- **严重程度**: ${issue.severity}\n`
      md += `- **分类**: ${issue.category}\n`
      md += `- **文件**: \`${issue.file}\`${issue.line > 0 ? ` L${issue.line}` : ''}\n\n`
      md += `**描述**: ${issue.description}\n\n`
      if (issue.suggestion) {
        md += `**建议**: ${issue.suggestion}\n\n`
      }
    })
  }

  return md
}
