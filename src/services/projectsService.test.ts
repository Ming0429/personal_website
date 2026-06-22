import { describe, it, expect } from 'vitest'
import { getProjects } from './projectsService'

describe('getProjects', () => {
  it('returns an array of projects with required fields', async () => {
    const projects = await getProjects()
    expect(Array.isArray(projects)).toBe(true)
    expect(projects.length).toBeGreaterThan(0)
    for (const p of projects) {
      expect(typeof p.id).toBe('string')
      expect(typeof p.title).toBe('string')
      expect(Array.isArray(p.tags)).toBe(true)
    }
  })
})
