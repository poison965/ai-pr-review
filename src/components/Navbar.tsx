import { Settings, History, ArrowLeft } from 'lucide-react'
import type { AppStep } from '@/types'

interface NavbarProps {
  step: AppStep
  onOpenSettings: () => void
  onNavigate: (step: AppStep) => void
}

export default function Navbar({ step, onOpenSettings, onNavigate }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {step !== 'input' && (
            <button
              onClick={() => onNavigate('input')}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-900">AI PR Review</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onNavigate('history')}
            className={`flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-all ${
              step === 'history'
                ? 'bg-violet-50 text-violet-600'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
            }`}
          >
            <History className="h-4 w-4" />
            <span className="hidden sm:inline">历史记录</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  )
}
