const STORAGE_KEYS = {
  DEEPSEEK_KEY: 'ai-pr-review-deepseek-key',
  GITHUB_TOKEN: 'ai-pr-review-github-token',
  HISTORY: 'ai-pr-review-history',
} as const

const DEFAULT_DEEPSEEK_KEY = 'sk-098c802c1b4448d9ab441a345220c40e'

export function getDeepSeekKey(): string {
  return localStorage.getItem(STORAGE_KEYS.DEEPSEEK_KEY) || DEFAULT_DEEPSEEK_KEY
}

export function setDeepSeekKey(key: string): void {
  localStorage.setItem(STORAGE_KEYS.DEEPSEEK_KEY, key)
}

export function getGithubToken(): string {
  return localStorage.getItem(STORAGE_KEYS.GITHUB_TOKEN) || ''
}

export function setGithubToken(token: string): void {
  localStorage.setItem(STORAGE_KEYS.GITHUB_TOKEN, token)
}

export function getHistory(): import('@/types').HistoryRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addHistory(record: import('@/types').HistoryRecord): void {
  const history = getHistory()
  history.unshift(record)
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 10)))
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEYS.HISTORY)
}
