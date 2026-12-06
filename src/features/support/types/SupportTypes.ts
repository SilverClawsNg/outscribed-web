export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export interface UseCaseItem {
  id: number
  title: string
  description: string
}

export interface UseCaseDto {
  id: number
  slug: string
  title: string
  avatar?: string
  situation: string
  approach: string
  whyItWorks: string
}
