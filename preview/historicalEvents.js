import { EVENTS_PAGE_B } from "./events1500.js";
import { EVENTS_PAGE_C } from "./events1600.js";
import { EVENTS_PAGE_D } from "./events1700.js";
import { ROCOCO_MONARCH_PERSON_EVENTS } from "./rococoMonarchPersonEvents.js";
import { SOCIAL_CONTRACT_PERSON_EVENTS } from "./socialContractPersonEvents.js";
import { REFORMATION_PERSON_EVENTS } from "./reformationPersonEvents.js";
import { RENAISSANCE_ARTWORK_EVENTS_1400 } from "./renaissanceArtworkEvents1400.js";
import { RENAISSANCE_ARTWORK_EVENTS_1500 } from "./renaissanceArtworkEvents1500.js";
import { BAROQUE_ARTWORK_EVENTS_1600 } from "./baroqueArtworkEvents1600.js";
import { ROCOCO_ARTWORK_EVENTS_1700 } from "./rococoArtworkEvents1700.js";

export const YEAR_PAGE_IDS = {
  1400: "a",
  1500: "b",
  1600: "c",
  1700: "d",
};

export const HISTORICAL_EVENTS = [
  {
    id: "dias-cape-1488",
    pageId: "a",
    latitude: 36.8,
    longitude: -22.0,
    markerType: "ship",
    shipStyle: "caravel",
    tooltip: "1488년 · 희망봉 도착",
    title: "바르톨로메우 디아스, 희망봉 도착",
    background:
      "15세기 포르투갈은 아시아의 향신료와 각종 상품을 직접 교역하기 위해 아프리카를 우회하는 새로운 해상 항로를 모색하였다. 포르투갈 국왕 주앙 2세는 바르톨로메우 디아스에게 아프리카 남단을 탐험할 것을 명하였다.",
    description:
      "1487년 리스본에서 출항한 디아스는 아프리카 서해안을 따라 남하하였다. 1488년 아프리카 남단의 희망봉을 돌아 인도양에 진입하는 데 성공하였다. 이는 유럽에서 아프리카 남단을 우회하여 아시아로 향하는 해상 항로의 가능성을 확인한 중요한 사건이었다.",
    significance:
      "디아스의 항해는 대서양과 인도양을 연결하는 해상 항로 개척의 기반을 마련하였다. 이후 바스쿠 다 가마가 인도에 도착하는 데 중요한 역할을 하였으며, 유럽의 대항해 시대를 본격화하는 계기 중 하나가 되었다.",
    sidebar: {
      subtitle: "PORTUGAL — AGE OF DISCOVERY",
      displayYear: 1488,
      title: "바르톨로메우 디아스, 희망봉 도착",
      personEnglish: "Bartolomeu Dias",
      backgroundHeading: "항해의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "columbus-indies-1492",
    pageId: "a",
    latitude: 41.8,
    longitude: -28.5,
    markerType: "ship",
    shipStyle: "santa-maria",
    tooltip: "1492년 · 서인도 제도 도착",
    title: "크리스토퍼 콜롬버스, 서인도 제도 도착",
    patronage: {
      heading: "왕실의 후원",
      body: "카스티야의 이사벨 1세는 아라곤의 페르난도 2세와 함께 콜롬버스의 항해를 후원하였다.",
    },
    background:
      "콜롬버스는 대서양을 서쪽으로 횡단하면 아시아에 도달할 수 있다고 믿었다. 이사벨 1세와 페르난도 2세의 후원을 받아 새로운 해상 항로를 개척하기 위한 탐험에 나섰다.",
    description:
      "1492년 8월 3일, 산타 마리아호, 핀타호, 니냐호를 이끌고 에스파냐의 팔로스항에서 출항하였다. 같은 해 10월 12일 카리브해의 바하마 제도에 도착하였다. 콜롬버스는 자신이 아시아 인근에 도착했다고 생각하였다.",
    significance:
      "유럽과 아메리카 대륙 사이의 지속적인 교류가 시작되는 계기가 되었다. 에스파냐의 해외 진출과 식민지 확대를 촉진하였으며, 아메리카 원주민 사회에는 정복과 착취, 전염병 확산 등 심각한 피해를 가져왔다.",
    sidebar: {
      subtitle: "ESPAÑA — AGE OF DISCOVERY",
      displayYear: 1492,
      title: "크리스토퍼 콜롬버스, 서인도 제도 도착",
      personEnglish: "Christopher Columbus",
      backgroundHeading: "항해의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "gama-india-1498",
    pageId: "a",
    latitude: 34.5,
    longitude: -14.8,
    markerType: "ship",
    shipStyle: "sao-gabriel",
    tooltip: "1498년 · 인도 항로 개척",
    title: "바스쿠 다 가마, 인도 항로 개척",
    patronage: {
      heading: "왕실의 후원",
      body: "포르투갈 국왕 마누엘 1세는 아시아와의 직접적인 교역을 위해 바스쿠 다 가마의 인도 항로 탐험을 지원하였다.",
    },
    background:
      "1488년 바르톨로메우 디아스가 희망봉을 돌아 항해하는 데 성공하면서 아프리카를 우회하여 인도로 향하는 해상 항로의 가능성이 확인되었다. 포르투갈은 이를 바탕으로 인도와 직접 교역하기 위한 탐험을 추진하였다.",
    description:
      "1497년 7월 8일, 바스쿠 다 가마는 리스본에서 출항하였다. 아프리카 남단의 희망봉을 돌아 동아프리카 해안을 거쳐 인도양을 횡단하였으며, 1498년 5월 20일 인도의 캘리컷(현재 코지코드)에 도착하였다.",
    significance:
      "유럽에서 아프리카를 우회하여 인도로 향하는 직접적인 해상 항로를 개척하였다. 이를 통해 포르투갈은 향신료 무역에 진출하고 인도양에서 해상 무역 세력을 확대하였다. 또한 유럽의 아시아 진출과 식민지 팽창을 촉진하는 계기가 되었다.",
    sidebar: {
      subtitle: "PORTUGAL — AGE OF DISCOVERY",
      displayYear: 1498,
      title: "바스쿠 다 가마, 인도 항로 개척",
      personEnglish: "Vasco da Gama",
      backgroundHeading: "항해의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "hundred-years-war-1453",
    pageId: "a",
    latitude: 44.854,
    longitude: -0.044,
    markerType: "point",
    pointStyle: "crossed-swords",
    tooltip: "1453년 · 백년전쟁 종결",
    title: "백년전쟁의 종결",
    background:
      "1337년 잉글랜드 국왕 에드워드 3세가 프랑스 왕위 계승권을 주장하면서 양국의 갈등이 본격적인 전쟁으로 확대되었다. 프랑스 내 영토 소유권과 경제적 이해관계 역시 전쟁의 주요 원인이었다.",
    development:
      "전쟁 초기에는 잉글랜드가 우세하였으나, 잔 다르크의 활약과 프랑스 국왕 샤를 7세의 군사 개혁을 계기로 프랑스가 전세를 역전하였다.",
    description:
      "1453년 7월 17일, 카스티용 전투에서 프랑스군이 잉글랜드군을 상대로 승리하였다. 이후 잉글랜드는 칼레를 제외한 프랑스 내 주요 영토를 상실하였으며, 백년전쟁은 사실상 종결되었다.",
    significance:
      "프랑스의 왕권이 강화되고 중앙집권적 국가 체제가 발전하였다. 반면 잉글랜드에서는 전쟁 패배와 정치적 혼란이 심화되었으며, 이는 이후 장미전쟁이 발생하는 배경 중 하나가 되었다.",
    sidebar: {
      subtitle: "ENGLAND & FRANCE — MEDIEVAL WARFARE",
      displayYear: 1453,
      title: "백년전쟁의 종결",
      personEnglish: "Hundred Years' War",
      warPeriod: "1337–1453",
      backgroundHeading: "전쟁의 배경",
      developmentHeading: "전쟁의 전개",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "wars-of-roses-1455",
    pageId: "a",
    latitude: 51.752,
    longitude: -0.339,
    markerType: "point",
    pointStyle: "wars-of-roses",
    tooltip: "1455년 · 장미전쟁 발발",
    title: "장미전쟁의 발발",
    rivalHouses: {
      heading: "대립 가문",
      lancaster: { nameKo: "랭커스터 가문", nameEn: "House of Lancaster" },
      york: { nameKo: "요크 가문", nameEn: "House of York" },
    },
    background:
      "백년전쟁 패배 이후 잉글랜드의 정치적 혼란이 심화되었다. 국왕 헨리 6세의 통치력 약화와 왕위 계승권을 둘러싼 갈등으로 랭커스터 가문과 요크 가문이 대립하였다.",
    description:
      "1455년 5월 22일, 제1차 세인트올번스 전투에서 요크 가문이 승리하면서 장미전쟁이 본격적으로 시작되었다. 이후 두 가문은 잉글랜드의 왕위를 차지하기 위해 오랜 기간 내전을 벌였다.",
    outcome:
      "1485년 보즈워스 전투에서 헨리 튜더가 리처드 3세를 물리치고 헨리 7세로 즉위하였다. 이후 요크 가문의 엘리자베스와 결혼하여 두 가문의 화합을 상징하였다. 1487년 스토크 필드 전투를 끝으로 내전은 사실상 마무리되었다.",
    significance:
      "중세 봉건 귀족 세력이 약화되고 튜더 왕조가 성립하였다. 이를 계기로 잉글랜드의 왕권 강화와 중앙집권화가 진행되었다. 붉은 장미와 흰 장미를 결합한 튜더 장미는 두 가문의 통합을 상징하게 되었다.",
    sidebar: {
      subtitle: "ENGLAND — DYNASTIC CONFLICT",
      displayYear: 1455,
      title: "장미전쟁의 발발",
      personEnglish: "Wars of the Roses",
      warPeriod: "1455–1487",
      backgroundHeading: "전쟁의 배경",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "전쟁의 결과",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "council-of-constance-1414",
    pageId: "a",
    latitude: 47.6603,
    longitude: 9.1758,
    markerType: "point",
    pointStyle: "gothic-cathedral",
    tooltip: "1414년 · 콘스탄츠 공의회",
    title: "콘스탄츠 공의회",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        {
          nameKo: "지기스문트",
          nameEn: "Sigismund",
          description: "공의회 개최를 주도한 로마왕이자 훗날 신성 로마 제국 황제",
        },
        {
          nameKo: "얀 후스",
          nameEn: "Jan Hus",
          description: "가톨릭교회의 부패를 비판한 보헤미아의 종교 개혁가",
        },
        {
          nameKo: "마르티노 5세",
          nameEn: "Martin V",
          description: "공의회에서 선출되어 교회의 분열을 종식한 교황",
        },
      ],
    },
    background:
      "1378년부터 서방 교회 대분열이 발생하면서 서로 다른 교황들이 정통성을 주장하였다. 이후 세 명의 교황이 동시에 정통성을 주장하는 상황에 이르렀으며, 가톨릭교회의 권위와 유럽의 종교적 통일성이 크게 약화되었다.",
    description:
      "1414년, 로마왕 지기스문트의 주도로 신성 로마 제국의 콘스탄츠에서 공의회가 개최되었다. 교회의 분열을 해결하고 교회 개혁 및 이단 문제를 논의하는 것이 주요 목적이었다.",
    incident: {
      heading: "얀 후스의 처형",
      body: "가톨릭교회의 부패를 비판하였던 보헤미아의 종교 개혁가 얀 후스는 공의회에서 이단으로 판결받았다. 1415년 7월 6일 화형에 처해졌으며, 그의 죽음은 보헤미아에서 종교적 저항 운동이 확산되는 계기가 되었다.",
    },
    outcome:
      "기존 교황들의 경쟁을 정리하고 1417년 마르티노 5세를 새로운 교황으로 선출하였다. 이를 통해 약 40년간 지속된 서방 교회 대분열이 종식되었으며, 공의회는 1418년에 종료되었다.",
    significance:
      "가톨릭교회의 제도적 통일성을 회복하였으나 근본적인 교회 개혁 문제는 완전히 해결하지 못하였다. 얀 후스의 사상과 처형은 이후 후스 전쟁과 유럽 종교 개혁의 역사에 영향을 미쳤다.",
    sidebar: {
      subtitle: "HOLY ROMAN EMPIRE — RELIGIOUS HISTORY",
      displayYear: 1414,
      title: "콘스탄츠 공의회",
      personEnglish: "Council of Constance",
      periodLabel: "공의회 기간",
      warPeriod: "1414–1418",
      backgroundHeading: "공의회의 배경",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "공의회의 결과",
      significanceHeading: "역사적 의의",
    },
  },
  ...RENAISSANCE_ARTWORK_EVENTS_1400,
  ...EVENTS_PAGE_B,
  ...RENAISSANCE_ARTWORK_EVENTS_1500,
  ...BAROQUE_ARTWORK_EVENTS_1600,
  ...EVENTS_PAGE_C,
  ...ROCOCO_ARTWORK_EVENTS_1700,
  ...EVENTS_PAGE_D,
  ...ROCOCO_MONARCH_PERSON_EVENTS,
  ...SOCIAL_CONTRACT_PERSON_EVENTS,
  ...REFORMATION_PERSON_EVENTS,
];

export function eventsForPage(pageId) {
  return HISTORICAL_EVENTS.filter((e) => e.pageId === pageId);
}

export function eventById(id) {
  if (!id) return undefined;
  return HISTORICAL_EVENTS.find((e) => e.id === id);
}