import type { Category } from "@/utils/enumHelper";

export interface DailyPromptDto {
  dailyPromptId: string;
  activeDate: string;
  text: string;
  suggestedCategory: Category;
  talesCounter: number,
  ishydrated?: boolean | false
}

// Helper type for response
export interface GetPromptsResponse {
  prompts: DailyPromptDto[];
  hasNext: boolean;
  pointer: string | null; 
  anchor: string | null
}

export interface TagsCountDto {
  activeDate: string;
  talesCounter: number
}

// Helper type for response
export interface GetTagsCountResponse {
  tagsCounts: TagsCountDto[];
}