interface ProjectMetadata {
  id: string
  name: string
  category: string
  runtime: string
  description: string
  descriptionZh: string
  repo: string
  docsUrl?: string
  lastVerified: string
}

export interface AuthoredProject extends ProjectMetadata {
  authored: true
  localOnly?: boolean
}

type Translation = Record<'en' | 'zh', string>

export interface GeneratedProjectCandidate extends ProjectMetadata {
  authored?: false
  commands: string[]
  example: Translation
  architecture: Translation
  question: Translation
  answer: Translation
  inDevelopment?: Translation
}

export type ProjectCandidate = GeneratedProjectCandidate | AuthoredProject
