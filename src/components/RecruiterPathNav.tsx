import { BriefcaseBusiness, FolderKanban, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'

type RecruiterPathNavProps = {
  active: 'experience' | 'expertise' | 'projects'
}

const destinations = [
  {
    id: 'experience',
    label: 'Professional Experience',
    description: 'Roles, impact, certifications, and career progression.',
    to: '/professional-experience',
    icon: BriefcaseBusiness,
  },
  {
    id: 'expertise',
    label: 'Expertise & Tech Stack',
    description: 'Cyber capabilities, platforms, and operational tooling.',
    to: '/portfolio#core-tech-stack',
    icon: Layers3,
  },
  {
    id: 'projects',
    label: 'Selected Projects',
    description: 'Systems and security platforms currently in the forge.',
    to: '/projects-in-development',
    icon: FolderKanban,
  },
] as const

export function RecruiterPathNav({ active }: RecruiterPathNavProps) {
  return (
    <nav aria-label="Professional profile sections" className="px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
          Recruiter quick path
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {destinations.map((destination) => {
            const Icon = destination.icon
            const isActive = active === destination.id

            return (
              <Link
                key={destination.id}
                to={destination.to}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex items-start gap-4 rounded-xl border p-4 transition ${
                  isActive
                    ? 'border-green-500 bg-green-500/10'
                    : 'border-gray-200 bg-white hover:-translate-y-0.5 hover:border-green-500 dark:border-gray-800 dark:bg-gray-900'
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-950 text-green-400 dark:bg-gray-800">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block font-bold text-gray-950 group-hover:text-green-600 dark:text-white dark:group-hover:text-green-400">
                    {destination.label}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {destination.description}
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
