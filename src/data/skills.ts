export type Skill = {
  name: string
  icons: string[]
  mark: string | null
  color: string
}

export const skills: Skill[] = [
  { name: 'React', icons: ['fab fa-react'], mark: null, color: 'react' },
  { name: 'TypeScript', icons: [], mark: 'TS', color: 'typescript' },
  { name: 'JavaScript', icons: ['fab fa-js'], mark: null, color: 'javascript' },
  { name: 'Tailwind CSS', icons: ['fas fa-wind'], mark: null, color: 'tailwind' },
  {
    name: 'HTML & CSS',
    icons: ['fab fa-html5', 'fab fa-css3-alt'],
    mark: null,
    color: 'html-css',
  },
  { name: 'Git & GitHub', icons: ['fab fa-github'], mark: null, color: 'github' },
  { name: 'React Router', icons: ['fas fa-route'], mark: null, color: 'router' },
  { name: 'Liferay', icons: ['fas fa-cubes'], mark: null, color: 'liferay' },
  { name: 'Database', icons: ['fas fa-database'], mark: null, color: 'database' },
  { name: 'Gen AI', icons: ['fas fa-brain'], mark: null, color: 'gen-ai' },
  { name: 'Node.js', icons: ['fab fa-node-js'], mark: null, color: 'nodejs' },
  { name: 'API', icons: ['fas fa-plug'], mark: null, color: 'api' },
]
