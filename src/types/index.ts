export type VizType = "bar" | "number" | "pictograph" | "bubble";

export interface Activity {
  name: string;
  value: number;
  unit: string;
  context?: string;
}

export interface Source {
  label: string;
  url: string;
}

export interface Comparison {
  id: string;
  category: string;
  headline: string;
  verdict: string;
  visualization: VizType;
  activities: Activity[];
  sources: Source[];
}

export const CATEGORIES = [
  "Transportation",
  "Animals & Nature",
  "Medical & Health",
  "Sports & Recreation",
  "Everyday Life",
  "Food & Drink",
  "Weather & Disasters",
  "Occupations",
  "Technology & Modern Life",
] as const;

export type Category = (typeof CATEGORIES)[number];
