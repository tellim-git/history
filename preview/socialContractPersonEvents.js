/** mirrored from src/data/historicalEvents/socialContractPersonEvents.ts */
import { SOCIAL_CONTRACT_ARCHIVE_LAYOUT } from "./socialContractArchiveLayout.js";

const { columnX, portraitCenterYs } = SOCIAL_CONTRACT_ARCHIVE_LAYOUT;

export const SOCIAL_CONTRACT_PERSON_EVENTS = [
  {
    id: "social-contract-thomas-hobbes",
    era: 1700,
    pageId: "d",
    year: 1651,
    country: "영국",
    countryEnglish: "ENGLAND",
    title: "토머스 홉스",
    personEnglish: "Thomas Hobbes",
    category: "사상",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[0] },
    archiveLabel: { nameKo: "토머스 홉스", nameEn: "THOMAS HOBBES" },
    actualLocation: "영국",
    isSymbolicLocation: true,
    tooltip: "토머스 홉스",
    background: "",
    description: "",
    significance: "",
    personArchive: {
      kind: "social-contract",
      portrait: "thomas-hobbes",
      panel: { mainTitle: "사회계약설", mainTitleEn: "SOCIAL CONTRACT THEORY" },
      profile: {
        lifespan: "1588–1679",
        country: "영국",
        majorWork: "리바이어던 (1651)",
      },
      ideas: [
        {
          title: "자연 상태",
          body: "만인의 만인에 대한 투쟁 상태로, 인간은 생명의 위협을 받는다.",
        },
        {
          title: "계약",
          body: "생명과 안전을 보장받기 위해 강력한 주권자에게 통치 권한을 부여한다.",
        },
        {
          title: "정치",
          body: "강력한 국가 권력과 절대주권을 강조한다.",
        },
        {
          title: "특징",
          body: "사회 질서와 평화, 개인의 생명 보호를 중시한다.",
        },
      ],
    },
    sidebar: {
      subtitle: "ENGLAND — POLITICAL PHILOSOPHY",
      displayYear: 1651,
      title: "토머스 홉스",
      backgroundHeading: "인물 소개",
      descriptionHeading: "사회계약설",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "social-contract-john-locke",
    era: 1700,
    pageId: "d",
    year: 1689,
    country: "영국",
    countryEnglish: "ENGLAND",
    title: "존 로크",
    personEnglish: "John Locke",
    category: "사상",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[1] },
    archiveLabel: { nameKo: "존 로크", nameEn: "JOHN LOCKE" },
    actualLocation: "영국",
    isSymbolicLocation: true,
    tooltip: "존 로크",
    background: "",
    description: "",
    significance: "",
    personArchive: {
      kind: "social-contract",
      portrait: "john-locke",
      panel: { mainTitle: "사회계약설", mainTitleEn: "SOCIAL CONTRACT THEORY" },
      profile: {
        lifespan: "1632–1704",
        country: "영국",
        majorWork: "통치론 (1689년 출간)",
      },
      ideas: [
        {
          title: "자연 상태",
          body:
            "인간은 자유롭고 평등하며 생명, 자유, 재산에 대한 자연권을 가진다. 그러나 권리를 안정적으로 보호하기 어렵다.",
        },
        {
          title: "계약",
          body: "자연권을 보호하기 위해 국민의 동의를 바탕으로 정부를 수립한다.",
        },
        {
          title: "정치",
          body: "제한정부와 입헌정치를 강조한다.",
        },
        {
          title: "특징",
          body: "정부가 국민의 자연권을 침해하면 국민은 저항할 권리를 가진다.",
        },
      ],
    },
    sidebar: {
      subtitle: "ENGLAND — POLITICAL PHILOSOPHY",
      displayYear: 1689,
      title: "존 로크",
      backgroundHeading: "인물 소개",
      descriptionHeading: "사회계약설",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "social-contract-rousseau",
    era: 1700,
    pageId: "d",
    year: 1762,
    country: "제네바 공화국",
    countryEnglish: "GENEVA",
    title: "장 자크 루소",
    personEnglish: "Jean-Jacques Rousseau",
    category: "사상",
    markerType: "person-archive",
    latitude: 0,
    longitude: 0,
    mapSvgPosition: { x: columnX, y: portraitCenterYs[2] },
    archiveLabel: { nameKo: "장 자크 루소", nameEn: "JEAN-JACQUES ROUSSEAU" },
    actualLocation: "제네바 공화국",
    isSymbolicLocation: true,
    tooltip: "장 자크 루소",
    background: "",
    description: "",
    significance: "",
    personArchive: {
      kind: "social-contract",
      portrait: "jean-jacques-rousseau",
      panel: { mainTitle: "사회계약설", mainTitleEn: "SOCIAL CONTRACT THEORY" },
      profile: {
        lifespan: "1712–1778",
        country: "제네바 공화국",
        majorWork: "사회계약론 (1762)",
      },
      ideas: [
        {
          title: "자연 상태",
          body:
            "인간은 본래 자유롭고 평등하지만 사유재산과 사회적 불평등의 발생으로 갈등이 심화된다.",
        },
        {
          title: "계약",
          body:
            "개인은 자신의 권리를 공동체 전체에 양도하고 공동의 이익을 추구하는 일반의지에 따른다.",
        },
        {
          title: "정치",
          body: "국민주권과 직접민주정치를 강조한다.",
        },
        {
          title: "특징",
          body: "일반의지, 자유와 평등을 중시하며 주권은 국민에게 있다고 주장한다.",
        },
      ],
    },
    sidebar: {
      subtitle: "GENEVA — POLITICAL PHILOSOPHY",
      displayYear: 1762,
      title: "장 자크 루소",
      backgroundHeading: "인물 소개",
      descriptionHeading: "사회계약설",
      significanceHeading: "역사적 의의",
    },
  },
];