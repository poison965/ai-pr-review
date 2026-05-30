import { useState, useEffect } from 'react'
import { X, Eye, EyeOff, Key, Globe, Settings } from 'lucide-react'
import { getDeepSeekKey, setDeepSeekKey, getGithubToken, setGithubToken } from '@/lib/storage'

interface SettingsDialogProps {
  open: boolean
  onClose: () => void
}

export default function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  const [deepseekKey, setDSKey] = useState('')
  const [githubToken, setGHToken] = useState('')
  const [showDS, setShowDS] = useState(false)
  const [showGH, setShowGH] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (open) {
      setDSKey(getDeepSeekKey())
      setGHToken(getGithubToken())
      setSaved(false)
    }
  }, [open])

  if (!open) return null

  const handleSave = () => {
    setDeepSeekKey(deepseekKey.trim())
    setGithubToken(githubToken.trim())
    setSaved(true)
    setTimeout(() => {
      onClose()
      setSaved(false)
    }, 800)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 mx-4 w-full max-w-md animate-in slide-in-from-top-4 rounded-2xl border border-gray-100 bg-white shadow-2xl duration-200">
        <div className="flex items-center justify-between border-b border-gray-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <SettingsIcon />
            <h3 className="text-lg font-semibold text-gray-900">API 配置</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Key className="h-3.5 w-3.5 text-violet-500" />
              DeepSeek API Key
            </label>
            <div className="relative">
              <input
                type={showDS ? 'text' : 'password'}
                value={deepseekKey}
                onChange={(e) => setDSKey(e.target.value)}
                placeholder="sk-..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100"
              />
              <button
                type="button"
                onClick={() => setShowDS(!showDS)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showDS ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-gray-400">用于调用 DeepSeek 模型进行代码分析</p>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
              <Globe className="h-3.5 w-3.5 text-gray-500" />
              GitHub Token <span className="text-gray-400 font-normal">（可选）</span>
            </label>
            <div className="relative">
              <input
                type={showGH ? 'text' : 'password'}
                value={githubToken}
                onChange={(e) => setGHToken(e.target.value)}
                placeholder="ghp_..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100"
              />
              <button
                type="button"
                onClick={() => setShowGH(!showGH)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showGH ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-gray-400">公开仓库无需 Token，私有仓库需配置 Personal Access Token</p>
          </div>
        </div>

        <div className="border-t border-gray-50 px-6 py-4">
          <button
            onClick={handleSave}
            disabled={!deepseekKey.trim()}
            className={`w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-all ${
              saved
                ? 'bg-emerald-500'
                : deepseekKey.trim()
                  ? 'bg-violet-600 hover:bg-violet-700 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-gray-300'
            }`}
          >
            {saved ? '已保存' : '保存配置'}
          </button>
        </div>
      </div>
    </div>
  )
}

function SettingsIcon() {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50">
      <Settings className="h-4 w-4 text-violet-600" />
    </div>
  )
}
