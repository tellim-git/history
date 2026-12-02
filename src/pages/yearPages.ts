import type { YearKey } from "../timeline/years";
import type { EraId } from "../themes/yearThemes";
import { YEAR_THEMES } from "../themes/yearThemes";

/**
 * Single-page app이지만, 연도마다 별도 "페이지" 컨텍스트로 취급한다.
 * (지도 표식·연도 전용 레이어·콘텐츠는 pageId 단위로 분리)
 */
export type YearPageId = "a" | "b" | "c" | "d";

export interface YearPage {
  year: YearKey;
  /** 연도별 페이지 식별자 (URL·데이터·지도 레이어 키) */
  pageId: YearPageId;
  era: EraId;
}

export const YEAR_PAGES: Record<YearKey, YearPage> = {
  1400: { year: 1400, pageId: "a", era: YEAR_THEMES[1400].era },
  1500: { year: 1500, pageId: "b", era: YEAR_THEMES[1500].era },
  1600: { year: 1600, pageId: "c", era: YEAR_THEMES[1600].era },
  1700: { year: 1700, pageId: "d", era: YEAR_THEMES[1700].era },
};

export function getYearPage(year: YearKey): YearPage {
  return YEAR_PAGES[year];
}

export function pageIdFromYear(year: YearKey): YearPageId {
  return YEAR_PAGES[year].pageId;
}

export function yearFromPageId(pageId: YearPageId): YearKey | undefined {
  const entry = Object.values(YEAR_PAGES).find((p) => p.pageId === pageId);
  return entry?.year;
}