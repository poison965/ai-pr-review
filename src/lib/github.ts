import type { PRInfo, FileChange } from '@/types'
import { getGithubToken } from '@/lib/storage'

const GITHUB_API = 'https://api.github.com'

function headers(): HeadersInit {
  const token = getGithubToken()
  const h: HeadersInit = { Accept: 'application/vnd.github.v3+json' }
  if (token) h.Authorization = `Bearer ${token}`
  return h
}

export function parsePRUrl(url: string): PRInfo | null {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/)
  if (!match) return null
  return {
    owner: match[1],
    repo: match[2],
    number: parseInt(match[3], 10),
    title: '',
    url,
  }
}

export async function getPRInfo(pr: PRInfo): Promise<PRInfo> {
  const res = await fetch(
    `${GITHUB_API}/repos/${pr.owner}/${pr.repo}/pulls/${pr.number}`,
    { headers: headers() }
  )
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  return { ...pr, title: data.title, url: data.html_url || pr.url }
}

export async function getPRFiles(pr: PRInfo): Promise<FileChange[]> {
  const res = await fetch(
    `${GITHUB_API}/repos/${pr.owner}/${pr.repo}/pulls/${pr.number}/files?per_page=100`,
    { headers: headers() }
  )
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
  }
  return res.json()
}
