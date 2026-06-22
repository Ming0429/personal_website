import { useQuery } from '@tanstack/react-query'
import { getProjects } from '../services/projectsService'

export function useProjects() {
  return useQuery({ queryKey: ['projects'], queryFn: getProjects })
}
