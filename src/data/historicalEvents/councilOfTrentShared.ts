/** Shared map pin + core copy for Council of Trent (1500 & 1600 map references). */
export const COUNCIL_OF_TRENT_MAP = {
  latitude: 46.067,
  longitude: 11.121,
  actualLocation: "이탈리아 북부 트렌토",
  markerType: "point" as const,
  pointStyle: "trent-cathedral" as const,
  title: "트리엔트 공의회",
  personEnglish: "Council of Trent",
  category: "종교개혁",
  tooltip: "1545년 · 트리엔트 공의회",
  keyFigures: {
    heading: "주요 인물",
    figures: [
      {
        nameKo: "교황 바오로 3세",
        nameEn: "Paul III",
        description: "트리엔트 공의회를 소집한 교황",
      },
    ],
  },
  sidebarSubtitle: "CATHOLIC CHURCH — CATHOLIC REFORMATION",
  councilPeriod: "1545–1563",
};