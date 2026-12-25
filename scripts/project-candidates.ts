import type { ProjectCandidate } from './projects/types.ts'
import { applications } from './projects/applications.ts'
import { authoredProjects } from './projects/authored.ts'
import { frontendLibraries } from './projects/frontendLibraries.ts'
import { runtimeLibraries } from './projects/runtimeLibraries.ts'
import { tooling } from './projects/tooling.ts'

export type { GeneratedProjectCandidate, ProjectCandidate } from './projects/types.ts'

export const projectCandidates: ProjectCandidate[] = [
  ...applications,
  ...authoredProjects,
  ...frontendLibraries,
  ...runtimeLibraries,
  ...tooling
].sort((a, b) => a.id.localeCompare(b.id))
