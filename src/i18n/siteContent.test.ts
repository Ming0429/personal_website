import { describe, expect, it } from 'vitest'
import { siteContent } from './siteContent'

describe('Chinese-only site content', () => {
  it('exports one Chinese content object without locale branches', () => {
    expect('nav' in siteContent).toBe(true)
    expect('zh' in siteContent).toBe(false)
    expect('en' in siteContent).toBe(false)
  })

  it('orders capability groups with frontend engineering first', () => {
    expect(siteContent.capabilities.groups.map(({ title }) => title)).toEqual([
      '前端工程',
      'AI 编程工程',
      'AI 与多媒体',
      'Node.js 后端',
      'Next.js / Python 实践（AI 辅助）',
    ])
  })
})
