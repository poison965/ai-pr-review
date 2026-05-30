# AI PR Review - 智能代码评审助手

基于 DeepSeek 大模型的 GitHub Pull Request 智能评审工具。输入 PR 链接，自动获取代码变更，AI 分析并生成专业的代码评审报告。

## 功能特性

- **PR 变更总结**：AI 自动概括 PR 的变更内容和影响范围
- **风险代码识别**：按 critical / warning / info 三级标记潜在问题
- **Review 建议生成**：针对每个问题提供具体修复建议
- **多维度分析**：覆盖安全性、性能、错误处理、代码质量、可维护性、功能正确性
- **历史记录**：本地保存最近 10 次分析记录
- **报告导出**：支持复制到剪贴板或导出为 Markdown 文件
- **隐私优先**：所有数据（API Key、分析记录）仅存储在浏览器 localStorage

## 技术栈

| 技术 | 说明 |
|------|------|
| React 18 + TypeScript | 前端框架 |
| Vite 8 | 构建工具 |
| Tailwind CSS 3 | 样式方案 |
| lucide-react | 图标库 |
| OpenAI SDK | DeepSeek API 调用（兼容 OpenAI 格式） |
| GitHub REST API | PR 数据获取 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 使用说明

1. 打开应用，点击右上角齿轮图标进入设置
2. 填入 **DeepSeek API Key**（必填）和 **GitHub Token**（可选，公开仓库无需填写）
3. 粘贴 GitHub PR 链接，点击「开始分析」
4. 等待 AI 分析完成（约 10-30 秒），查看评审报告

## 模型选择

本项目使用 **DeepSeek Chat（deepseek-chat）** 模型进行代码评审。选择理由：

- 兼容 OpenAI SDK 格式，零迁移成本
- 代码理解能力强，支持多种编程语言
- 上下文窗口大（64K tokens），支持大型 PR diff
- 性价比高，适合个人开发者和中小团队

## 上下文获取方式

系统通过以下步骤获取分析所需的完整上下文：

1. **PR 元信息**：通过 GitHub REST API `GET /repos/{owner}/{repo}/pulls/{number}` 获取 PR 标题、描述等基本信息
2. **文件变更列表**：通过 `GET /repos/{owner}/{repo}/pulls/{number}/files` 获取所有变更文件及其 `patch`（unified diff 格式）
3. **上下文组装**：将 PR 信息 + 变更统计 + 完整 diff 组装为 prompt，发给 DeepSeek 进行分析

## 架构设计

```
用户输入 PR URL → 解析 owner/repo/number
                  → GitHub API 获取 PR 详情 + 文件 diff
                  → DeepSeek API 分析代码变更
                  → 解析 AI 返回的结构化 JSON
                  → 渲染报告页面
```

- **纯前端架构**：无需后端服务器，API 调用直接从浏览器发起
- **Token 安全**：API Key 仅存储在 localStorage，不上传任何服务器
- **错误处理**：GitHub API 限流、网络异常、AI 返回格式异常均有兜底处理

## 未来扩展方向

1. **CI/CD 集成**：通过 GitHub Actions / Webhook 自动触发 PR 评审
2. **多模型支持**：支持用户切换不同 AI 模型（GPT-4、Claude 等）
3. **自定义规则**：允许用户配置团队特定的代码规范检查规则
4. **增量分析**：PR 更新时只分析变更的部分，减少重复分析
5. **RAG 增强**：通过检索项目历史 Review 记录，生成更符合团队偏好的评审意见
6. **Inline Comments**：直接在 PR 的 Files Changed 页面添加行级评论
7. **批量分析**：支持一次分析多个 PR 或整个 Repo

## 依赖说明

| 包名 | 用途 | 许可证 |
|------|------|--------|
| react / react-dom | UI 框架 | MIT |
| typescript | 类型系统 | Apache-2.0 |
| vite | 构建工具 | MIT |
| tailwindcss | CSS 框架 | MIT |
| lucide-react | 图标库 | ISC |
| openai | DeepSeek API 调用 | Apache-2.0 |
| clsx | 条件类名合并 | MIT |
| tailwind-merge | Tailwind 类名去重 | MIT |

本项目所有代码为原创实现。
