import { MONARCH_ARCHIVE_LAYOUT } from "./monarchArchiveLayout.js";

const { columnX, portraitCenterYs } = MONARCH_ARCHIVE_LAYOUT;

export const MONARCH_PERSON_EVENTS = [
  {
    id: "monarch-elizabeth-i",
    pageId: "c",
    markerType: "person-archive",
    mapSvgPosition: { x: columnX, y: portraitCenterYs[0] },
    title: "엘리자베스 1세",
    personEnglish: "Elizabeth I",
    tooltip: "엘리자베스 1세",
    archiveLabel: { nameKo: "엘리자베스 1세", nameEn: "ELIZABETH I", countryKo: "영국" },
    background:
      "튜더 왕조의 마지막 군주로 영국 국교회를 정비하고 해상 무역과 해외 진출을 확대하였다. 엘리자베스 시대는 영국의 문화와 상업이 발전한 시기로 평가된다.",
    description: "",
    significance: "",
    personArchive: {
      kind: "monarch",
      portrait: "elizabeth-i",
      panel: { mainTitle: "유럽의 군주들", mainTitleEn: "Monarchs of Europe" },
      profile: { lifespan: "1533–1603", reignPeriod: "1558–1603", country: "영국", dynasty: "튜더 왕조" },
      policiesHeading: "주요 정책 및 업적",
      policies: [
        { title: "통일법 반포", yearLabel: "1559년", body: "영국 국교회의 예배 방식과 기도서를 통일하여 종교적 질서를 정비하였다." },
        { title: "무적함대 격파", yearLabel: "1588년", body: "에스파냐의 무적함대 침공을 저지하고 영국의 해상 활동 확대에 기여하였다." },
        { title: "동인도 회사 설립", yearLabel: "1600년", body: "영국 상인들에게 왕실 특허장을 부여하여 아시아 무역에 진출할 수 있도록 지원하였다." },
        {
          title: "제1차 인클로저 운동",
          body: "양모 산업의 성장과 함께 농경지가 목양지로 전환되면서 농민의 이탈과 빈곤 문제가 발생하였다.",
          footnote:
            "인클로저 운동은 엘리자베스 1세 이전부터 진행된 사회경제적 변화이므로 개인의 직접적인 업적이 아닌 시대적 배경으로 구분한다.",
        },
        {
          title: "빈민 구제법",
          yearLabel: "1601년",
          body: "교구를 중심으로 빈민 구제를 제도화하고 구제 비용을 조세로 부담하도록 하였다.",
        },
      ],
      keywordTags: ["영국 국교회", "해상 무역", "튜더 왕조"],
    },
    sidebar: {
      subtitle: "ENGLAND — TUDOR DYNASTY",
      displayYear: 1558,
      title: "엘리자베스 1세",
      personEnglish: "Elizabeth I",
      backgroundHeading: "인물 소개",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "monarch-louis-xiv",
    pageId: "c",
    markerType: "person-archive",
    mapSvgPosition: { x: columnX, y: portraitCenterYs[1] },
    title: "루이 14세",
    personEnglish: "Louis XIV",
    tooltip: "루이 14세",
    archiveLabel: { nameKo: "루이 14세", nameEn: "LOUIS XIV", countryKo: "프랑스" },
    background:
      "태양왕으로 불린 프랑스의 군주로 유럽 절대왕정을 대표하는 인물이다. 왕권 중심의 중앙집권적 통치 체제를 강화하고 프랑스의 정치적·문화적 영향력을 확대하였다.",
    description: "",
    significance: "",
    personArchive: {
      kind: "monarch",
      portrait: "louis-xiv",
      panel: { mainTitle: "유럽의 군주들", mainTitleEn: "Monarchs of Europe" },
      profile: {
        lifespan: "1638–1715",
        reignPeriod: "1643–1715",
        country: "프랑스",
        dynasty: "부르봉 왕조",
        epithet: "태양왕",
      },
      policiesHeading: "주요 정책 및 업적",
      policies: [
        { title: "절대왕정 강화", body: "왕권을 중심으로 국가를 통치하고 귀족과 지방 세력에 대한 통제를 강화하였다." },
        {
          title: "중상주의 정책",
          body: "재무총감 콜베르를 중심으로 국내 제조업을 육성하고 수출을 장려하였다.",
        },
        { title: "베르사유 궁전", body: "베르사유 궁전을 대규모로 확장하고 1682년 왕실과 정부의 중심지로 삼았다." },
        {
          title: "낭트 칙령 폐지",
          yearLabel: "1685년",
          body: "퐁텐블로 칙령을 반포하여 위그노에게 보장되었던 종교적 권리를 박탈하였다.",
        },
      ],
      keywordTags: ["절대왕정", "태양왕", "중상주의", "베르사유 궁전"],
    },
    sidebar: {
      subtitle: "FRANCE — BOURBON DYNASTY",
      displayYear: 1643,
      title: "루이 14세",
      personEnglish: "Louis XIV",
      backgroundHeading: "인물 소개",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "monarch-philip-ii",
    pageId: "c",
    markerType: "person-archive",
    mapSvgPosition: { x: columnX, y: portraitCenterYs[2] },
    title: "필리페 2세",
    personEnglish: "Philip II",
    tooltip: "필리페 2세",
    archiveLabel: { nameKo: "필리페 2세", nameEn: "PHILIP II", countryKo: "에스파냐" },
    background:
      "가톨릭 신앙의 수호를 중시한 에스파냐 합스부르크 왕조의 군주이다. 광대한 해외 식민지와 유럽 영토를 통치하였으나 종교적 갈등과 지속적인 전쟁에도 직면하였다.",
    description: "",
    significance:
      "필리페 2세는 1598년에 사망하였다. 1600년대의 네덜란드 독립과 유럽 정세를 이해하기 위한 선행 시대의 주요 군주로 평가된다.",
    personArchive: {
      kind: "monarch",
      portrait: "philip-ii",
      panel: { mainTitle: "유럽의 군주들", mainTitleEn: "Monarchs of Europe" },
      profile: { lifespan: "1527–1598", reignPeriod: "1556–1598", country: "에스파냐", dynasty: "합스부르크 왕조" },
      policiesHeading: "주요 정책 및 사건",
      policies: [
        { title: "레판토 해전 승리", yearLabel: "1571년", body: "가톨릭 국가들의 신성 동맹 함대가 오스만 제국 함대를 격파하였다." },
        { title: "포르투갈 병합", yearLabel: "1580년", body: "포르투갈 왕위를 획득하여 이베리아 연합이 형성되었다." },
        {
          title: "네덜란드 독립전쟁",
          yearLabel: "1568년 이후",
          body: "북부 네덜란드는 1581년 필리페 2세의 통치권을 부정하였다.",
        },
        {
          title: "무적함대 패배",
          yearLabel: "1588년",
          body: "영국 침공을 위한 무적함대 원정이 실패하였다.",
        },
      ],
      keywordTags: ["가톨릭 수호", "합스부르크 왕조", "에스파냐 제국"],
    },
    sidebar: {
      subtitle: "ESPAÑA — HABSBURG DYNASTY",
      displayYear: 1556,
      title: "필리페 2세",
      personEnglish: "Philip II",
      backgroundHeading: "인물 소개",
      significanceHeading: "역사적 의의",
    },
  },
];