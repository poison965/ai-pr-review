import type { AnalysisStats } from '@/types'
import { FileText, GitBranch, AlertTriangle, ShieldAlert } from 'lucide-react'

interface StatsCardsProps {
  stats: AnalysisStats
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: '变更文件',
      value: stats.totalFiles,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: '代码变更',
      value: `+${stats.totalAdditions} / -${stats.totalDeletions}`,
      icon: GitBranch,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: '严重问题',
      value: stats.criticalCount,
      icon: ShieldAlert,
      color: stats.criticalCount > 0 ? 'text-red-600' : 'text-gray-400',
      bg: stats.criticalCount > 0 ? 'bg-red-50' : 'bg-gray-50',
    },
    {
      label: '改进建议',
      value: stats.warningCount + stats.infoCount,
      icon: AlertTriangle,
      color: stats.warningCount > 0 ? 'text-amber-600' : 'text-gray-400',
      bg: stats.warningCount > 0 ? 'bg-amber-50' : 'bg-gray-50',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-col gap-1.5 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
        >
          <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${card.bg}`}>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </div>
          <div>
            <div className="text-xl font-bold text-gray-900">{card.value}</div>
            <div className="text-xs text-gray-500">{card.label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
