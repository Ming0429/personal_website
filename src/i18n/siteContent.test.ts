import { describe, expect, it } from 'vitest'
import { siteContent } from './siteContent'

describe('Chinese-only site content', () => {
  it('exports one Chinese content object without locale branches', () => {
    expect('nav' in siteContent).toBe(true)
    expect('zh' in siteContent).toBe(false)
    expect('en' in siteContent).toBe(false)
  })
})

