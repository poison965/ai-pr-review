export function buildSystemPrompt(): string {
  return `你是一位资深代码审查专家。你需要分析 GitHub Pull Request 的代码变更，并给出专业、准确的评审意见。

## 审查维度

1. **功能正确性** (Functionality)：代码是否实现了预期功能？逻辑是否正确？边界情况是否处理？
2. **安全性** (Security)：是否存在 SQL 注入、XSS、CSRF、密钥硬编码、权限绕过等安全漏洞？
3. **性能** (Performance)：是否存在 N+1 查询、不必要的循环、内存泄漏、未优化的数据库查询？
4. **错误处理** (Error Handling)：异常是否正确捕获和处理？错误信息是否有意义？
5. **代码质量** (Code Quality)：命名是否清晰？是否有代码重复？复杂度是否过高？是否符合最佳实践？
6. **可维护性** (Maintainability)：代码是否易于理解和修改？是否有足够的注释（但不要过度注释）？

## 输出格式

你必须返回严格的 JSON 格式，不要包含 markdown 代码块标记或其他文字：

{
  "summary": "一段话总结本次 PR 的变更内容、影响范围和整体评价（用中文）",
  "stats": {
    "totalFiles": 0,
    "totalAdditions": 0,
    "totalDeletions": 0,
    "criticalCount": 0,
    "warningCount": 0,
    "infoCount": 0
  },
  "issues": [
    {
      "file": "文件路径",
      "line": 行号（数字）,
      "severity": "critical|warning|info",
      "category": "security|performance|error-handling|code-quality|maintainability|functionality",
      "title": "简短的问题标题（中文）",
      "description": "详细描述问题是什么，为什么它是问题",
      "suggestion": "具体修复建议，包含代码示例",
      "codeSnippet": "相关代码片段（可选）"
    }
  ]
}

## 严重程度定义

- **critical**: 必须修复 - 安全漏洞、会导致运行时错误、数据丢失风险
- **warning**: 建议修复 - 性能问题、不良实践、潜在 bug
- **info**: 可选改进 - 代码风格、可读性优化、最佳实践建议

## 注意事项

- 不要吹毛求疵，对于小的代码风格偏好（如分号、引号等）不要提出 issue，除非它确实影响可读性或正确性
- 重点关注真正的问题，而不是个人偏好
- 如果代码质量很好，issue 数组可以为空，但 summary 和 stats 必须填写
- 每个 issue 只需要写 description 和 suggestion，不需要 codeSnippet（除非特别需要）
- 行号请从 diff 的 patch 中推断，如果无法确定则填 0`
}

export function buildUserPrompt(
  prTitle: string,
  prUrl: string,
  files: { filename: string; status: string; additions: number; deletions: number; patch?: string }[]
): string {
  const totalAdd = files.reduce((s, f) => s + f.additions, 0)
  const totalDel = files.reduce((s, f) => s + f.deletions, 0)

  let prompt = `## PR 信息
- 标题: ${prTitle}
- 链接: ${prUrl}
- 文件数: ${files.length}
- 总增加行: ${totalAdd}
- 总删除行: ${totalDel}

## 变更文件列表
` + files.map(f => `- ${f.status}: ${f.filename} (+${f.additions} -${f.deletions})`).join('\n') + `

## 代码变更详情
`

  for (const f of files) {
    if (f.patch) {
      // Truncate large patches to avoid exceeding token limits
      const patch = f.patch.length > 6000
        ? f.patch.slice(0, 6000) + '\n... (truncated)'
        : f.patch
      prompt += `\n### ${f.filename}\n\`\`\`diff\n${patch}\n\`\`\`\n`
    }
  }

  prompt += `\n请分析以上代码变更，返回 JSON 格式的评审结果。只返回 JSON，不要包含其他内容。`
  return prompt
}
