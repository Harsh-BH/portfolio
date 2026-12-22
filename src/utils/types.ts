import type { StaticImageData } from 'next/image'
import type { IconType } from 'react-icons'

export interface Image {
  src: StaticImageData
}

export interface RoleType {
  label: 'creator' | 'contributor'
  color: string
}

export interface Skill {
  name: string
  icon: IconType
  color: string
}

export interface SkillGroup {
  id: string
  category: string
  skills: Skill[]
}

export interface Project {
  id: string
  title: string
  description: {
    en: string
    fr?: string
  }
  /** Screenshot, shown in the hover preview when there is one. */
  image?: Image
  homepage?: string
  github?: string
  technologies: Skill[]
  tags: string[]
}
