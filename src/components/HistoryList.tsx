import type { HistoryRecord } from '@/types'
import { Clock, ExternalLink, Trash2 } from 'lucide-react'
import { clearHistory } from '@/lib/storage'

interface HistoryListProps {
  records: HistoryRecord[]
  onSelect: (record: HistoryRecord) => void
  onRefresh: () => void
}

export default function HistoryList({ records, onSelect, onRefresh }: HistoryListProps) {
  const handleClear = () => {
    clearHistory()
    onRefresh()
  }

  if (records.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-20 text-gray-400">
        <Clock className="mb-3 h-12 w-12 opacity-30" />
        <p className="text-sm">暂无历史记录</p>
        <p className="mt-1 text-xs">分析过的 PR 将显示在这里</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">最近分析</h3>
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
        >
          <Trash2 className="h-3 w-3" />
          清空
        </button>
      </div>
      <div className="space-y-2">
        {records.map((record) => (
          <button
            key={record.id}
            onClick={() => onSelect(record)}
            className="flex w-full items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 text-left shadow-sm transition-all hover:border-violet-200 hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50">
              <ExternalLink className="h-4 w-4 text-violet-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">
                {record.prInfo.owner}/{record.prInfo.repo}#{record.prInfo.number}
              </p>
              <p className="truncate text-xs text-gray-500">
                {record.prInfo.title || '无标题'}
              </p>
            </div>
            <div className="text-xs text-gray-400">
              {new Date(record.timestamp).toLocaleDateString('zh-CN')}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
