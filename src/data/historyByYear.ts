import type { YearKey } from "../timeline/years";

export interface YearHistoryContent {
  /** Placeholder slots only — copy to be added later */
  backgroundParagraphs: number;
  eventItems: number;
}

export const historyByYear: Record<YearKey, YearHistoryContent> = {
  1400: { backgroundParagraphs: 4, eventItems: 3 },
  1500: { backgroundParagraphs: 4, eventItems: 3 },
  1600: { backgroundParagraphs: 4, eventItems: 3 },
  1700: { backgroundParagraphs: 4, eventItems: 3 },
};