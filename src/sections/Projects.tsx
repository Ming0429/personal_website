import { ProjectCard } from '../components/ProjectCard'
import { useProjects } from '../hooks/useProjects'

export function Projects() {
  const { data, isLoading, isError } = useProjects()

  return (
    <section id="projects" className="mx-auto min-h-screen max-w-6xl px-6 py-24">
      <h2 className="mb-12 text-4xl font-bold">作品</h2>
      {isLoading && <p className="text-white/60">加载中…</p>}
      {isError && <p className="text-red-400">加载失败，请稍后重试。</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
