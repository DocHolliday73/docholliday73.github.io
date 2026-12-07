export interface Project {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  github: string

  status: 'Completed' | 'In Development' | 'Ongoing'
  
  highlight?: string
  image?: string
  imageAlt?: string
  hasDemo?: boolean
}