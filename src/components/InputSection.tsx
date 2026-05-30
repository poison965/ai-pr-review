import { useState } from 'react'
import { Search, Link2, ArrowRight, Sparkles } from 'lucide-react'

interface InputSectionProps {
  onAnalyze: (url: string) => void
  loading: boolean
  hasApiKey: boolean
  onOpenSettings: () => void
}

const EXAMPLE_PR = 'https://github.com/facebook/react/pull/32590'

export default function InputSection({ onAnalyze, loading, hasApiKey, onOpenSettings }: InputSectionProps) {
  const [url, setUrl] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = url.trim()
    if (trimmed) onAnalyze(trimmed)
  }

  if (!hasApiKey) {
    return (
      <section className="flex flex-1 flex-col items-center justify-center px-4 pb-20">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100">
            <KeyIcon />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">欢迎使用 AI PR Review</h2>
          <p className="mb-8 max-w-sm text-gray-500">
            开始之前，请先配置 DeepSeek API Key。所有数据仅存储在您的浏览器中。
          </p>
          <button
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 active:scale-[0.98]"
          >
            <SettingsIcon2 className="h-4 w-4" />
            配置 API Key
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 pb-20">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-200">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <h2 className="mb-3 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
          AI 驱动的代码评审
        </h2>
        <p className="mb-10 max-w-md text-gray-500">
          输入 GitHub Pull Request 链接，AI 自动分析代码变更，生成专业的审查报告
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-xl">
          <div className="relative mb-4">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
              <Link2 className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/owner/repo/pull/123"
              className="block w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-28 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-all focus:border-violet-400 focus:outline-none focus:ring-4 focus:ring-violet-50"
            />
            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  分析中
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  开始分析
                </>
              )}
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={() => { setUrl(EXAMPLE_PR); onAnalyze(EXAMPLE_PR) }}
          className="text-sm text-gray-400 transition-colors hover:text-violet-500"
        >
          试试示例 PR：facebook/react#32590
        </button>
      </div>
    </section>
  )
}

function KeyIcon() {
  return (
    <svg className="h-10 w-10 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
  )
}

function SettingsIcon2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
