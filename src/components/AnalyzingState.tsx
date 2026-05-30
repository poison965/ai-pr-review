import { Loader2 } from 'lucide-react'

const STEPS = [
  { label: '解析 PR 链接', key: 'parse' },
  { label: '获取代码变更', key: 'fetch' },
  { label: 'AI 智能分析中', key: 'analyze' },
  { label: '生成评审报告', key: 'generate' },
]

interface AnalyzingStateProps {
  currentStep: number
}

export default function AnalyzingState({ currentStep }: AnalyzingStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 pb-20">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 shadow-xl shadow-violet-200">
            <Loader2 className="h-10 w-10 animate-spin text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100 text-[10px] font-bold text-violet-600">
              {currentStep + 1}/{STEPS.length}
            </div>
          </div>
        </div>

        <h3 className="mb-2 text-xl font-bold text-gray-900">
          {STEPS[currentStep]?.label || '分析中...'}
        </h3>
        <p className="mb-8 text-sm text-gray-500">AI 正在仔细审查代码变更，请稍候</p>

        <div className="flex items-center gap-2">
          {STEPS.map((step, idx) => (
            <div key={step.key} className="flex items-center gap-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  idx < currentStep
                    ? 'w-8 bg-violet-400'
                    : idx === currentStep
                      ? 'w-12 bg-violet-600'
                      : 'w-4 bg-gray-200'
                }`}
              />
              {idx < STEPS.length - 1 && <div className="h-px w-4 bg-gray-200" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
