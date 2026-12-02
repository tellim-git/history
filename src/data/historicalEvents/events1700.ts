import type { HistoricalEvent } from "./types";

export const EVENTS_PAGE_D: HistoricalEvent[] = [
  {
    id: "war-austrian-succession-1740",
    era: 1700,
    pageId: "d",
    year: 1740,
    country: "오스트리아",
    countryEnglish: "AUSTRIA",
    title: "오스트리아 왕위 계승 전쟁",
    personEnglish: "War of the Austrian Succession",
    category: "전쟁",
    markerType: "point",
    pointStyle: "austrian-succession-crown",
    latitude: 48.2082,
    longitude: 16.3738,
    actualLocation: "오스트리아 빈",
    isSymbolicLocation: false,
    tooltip: "1740년 · 오스트리아 왕위 계승 전쟁",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        {
          nameKo: "마리아 테레지아",
          nameEn: "Maria Theresa",
          description: "오스트리아 합스부르크 왕가의 군주",
        },
        {
          nameKo: "프리드리히 2세",
          nameEn: "Frederick II",
          description: "프로이센의 국왕",
        },
        {
          nameKo: "카를 6세",
          nameEn: "Charles VI",
          description: "신성 로마 제국 황제이자 마리아 테레지아의 아버지",
        },
      ],
    },
    background:
      "신성 로마 제국 황제 카를 6세는 1713년 국사조칙을 발표하여 딸인 마리아 테레지아가 합스부르크 왕가의 영토를 상속받을 수 있도록 하였다.\n\n그러나 1740년 카를 6세가 사망하자 유럽의 여러 군주가 마리아 테레지아의 계승권에 이의를 제기하거나 합스부르크 영토를 차지하고자 하였다.",
    incident: {
      heading: "전쟁의 발발",
      body:
        "1740년 프로이센의 프리드리히 2세가 오스트리아의 슐레지엔 지방을 침공하면서 전쟁이 시작되었다.\n\n슐레지엔은 풍부한 자원과 발달한 산업을 보유한 경제적으로 중요한 지역이었다.",
    },
    warFactionCards: {
      heading: "주요 대립 세력",
      note: "전쟁 과정에서 국가별 이해관계와 동맹 관계에는 변화가 있었다.",
      sides: [
        {
          nameKo: "오스트리아 측",
          nameEn: "Austrian coalition",
          nations: ["오스트리아", "영국", "네덜란드"],
          variant: "primary",
        },
        {
          nameKo: "프로이센 측 주요 세력",
          nameEn: "Prussian coalition",
          nations: ["프로이센", "프랑스", "바이에른"],
          variant: "secondary",
        },
      ],
    },
    description: "",
    outcome:
      "1748년 아헨 조약을 통해 전쟁이 종결되었다.\n\n· 마리아 테레지아의 합스부르크 영토 계승권 인정\n· 프로이센의 슐레지엔 영유권 유지\n· 프로이센의 유럽 내 영향력 확대",
    significance:
      "프로이센이 유럽의 주요 강대국으로 성장하는 계기가 되었다.\n\n오스트리아는 슐레지엔을 되찾고자 하였으며, 양국의 지속적인 대립은 이후 7년 전쟁의 주요 원인이 되었다.",
    conceptCallout: {
      heading: "핵심 키워드",
      items: ["왕위 계승권", "슐레지엔", "아헨 조약"],
    },
    sidebar: {
      subtitle: "AUSTRIA & PRUSSIA — DYNASTIC WARFARE",
      displayYear: 1740,
      title: "오스트리아 왕위 계승 전쟁",
      personEnglish: "War of the Austrian Succession",
      warPeriod: "1740–1748",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "전쟁의 결과",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "seven-years-war-1756",
    era: 1700,
    pageId: "d",
    year: 1756,
    country: "프로이센",
    countryEnglish: "PRUSSIA",
    title: "7년 전쟁",
    personEnglish: "Seven Years' War",
    category: "전쟁",
    markerType: "point",
    pointStyle: "seven-years-war-shield",
    latitude: 52.52,
    longitude: 13.405,
    actualLocation: "프로이센 베를린",
    isSymbolicLocation: false,
    tooltip: "1756년 · 7년 전쟁",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        {
          nameKo: "프리드리히 2세",
          nameEn: "Frederick II",
          description: "프로이센의 국왕",
        },
        {
          nameKo: "마리아 테레지아",
          nameEn: "Maria Theresa",
          description: "오스트리아의 군주",
        },
        {
          nameKo: "루이 15세",
          nameEn: "Louis XV",
          description: "프랑스의 국왕",
        },
      ],
    },
    background:
      "오스트리아 왕위 계승 전쟁 이후 마리아 테레지아는 프로이센에 빼앗긴 슐레지엔 지방을 되찾고자 하였다.\n\n동시에 영국과 프랑스는 북아메리카와 인도 등에서 식민지와 해외 무역을 둘러싸고 경쟁하였다.",
    incident: {
      heading: "외교 혁명 — 1756년",
      body:
        "기존의 유럽 동맹 관계가 크게 변화하였다.\n\n오스트리아는 오랫동안 경쟁 관계에 있었던 프랑스와 동맹을 맺었으며, 영국은 프로이센과 협력하였다. 이러한 동맹 관계의 변화를 외교 혁명이라고 한다.",
    },
    warFactionCards: {
      heading: "주요 대립 세력",
      sides: [
        {
          nameKo: "영국·프로이센 측",
          nameEn: "Anglo-Prussian coalition",
          nations: ["영국", "프로이센", "하노버"],
          variant: "primary",
        },
        {
          nameKo: "오스트리아·프랑스 측",
          nameEn: "Austro-French coalition",
          nations: ["오스트리아", "프랑스", "러시아", "작센", "스웨덴"],
          variant: "secondary",
        },
      ],
      note: "러시아는 전쟁 후반인 1762년에 전쟁에서 이탈하였다.",
    },
    development:
      "1756년 프로이센이 작센을 침공하면서 유럽에서 본격적인 전쟁이 시작되었다. 전쟁은 유럽뿐 아니라 북아메리카, 인도, 카리브해 등으로 확대되었다.\n\n유럽에서는 오스트리아와 프로이센의 대립이 중심이 되었으며, 해외에서는 영국과 프랑스의 식민지 경쟁이 중심이 되었다.",
    description: "",
    treatyHighlights: {
      heading: "1763년 조약",
      treaties: [
        {
          title: "파리 조약",
          items: [
            "영국이 프랑스로부터 캐나다를 획득",
            "영국의 북아메리카 및 인도에서의 영향력 확대",
            "프랑스의 해외 식민지 세력 약화",
          ],
        },
        {
          title: "후베르투스부르크 조약",
          items: [
            "프로이센의 슐레지엔 영유권 유지",
            "오스트리아의 슐레지엔 회복 실패",
            "프로이센의 강대국 지위 확립",
          ],
        },
      ],
    },
    significance:
      "영국이 세계적인 해상 및 식민지 강국으로 성장하는 중요한 계기가 되었다.\n\n프로이센은 유럽의 주요 강대국으로서 지위를 확립하였다.\n\n또한 전쟁으로 인한 영국과 프랑스의 재정 부담은 이후 미국 독립혁명과 프랑스 혁명의 배경 중 하나가 되었다.",
    conceptCallout: {
      heading: "핵심 키워드",
      items: ["외교 혁명", "식민지 경쟁", "파리 조약", "프로이센의 성장"],
    },
    sidebar: {
      subtitle: "EUROPE — GLOBAL WARFARE",
      displayYear: 1756,
      title: "7년 전쟁",
      personEnglish: "Seven Years' War",
      warPeriod: "1756–1763",
      backgroundHeading: "역사적 배경",
      developmentHeading: "전쟁의 전개",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "전쟁의 결과 — 1763년",
      significanceHeading: "역사적 의의",
    },
  },
];