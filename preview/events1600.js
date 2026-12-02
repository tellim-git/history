/** 1600 map (page c) historical events — mirrored from src/data/historicalEvents/events1600.ts */
import { MONARCH_PERSON_EVENTS } from "./monarchPersonEvents.js";

const EVENTS_PAGE_C_MAP = [
  {
    id: "east-india-company-1600",
    pageId: "c",
    latitude: 51.5074,
    longitude: -0.1278,
    markerType: "ship",
    shipStyle: "east-india-galleon",
    tooltip: "1600년 · 동인도 회사",
    title: "동인도 회사 설립",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "엘리자베스 1세", nameEn: "Elizabeth I", description: "동인도 회사 설립을 승인한 잉글랜드 여왕" },
      ],
    },
    background:
      "대항해 시대 이후 유럽 국가들은 아시아의 향신료, 비단, 면직물 등을 확보하기 위해 해상 무역 경쟁을 벌였다. 영국 역시 포르투갈과 네덜란드 등의 상업 세력에 대응하여 아시아 무역에 진출하고자 하였다.",
    description:
      "1600년 12월 31일, 엘리자베스 1세는 영국 상인들에게 왕실 특허장을 부여하여 동인도 회사의 설립을 승인하였다.\n\n동인도 회사는 동방 무역에 대한 독점권을 부여받았으며, 이후 인도를 중심으로 교역 거점과 상업 활동을 확대하였다.",
    significance:
      "영국의 해외 무역과 중상주의적 경제 발전에 기여하였다. 이후 동인도 회사는 단순한 무역 회사를 넘어 군사적·정치적 권력을 확보하였으며, 영국의 인도 식민 지배와 제국주의적 팽창의 기반이 되었다.",
    sidebar: {
      subtitle: "ENGLAND — COLONIAL TRADE",
      displayYear: 1600,
      title: "동인도 회사 설립",
      personEnglish: "East India Company",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "thirty-years-war-1618",
    pageId: "c",
    latitude: 50.0755,
    longitude: 14.4378,
    markerType: "point",
    pointStyle: "thirty-years-war",
    tooltip: "1618년 · 30년 전쟁",
    title: "30년 전쟁",
    background:
      "1555년 아우쿠스부르크 화의 이후에도 신성 로마 제국 내부의 가톨릭과 개신교 세력 사이의 갈등은 지속되었다. 합스부르크 왕가의 권력 강화와 종교적 대립이 전쟁의 배경이 되었다.",
    incident: {
      heading: "전쟁의 발발",
      body:
        "1618년 보헤미아의 개신교 귀족들이 가톨릭계 합스부르크 왕가의 통치에 반발하여 프라하 창문 투척 사건을 일으켰다. 이를 계기로 30년 전쟁이 시작되었다.",
    },
    warChronology: {
      phases: [
        { period: "1618–1625", label: "보헤미아·팔츠 단계" },
        { period: "1625–1629", label: "덴마크의 개입" },
        { period: "1630–1635", label: "스웨덴의 개입" },
        { period: "1635–1648", label: "프랑스의 본격적인 개입" },
      ],
    },
    development:
      "초기에는 가톨릭과 개신교 사이의 종교전쟁 성격이 강했으나, 점차 유럽 국가들의 정치적 패권 경쟁으로 확대되었다.\n\n가톨릭 국가였던 프랑스도 합스부르크 왕가를 견제하기 위해 전쟁에 참여하였다.",
    significance:
      "전쟁으로 신성 로마 제국의 여러 지역이 심각한 인명 피해와 경제적 황폐화를 겪었다.\n\n1648년 베스트팔렌 조약으로 전쟁이 종결되었으며, 유럽의 종교적·정치적 질서가 재편되었다.",
    sidebar: {
      subtitle: "HOLY ROMAN EMPIRE — RELIGIOUS WARFARE",
      displayYear: 1618,
      title: "30년 전쟁",
      personEnglish: "Thirty Years' War",
      periodLabel: "전쟁 기간",
      warPeriod: "1618–1648",
      backgroundHeading: "역사적 배경",
      developmentHeading: "전쟁의 전개",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "mayflower-compact-1620",
    pageId: "c",
    latitude: 50.18,
    longitude: -6.35,
    markerType: "ship",
    shipStyle: "mayflower",
    tooltip: "1620년 · 메이플라워 서약",
    title: "메이플라워 서약",
    locationCallout: {
      items: [
        { label: "출발 지역", value: "영국 플리머스" },
        { label: "사건 발생 지역", value: "북아메리카 케이프코드 인근" },
      ],
    },
    background:
      "영국의 종교적 갈등 속에서 일부 분리주의 청교도들은 자신들의 신앙을 자유롭게 실천할 수 있는 새로운 정착지를 찾고자 하였다.\n\n1620년 이들은 다른 이주민들과 함께 메이플라워호를 타고 북아메리카로 향하였다.",
    description:
      "1620년 11월, 메이플라워호가 북아메리카에 도착한 뒤 남성 승객 41명이 공동체의 질서와 자치 운영을 위한 메이플라워 서약에 서명하였다.\n\n이들은 공동체의 이익을 위한 법률을 제정하고 이에 따르기로 약속하였다. 이후 플리머스 식민지를 건설하였다.",
    conceptCallout: {
      heading: "핵심 개념",
      items: ["공동체의 합의", "자치 정부", "법률에 따른 공동체 운영"],
    },
    significance:
      "메이플라워 서약은 북아메리카 영국 식민지에서 합의에 기반한 자치 정치의 초기 사례로 평가된다.\n\n다만 당시의 정치 참여는 모든 주민에게 보장된 것이 아니었으며, 이후 유럽인의 식민지 확대는 북아메리카 원주민 사회에도 큰 영향을 미쳤다.",
    sidebar: {
      subtitle: "ENGLAND — COLONIAL SETTLEMENT",
      displayYear: 1620,
      title: "메이플라워 서약",
      personEnglish: "Mayflower Compact",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "peace-of-westphalia-1648",
    pageId: "c",
    latitude: 51.9607,
    longitude: 7.6261,
    markerType: "point",
    pointStyle: "westphalia-treaty",
    tooltip: "1648년 · 베스트팔렌 조약",
    title: "베스트팔렌 조약",
    locationCallout: {
      items: [{ label: "체결 지역", value: "뮌스터 및 오스나브뤼크" }],
    },
    background:
      "1618년부터 이어진 30년 전쟁으로 유럽의 여러 국가와 신성 로마 제국이 심각한 피해를 입었다.\n\n장기간의 전쟁을 종결하고 유럽의 종교적·정치적 갈등을 해결하기 위한 평화 협상이 진행되었다.",
    description: "1648년 뮌스터와 오스나브뤼크에서 평화 조약이 체결되면서 30년 전쟁이 종결되었다.",
    provisions: {
      heading: "주요 조약 내용",
      items: [
        "30년 전쟁 종결",
        "가톨릭과 루터파뿐만 아니라 칼뱅파의 법적 지위 인정",
        "신성 로마 제국 내 제후들의 정치적 권한 확대",
        "네덜란드의 독립 공식 인정",
        "스위스의 신성 로마 제국으로부터의 독립적 지위 인정",
        "프랑스와 스웨덴의 영향력 확대",
      ],
    },
    aftermath: {
      heading: "네덜란드 독립",
      body: "네덜란드 독립은 같은 해 체결된 뮌스터 평화 조약을 통해 공식적으로 인정되었다.",
    },
    highlightCallout: {
      heading: "핵심 문구",
      body: "근대 국제 질서의 형성",
    },
    significance:
      "유럽의 장기간에 걸친 종교전쟁을 종결하고 새로운 국제 정치 질서의 형성에 중요한 계기가 되었다.\n\n국가의 주권과 외교적 독립성을 중시하는 근대 국제 질서의 발전에 중요한 사건으로 평가된다.",
    sidebar: {
      subtitle: "EUROPE — PEACE & DIPLOMACY",
      displayYear: 1648,
      title: "베스트팔렌 조약",
      personEnglish: "Peace of Westphalia",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "revocation-edict-nantes-1685",
    pageId: "c",
    latitude: 48.4047,
    longitude: 2.7016,
    markerType: "point",
    pointStyle: "fontainebleau-revocation",
    tooltip: "1685년 · 낭트 칙령 폐지",
    title: "낭트 칙령 폐지",
    patronage: {
      heading: "관련 칙령",
      body: "퐁텐블로 칙령",
    },
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "루이 14세", nameEn: "Louis XIV", description: "낭트 칙령을 폐지한 프랑스 국왕" },
      ],
    },
    background:
      "1598년 앙리 4세는 낭트 칙령을 반포하여 위그노에게 제한적인 종교적 자유와 권리를 보장하고 프랑스 종교전쟁을 종결하였다.\n\n그러나 절대왕정을 강화한 루이 14세는 가톨릭을 중심으로 프랑스의 종교적 통일을 이루고자 하였다.",
    description:
      "1685년 루이 14세는 퐁텐블로 칙령을 반포하여 낭트 칙령을 폐지하였다.\n\n개신교 예배가 금지되고 교회가 철거되었으며, 위그노들은 가톨릭으로의 개종을 강요받았다.\n\n많은 위그노가 영국, 네덜란드, 독일 지역, 스위스 등으로 이주하였다.",
    conceptCallout: {
      heading: "핵심 개념",
      items: ["절대왕정", "종교적 통일 정책", "위그노의 해외 이주"],
    },
    significance:
      "절대왕정 아래에서 종교적 통일을 추구한 대표적인 사건이다.\n\n상공업자와 숙련 기술자를 포함한 위그노의 해외 이주는 프랑스의 일부 산업에 손실을 초래하였으며, 이들을 받아들인 유럽 국가들의 경제와 기술 발전에도 영향을 주었다.",
    sidebar: {
      subtitle: "FRANCE — RELIGIOUS POLICY",
      displayYear: 1685,
      title: "낭트 칙령 폐지",
      personEnglish: "Revocation of the Edict of Nantes",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "netherlands-independence-1648",
    pageId: "c",
    latitude: 52.0705,
    longitude: 4.3007,
    markerType: "point",
    pointStyle: "dutch-independence",
    tooltip: "1568년 · 네덜란드 독립",
    title: "네덜란드 독립",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "빌럼 1세", nameEn: "William I", description: "네덜란드 독립운동을 이끈 오라녜 공" },
        { nameKo: "필리페 2세", nameEn: "Philip II", description: "네덜란드 지배를 강화한 에스파냐 국왕" },
      ],
    },
    background:
      "네덜란드 지역은 에스파냐 합스부르크 왕조의 지배를 받고 있었다. 필리페 2세의 가톨릭 중심 종교 정책과 중앙집권 강화에 대한 반발이 독립운동으로 이어졌다.",
    warChronology: {
      layout: "vertical",
      phases: [
        { period: "1568년", label: "네덜란드 독립전쟁 발발" },
        { period: "1579년", label: "북부 지역의 위트레흐트 동맹 결성" },
        { period: "1581년", label: "필리페 2세의 통치권 부정" },
        { period: "1609년", label: "에스파냐와 12년 휴전 협정 체결" },
        { period: "1648년", label: "뮌스터 평화 조약을 통해 에스파냐가 네덜란드의 독립을 공식 인정" },
      ],
    },
    conceptCallout: {
      heading: "핵심 키워드",
      items: ["80년 전쟁", "네덜란드 공화국", "해상 무역"],
    },
    significance:
      "네덜란드 공화국은 에스파냐로부터 독립을 공식적으로 인정받았다. 해상 무역과 금융업을 중심으로 성장하여 17세기 유럽의 주요 상업 국가로 발전하였다.",
    sidebar: {
      subtitle: "NETHERLANDS — INDEPENDENCE",
      displayYear: 1568,
      title: "네덜란드 독립",
      personEnglish: "Dutch Independence",
      periodLabel: "전쟁 기간",
      warPeriod: "1568–1648",
      backgroundHeading: "역사적 배경",
      developmentHeading: "독립 과정",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
];

/** Map pins + monarch person archive (page c). */
export const EVENTS_PAGE_C = [...EVENTS_PAGE_C_MAP, ...MONARCH_PERSON_EVENTS];