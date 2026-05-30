import OpenAI from 'openai'
import type { AnalysisResult, FileChange } from '@/types'
import { getDeepSeekKey } from '@/lib/storage'
import { buildSystemPrompt, buildUserPrompt } from '@/lib/prompt'

function createClient(): OpenAI {
  const apiKey = getDeepSeekKey()
  if (!apiKey) {
    throw new Error('请先配置 DeepSeek API Key')
  }
  return new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey,
    dangerouslyAllowBrowser: true,
  })
}

export async function analyzePR(
  prTitle: string,
  prUrl: string,
  files: FileChange[]
): Promise<AnalysisResult> {
  const client = createClient()
  const systemPrompt = buildSystemPrompt()
  const userPrompt = buildUserPrompt(prTitle, prUrl, files)

  // Calculate real stats from files
  const totalFiles = files.length
  const totalAdditions = files.reduce((s, f) => s + f.additions, 0)
  const totalDeletions = files.reduce((s, f) => s + f.deletions, 0)

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.1,
    max_tokens: 4096,
  })

  const content = response.choices[0]?.message?.content || ''
  return parseAnalysisResult(content, totalFiles, totalAdditions, totalDeletions)
}

function parseAnalysisResult(
  raw: string,
  totalFiles: number,
  totalAdditions: number,
  totalDeletions: number
): AnalysisResult {
  // Strip markdown code fences if present
  let json = raw.trim()
  if (json.startsWith('```')) {
    json = json.replace(/^```(?:json)?\s*\n/, '').replace(/\n```\s*$/, '')
  }

  try {
    const parsed = JSON.parse(json)
    return {
      summary: parsed.summary || '无法生成变更总结。',
      stats: {
        totalFiles,
        totalAdditions,
        totalDeletions,
        criticalCount: parsed.stats?.criticalCount ?? 0,
        warningCount: parsed.stats?.warningCount ?? 0,
        infoCount: parsed.stats?.infoCount ?? 0,
      },
      issues: (parsed.issues || []).map((i: Record<string, unknown>) => ({
        file: String(i.file || ''),
        line: Number(i.line) || 0,
        severity: (i.severity as 'critical' | 'warning' | 'info') || 'info',
        category: String(i.category || 'code-quality'),
        title: String(i.title || ''),
        description: String(i.description || ''),
        suggestion: String(i.suggestion || ''),
        codeSnippet: i.codeSnippet ? String(i.codeSnippet) : undefined,
      })),
    }
  } catch {
    // Fallback: return a basic result with the raw text as summary
    return {
      summary: raw.slice(0, 500) || 'AI 分析完成，但返回格式有误。请重试。',
      stats: { totalFiles, totalAdditions, totalDeletions, criticalCount: 0, warningCount: 0, infoCount: 0 },
      issues: [],
    }
  }
}
