import type { Project } from '../types/project'
import data from '../data/projects.json'

// 当前数据源：本地 JSON。
// 未来切远程 API 时，只改本函数实现，例如：
//   const res = await fetch(`${import.meta.env.VITE_API_BASE}/projects`)
//   return (await res.json()) as Project[]
export async function getProjects(): Promise<Project[]> {
  return data as Project[]
}
