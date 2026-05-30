import { useState, useCallback } from 'react'
import type { AppStep, PRInfo, AnalysisResult, HistoryRecord } from '@/types'
import Navbar from '@/components/Navbar'
import SettingsDialog from '@/components/SettingsDialog'
import InputSection from '@/components/InputSection'
import ReportView from '@/components/ReportView'
import HistoryList from '@/components/HistoryList'
import AnalyzingState from '@/components/AnalyzingState'
import { parsePRUrl, getPRInfo, getPRFiles } from '@/lib/github'
import { analyzePR } from '@/lib/deepseek'
import { getDeepSeekKey, getHistory, addHistory } from '@/lib/storage'

export default function App() {
  const [step, setStep] = useState<AppStep>('input')
  const [showSettings, setShowSettings] = useState(false)
  const [analyzeStep, setAnalyzeStep] = useState(0)
  const [prInfo, setPrInfo] = useState<PRInfo | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [history, setHistory] = useState<HistoryRecord[]>(() => getHistory())
  const [error, setError] = useState<string | null>(null)

  const hasApiKey = !!getDeepSeekKey()

  const handleNavigate = useCallback((s: AppStep) => {
    if (s === 'history') {
      setHistory(getHistory())
    }
    setStep(s)
    setError(null)
  }, [])

  const handleAnalyze = useCallback(async (url: string) => {
    const parsed = parsePRUrl(url)
    if (!parsed) {
      setError('无效的 GitHub PR 链接，请检查后重试。')
      return
    }

    setError(null)
    setStep('analyzing')
    setAnalyzeStep(0)

    try {
      setAnalyzeStep(0)
      const info = await getPRInfo(parsed)
      setPrInfo(info)

      setAnalyzeStep(1)
      const files = await getPRFiles(info)

      setAnalyzeStep(2)
      const analysisResult = await analyzePR(info.title, info.url, files)

      setAnalyzeStep(3)
      setResult(analysisResult)

      const record: HistoryRecord = {
        id: Date.now().toString(),
        prInfo: info,
        result: analysisResult,
        timestamp: Date.now(),
      }
      addHistory(record)
      setHistory(getHistory())

      setStep('report')
    } catch (err) {
      const message = err instanceof Error ? err.message : '分析过程中发生未知错误。'
      setError(message)
      setStep('input')
    }
  }, [])

  const handleSelectHistory = useCallback((record: HistoryRecord) => {
    setPrInfo(record.prInfo)
    setResult(record.result)
    setStep('report')
  }, [])

  const handleReanalyze = useCallback(() => {
    setStep('input')
    setPrInfo(null)
    setResult(null)
    setError(null)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar
        step={step}
        onOpenSettings={() => setShowSettings(true)}
        onNavigate={handleNavigate}
      />

      <SettingsDialog
        open={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <main className="flex flex-1 flex-col pt-6">
        {error && (
          <div className="mx-auto mb-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-6 py-4">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-xs text-red-500 underline hover:text-red-600"
            >
              关闭
            </button>
          </div>
        )}

        {step === 'input' && (
          <InputSection
            onAnalyze={handleAnalyze}
            loading={false}
            hasApiKey={hasApiKey}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}

        {step === 'analyzing' && (
          <AnalyzingState currentStep={analyzeStep} />
        )}

        {step === 'report' && result && prInfo && (
          <ReportView
            result={result}
            prInfo={prInfo}
            onReanalyze={handleReanalyze}
          />
        )}

        {step === 'history' && (
          <div className="mx-auto w-full max-w-2xl px-4 pb-12">
            <HistoryList
              records={history}
              onSelect={handleSelectHistory}
              onRefresh={() => setHistory(getHistory())}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-gray-100 bg-white py-4 text-center">
        <p className="text-xs text-gray-400">
          AI PR Review - 基于 DeepSeek 的智能代码评审工具 | 所有数据仅存储在本地浏览器
        </p>
      </footer>
    </div>
  )
}
