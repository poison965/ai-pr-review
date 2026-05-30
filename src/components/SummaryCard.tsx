import { FileText } from 'lucide-react'

interface SummaryCardProps {
  summary: string
  prTitle: string
}

export default function SummaryCard({ summary, prTitle }: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50">
          <FileText className="h-3.5 w-3.5 text-violet-500" />
        </div>
        <h3 className="font-semibold text-gray-900">变更总结</h3>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-gray-600">{summary}</p>
      <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">
        <span className="text-xs text-gray-400">分析对象</span>
        <span className="text-xs font-medium text-gray-700">{prTitle}</span>
      </div>
    </div>
  )
}
