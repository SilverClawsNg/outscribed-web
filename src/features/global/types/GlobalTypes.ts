import type { ContentType, ActivityType, Category, Country, WriterStatus } from '@/utils/enumHelper' // 🎯 Import your clean semantics
import { type TaleListDto } from '@/features/tales/types/TalesTypes' // 🎯 Import your clean semantics
import type { CreatorDto } from '@/features/identity/types/IdentityTypes'
import type { DailyPromptDto } from '@/features/prompting/types/PromptTypes'

export interface TimelineDto {
  id: string
  happenedAt: string
  
  // 🎯 THE FIX: Force strict semantic union matching (remove "| string")
  contentType: ContentType    
  activityType: ActivityType  
  
  contentId: string
  actorId: string
  broadcastId: string | null
  broadcasterUsername: string | null
  payload: Record<string, string> | null
  [key: string]: any 
}

// Helper type for response
export interface GetTimelineResponse {
  timelines: TimelineDto[];
  hasNext: boolean;
  pointer: string | null; 
  anchor: string | null
}

// Helper type for response
export interface GetHomeContentsResponse {
  recentTales: TaleListDto[];
  hotTales: TaleListDto[];
  tags: TagListDto[];
  dailyPrompt: DailyPromptDto;
  categories: CategoryMetricsDto[];
  countries: CountryMetricsDto[];
  prolificWriters: WriterStatsDto[];
  newWriters: WriterStatsDto[];
}

export interface TagListDto {
    tagId: string,
    date: string,
    name: string,
    slug: string,
    talesCounter: number
}

export interface CategoryMetricsDto {
    category: Category,
    talesCounter: number,
}

export interface CountryMetricsDto {
    country: Country,
    talesCounter: number,
}

export interface WriterStatsDto {
    creator: CreatorDto
    onboardedAt: string
}

export interface TagDetailDto {
    tagId: string,
    createdAt: string,
    lastUpdatedAt: string,
    name: string,
    slug: string,
    talesCounter: number,
    totalCounts: number
}

// Helper type for response
export interface GetCountriesResponse {
  countries: CountryMetricsDto[];
}

export interface GetCategoriesResponse {
  categories: CategoryMetricsDto[];
}

// Helper type for response
export interface GetTagsResponse {
  tags: TagListDto[];
  hasNext: boolean;
  pointer: string | null; 
  anchor: string | null
}

export interface TagDto {
  tagId: string; 
  name: string;
}

export interface TagListDto {
  name: string;
  slug: string;
}


// Helper type for response
export interface GetTagsCountResponse {
 talesCounter: number
}
