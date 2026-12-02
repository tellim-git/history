import { REFORMATION_ARCHIVE_LAYOUT } from "./reformationArchiveLayout";
import type { HistoricalEvent } from "./types";

const { columnX, portraitCenterYs } = REFORMATION_ARCHIVE_LAYOUT;

export const REFORMATION_PERSON_EVENTS: HistoricalEvent[] = [
  {
    id: "reformation-martin-luther",
    era: 1500,
    pageId: "b",
    year: 1517,
    country: "독일",
    countryEnglish: "GERMANY",
    title: "마르틴 루터",
    personEnglish: "Martin Luther",
    category: "종교개혁",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[0] },
    archiveLabel: { nameKo: "마르틴 루터", nameEn: "MARTIN LUTHER" },
    actualLocation: "독일 비텐베르크",
    isSymbolicLocation: true,
    tooltip: "마르틴 루터",
    personArchive: {
      portrait: "martin-luther",
      panel: { mainTitle: "종교개혁", mainTitleEn: "The Protestant Reformation" },
      profile: {
        lifespan: "1483–1546",
        representativeYear: 1517,
        region: "독일 비텐베르크",
        reformationType: "루터파 종교개혁",
      },
      ideasHeading: "핵심 사상",
      ideas: [
        {
          title: "이신칭의",
          body: "인간은 자신의 공로나 면벌부가 아니라 하나님의 은총과 신앙을 통해 의롭게 된다고 주장하였다.",
        },
        {
          title: "성서 중심주의",
          body: "성서를 신앙의 최고 권위로 강조하였다.",
        },
        {
          title: "만인사제설",
          body: "모든 신자가 하나님 앞에서 영적으로 동등하며, 성직자만이 신과 인간을 연결할 수 있다는 관념에 반대하였다.",
        },
      ],
      activitiesHeading: "주요 활동",
      activities: [
        "1517년 95개조 반박문 발표",
        "1521년 보름스 제국의회에서 자신의 주장을 철회하지 않음",
        "독일어 성서 번역",
        "루터파 개신교의 형성",
      ],
    },
    background:
      "가톨릭교회의 면벌부 판매와 성직자의 부패에 반발하여 종교개혁을 시작하였다. 교황과 교회의 권위보다 성서와 신앙의 중요성을 강조하였다.",
    description: "",
    significance:
      "가톨릭교회의 종교적 권위에 도전하고 개신교 종교개혁의 확산을 이끌었다. 독일을 중심으로 루터파 교회가 발전하였으며 유럽의 종교적·정치적 질서에 큰 변화를 가져왔다.",
    sidebar: {
      subtitle: "GERMANY — THE REFORMATION",
      displayYear: 1517,
      title: "마르틴 루터",
      backgroundHeading: "종교개혁의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "reformation-john-calvin",
    era: 1500,
    pageId: "b",
    year: 1536,
    country: "스위스",
    countryEnglish: "SWITZERLAND",
    title: "장 칼뱅",
    personEnglish: "John Calvin",
    category: "종교개혁",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[1] },
    archiveLabel: { nameKo: "장 칼뱅", nameEn: "JOHN CALVIN" },
    actualLocation: "스위스 제네바",
    isSymbolicLocation: true,
    tooltip: "장 칼뱅",
    personArchive: {
      portrait: "john-calvin",
      panel: { mainTitle: "종교개혁", mainTitleEn: "The Protestant Reformation" },
      profile: {
        lifespan: "1509–1564",
        representativeYear: 1536,
        region: "스위스 제네바",
        reformationType: "칼뱅파 종교개혁",
      },
      ideasHeading: "핵심 사상",
      ideas: [
        {
          title: "예정설",
          body: "인간의 구원은 하나님의 주권적 결정에 달려 있다고 보았다.",
        },
        {
          title: "성서 중심주의",
          body: "성서를 신앙과 생활의 기준으로 강조하였다.",
        },
        {
          title: "직업 소명설",
          body: "자신의 직업과 일상생활에 성실하게 임하는 것을 신앙생활의 중요한 부분으로 보았다.",
        },
        {
          title: "금욕과 절제",
          body: "사치와 방종을 경계하고 엄격한 도덕적 규율과 절제된 생활을 강조하였다.",
        },
      ],
      activitiesHeading: "주요 활동",
      activities: [
        "1536년 『기독교 강요』 출간",
        "스위스 제네바를 중심으로 종교개혁 추진",
        "개혁교회의 교리와 조직 정비",
        "교육과 종교적 규율 강화",
      ],
    },
    background:
      "프랑스 출신의 종교개혁가인 칼뱅은 가톨릭교회의 교리와 제도를 비판하고 스위스 제네바를 중심으로 종교개혁을 추진하였다.",
    description: "",
    significance:
      "칼뱅의 종교개혁 사상은 스위스를 넘어 유럽 전역으로 확산되었다. 프랑스의 위그노, 스코틀랜드의 장로교, 잉글랜드의 청교도 형성에 영향을 주었다. 칼뱅파의 직업 소명과 절제에 대한 사상은 이후 근대 자본주의의 발전과 관련하여 논의되기도 하였다.",
    sidebar: {
      subtitle: "SWITZERLAND — THE REFORMATION",
      displayYear: 1536,
      title: "장 칼뱅",
      backgroundHeading: "종교개혁의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "reformation-henry-viii",
    era: 1500,
    pageId: "b",
    year: 1534,
    country: "잉글랜드",
    countryEnglish: "ENGLAND",
    title: "헨리 8세",
    personEnglish: "Henry VIII",
    category: "종교개혁",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[2] },
    archiveLabel: { nameKo: "헨리 8세", nameEn: "HENRY VIII" },
    actualLocation: "영국 런던",
    isSymbolicLocation: true,
    tooltip: "헨리 8세",
    personArchive: {
      portrait: "henry-viii",
      panel: { mainTitle: "종교개혁", mainTitleEn: "The Protestant Reformation" },
      profile: {
        lifespan: "1491–1547",
        representativeYear: 1534,
        region: "영국 런던",
        reformationType: "영국의 종교개혁",
      },
      ideasHeading: "종교개혁의 특징",
      ideas: [
        {
          title: "왕권 중심의 종교개혁",
          body: "국왕을 잉글랜드 교회의 최고 수장으로 규정하였다.",
        },
        {
          title: "교황권으로부터의 독립",
          body: "로마 교황의 종교적 관할권을 부정하였다.",
        },
        {
          title: "교회 제도 개편",
          body: "수도원을 해산하고 교회의 재산과 조직을 재편하였다.",
        },
        {
          title: "정치적 성격",
          body: "루터와 칼뱅의 종교개혁과 달리 신학적 교리보다 왕권과 정치적 목적이 중요한 출발점이었다.",
        },
      ],
      activitiesHeading: "주요 활동",
      activities: [
        "1534년 수장법 제정",
        "로마 교황권과 결별",
        "잉글랜드 교회에 대한 국왕의 통치권 확립",
        "수도원 해산 및 재산 몰수",
      ],
    },
    background:
      "헨리 8세는 왕위 계승 문제를 해결하기 위해 아라곤의 캐서린과의 혼인 무효를 추진하였다. 교황이 이를 승인하지 않자 로마 가톨릭교회의 권위에서 벗어나 독자적인 교회 체제를 구축하고자 하였다.",
    description: "",
    significance:
      "영국 국교회 형성의 기반을 마련하고 국왕의 정치적·종교적 권한을 강화하였다. 헨리 8세 시대에는 가톨릭의 전통적인 교리가 상당 부분 유지되었으며, 이후 엘리자베스 1세가 1559년 수장법과 통일법을 통해 영국 국교회의 제도적 기반을 정비하였다.",
    sidebar: {
      subtitle: "ENGLAND — THE REFORMATION",
      displayYear: 1534,
      title: "헨리 8세",
      backgroundHeading: "종교개혁의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
];