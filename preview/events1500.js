/** 1500 map (page b) historical events — mirrored from src/data/historicalEvents/events.ts */
export const EVENTS_PAGE_B = [
  {
    id: "magellan-circumnavigation-1519",
    pageId: "b",
    latitude: 41.2,
    longitude: -30.2,
    markerType: "ship",
    shipStyle: "victoria",
    tooltip: "1519년 · 세계일주 출항",
    title: "마젤란 일행의 세계일주",
    background:
      "에스파냐는 포르투갈이 확보한 동쪽 인도 항로와 달리 서쪽으로 항해하여 향신료 산지인 몰루카 제도에 도달하고자 하였다. 카를로스 1세의 후원으로 마젤란의 탐험이 추진되었다.",
    description:
      "1519년 마젤란 일행은 에스파냐에서 출항하여 남아메리카 남단의 해협을 통과하고 태평양을 횡단하였다. 마젤란은 1521년 필리핀에서 사망하였으나, 엘카노가 남은 항해를 이끌어 1522년 에스파냐로 귀환하였다.",
    significance:
      "인류 최초로 기록된 세계일주 항해를 완수하였다. 지구를 해상으로 일주할 수 있음을 입증하였으며, 세계의 해양과 대륙에 대한 지리적 이해를 확대하였다.",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "페르디난드 마젤란", nameEn: "Ferdinand Magellan", description: "세계일주 탐험대를 이끈 포르투갈 출신 항해가" },
        { nameKo: "후안 세바스티안 엘카노", nameEn: "Juan Sebastián Elcano", description: "마젤란 사망 이후 세계일주 항해를 완수한 항해가" },
        { nameKo: "카를로스 1세", nameEn: "Charles I", description: "탐험을 후원한 에스파냐 국왕" },
      ],
    },
    sidebar: {
      subtitle: "ESPAÑA — AGE OF DISCOVERY",
      displayYear: 1519,
      title: "마젤란 일행의 세계일주",
      personEnglish: "Magellan–Elcano Expedition",
      periodLabel: "항해 기간",
      warPeriod: "1519–1522",
      backgroundHeading: "항해의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "armada-defeat-1588",
    pageId: "b",
    latitude: 51.05,
    longitude: 1.75,
    markerType: "point",
    pointStyle: "armada-duel",
    tooltip: "1588년 · 칼레 해전",
    title: "칼레 해전",
    opposingForces: {
      heading: "대립 세력",
      sides: [
        { nameKo: "영국", nameEn: "England", body: "잉글랜드 함대" },
        { nameKo: "에스파냐", nameEn: "España", body: "무적함대(Spanish Armada)" },
      ],
    },
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "엘리자베스 1세", nameEn: "Elizabeth I", description: "잉글랜드 여왕" },
        { nameKo: "펠리페 2세", nameEn: "Philip II", description: "에스파냐 국왕" },
        { nameKo: "프랜시스 드레이크", nameEn: "Francis Drake", description: "잉글랜드 함대의 주요 지휘관" },
      ],
    },
    background:
      "개신교 국가인 잉글랜드와 가톨릭 국가인 에스파냐는 종교 문제, 해상 무역, 네덜란드 독립운동 지원 등을 둘러싸고 대립하였다. 에스파냐의 펠리페 2세는 잉글랜드를 침공하기 위해 대규모 함대를 파견하였다.",
    description:
      "1588년 에스파냐의 무적함대가 잉글랜드 침공에 나섰다. 잉글랜드 함대는 칼레 앞바다와 그라블린 해전에서 에스파냐 함대를 공격하였다. 이후 악천후와 보급 문제까지 겹치면서 에스파냐의 침공 계획은 실패하였다.",
    significance:
      "잉글랜드의 해상 자신감과 엘리자베스 1세의 정치적 위상이 높아졌다. 이후 잉글랜드가 해상 세력을 확대하는 중요한 계기가 되었다. 다만 에스파냐의 해상 세력이 즉시 몰락한 것은 아니었다.",
    sidebar: {
      subtitle: "ENGLAND & ESPAÑA — NAVAL WARFARE",
      displayYear: 1588,
      title: "칼레 해전",
      secondaryTitle: "에스파냐 무적함대 격파",
      personEnglish: "Defeat of the Spanish Armada",
      backgroundHeading: "전쟁의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "luther-ninety-five-theses-1517",
    pageId: "b",
    latitude: 51.866,
    longitude: 12.65,
    markerType: "point",
    pointStyle: "ninety-five-theses",
    tooltip: "1517년 · 95개조 반박문",
    title: "루터의 95개조 반박문 발표",
    keyFigures: {
      heading: "주요 인물",
      figures: [{ nameKo: "마르틴 루터", nameEn: "Martin Luther", description: "독일의 신학자이자 종교개혁가" }],
    },
    background:
      "가톨릭교회의 면벌부 판매와 성직자들의 부패에 대한 비판이 확대되었다. 마르틴 루터는 인간의 구원이 금전이나 면벌부가 아닌 신앙과 하나님의 은총에 달려 있다고 보았다.",
    description:
      "1517년 10월 31일, 마르틴 루터는 독일 비텐베르크에서 면벌부 판매의 문제점을 비판하는 95개조 반박문을 발표하였다. 그의 주장은 인쇄술의 발달을 통해 유럽 전역으로 빠르게 확산되었다.",
    significance:
      "가톨릭교회의 권위에 도전하고 개신교 종교개혁이 본격적으로 시작되는 계기가 되었다. 이후 유럽의 종교적·정치적 질서가 크게 변화하였다.",
    sidebar: {
      subtitle: "HOLY ROMAN EMPIRE — REFORMATION",
      displayYear: 1517,
      title: "루터의 95개조 반박문 발표",
      personEnglish: "Ninety-five Theses",
      backgroundHeading: "종교개혁의 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "henry-viii-supremacy-1534",
    pageId: "b",
    latitude: 51.507,
    longitude: -0.128,
    markerType: "point",
    pointStyle: "royal-supremacy-crown",
    tooltip: "1534년 · 수장법",
    title: "헨리 8세의 수장법",
    keyFigures: {
      heading: "주요 인물",
      figures: [{ nameKo: "헨리 8세", nameEn: "Henry VIII", description: "잉글랜드 국왕" }],
    },
    background:
      "헨리 8세는 왕위 계승 문제를 해결하기 위해 아라곤의 캐서린과의 혼인 무효를 추진하였다. 교황이 이를 승인하지 않으면서 잉글랜드 왕실과 로마 가톨릭교회의 갈등이 심화되었다.",
    description:
      "1534년 잉글랜드 의회는 수장법을 제정하여 국왕 헨리 8세를 잉글랜드 교회의 최고 수장으로 인정하였다. 잉글랜드 교회는 교황의 권위에서 벗어나 국왕의 통제를 받게 되었다.",
    significance:
      "잉글랜드 종교개혁과 영국 국교회 형성의 중요한 기반이 되었다. 국왕의 종교적·정치적 권한이 강화되었다.",
    sidebar: {
      subtitle: "ENGLAND — ENGLISH REFORMATION",
      displayYear: 1534,
      title: "헨리 8세의 수장법",
      personEnglish: "Act of Supremacy",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "jesuit-society-1534",
    pageId: "b",
    latitude: 48.887,
    longitude: 2.34,
    markerType: "point",
    pointStyle: "jesuit-ihs",
    tooltip: "1534년 · 예수회 결성",
    title: "예수회 결성의 시작",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "이냐시오 데 로욜라", nameEn: "Ignatius of Loyola", description: "예수회 창립을 주도한 인물" },
        { nameKo: "프란치스코 하비에르", nameEn: "Francis Xavier", description: "예수회 창립 구성원이자 선교사" },
        { nameKo: "교황 바오로 3세", nameEn: "Paul III", description: "예수회를 공식 승인한 교황" },
      ],
    },
    background: "개신교 종교개혁이 확산되면서 가톨릭교회 내부에서도 신앙의 회복과 교회 개혁을 위한 움직임이 나타났다.",
    description:
      "1534년 이냐시오 데 로욜라와 동료들은 프랑스 파리의 몽마르트르에서 종교적 서약을 하였다. 이를 기반으로 예수회가 형성되었으며, 1540년 교황 바오로 3세의 공식 승인을 받았다.",
    significance:
      "교육, 선교, 신앙 훈련을 통해 가톨릭 개혁을 이끌었다. 유럽뿐만 아니라 아시아와 아메리카 등 세계 각지로 가톨릭 선교 활동을 확대하였다.",
    sidebar: {
      subtitle: "FRANCE — CATHOLIC REFORMATION",
      displayYear: 1534,
      title: "예수회 결성의 시작",
      personEnglish: "Society of Jesus",
      periodLabel: "공식 승인",
      warPeriod: "1540년",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "council-of-trent-1545",
    pageId: "b",
    latitude: 46.067,
    longitude: 11.121,
    markerType: "point",
    pointStyle: "trent-cathedral",
    tooltip: "1545년 · 트리엔트 공의회",
    title: "트리엔트 공의회",
    keyFigures: {
      heading: "주요 인물",
      figures: [{ nameKo: "교황 바오로 3세", nameEn: "Paul III", description: "트리엔트 공의회를 소집한 교황" }],
    },
    background:
      "마르틴 루터의 종교개혁 이후 개신교가 유럽 전역으로 확산되면서 가톨릭교회의 권위가 약화되었다. 이에 가톨릭교회는 기존 교리를 재확인하고 내부의 문제점을 개선하기 위한 개혁을 추진하였다.",
    description:
      "1545년 교황 바오로 3세의 소집으로 트리엔트 공의회가 개최되었다. 여러 차례 중단과 재개를 거쳐 1563년까지 진행되었다. 가톨릭교회의 전통적인 교리와 일곱 성사를 재확인하고, 성직자의 교육 및 교회 규율을 강화하였다.",
    outcome:
      "가톨릭교회의 교리와 제도가 정비되었으며, 성직자의 부패와 규율 문제를 개선하기 위한 개혁이 추진되었다. 그러나 개신교와의 교리적 차이는 해소되지 않았다.",
    significance:
      "가톨릭 종교개혁과 반종교개혁의 핵심적인 계기가 되었다. 예수회의 교육 및 선교 활동과 함께 가톨릭교회의 신앙과 조직을 강화하는 데 기여하였다.",
    sidebar: {
      subtitle: "CATHOLIC CHURCH — CATHOLIC REFORMATION",
      displayYear: 1545,
      title: "트리엔트 공의회",
      personEnglish: "Council of Trent",
      periodLabel: "공의회 기간",
      warPeriod: "1545–1563",
      backgroundHeading: "공의회의 배경",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "공의회의 결과",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "peace-of-augsburg-1555",
    pageId: "b",
    latitude: 48.37,
    longitude: 10.897,
    markerType: "point",
    pointStyle: "augsburg-peace",
    tooltip: "1555년 · 아우쿠스부르크 화의",
    title: "아우쿠스부르크 화의",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "카를 5세", nameEn: "Charles V", description: "신성 로마 제국 황제" },
        { nameKo: "페르디난트 1세", nameEn: "Ferdinand I", description: "화의 체결을 주도한 로마왕" },
      ],
    },
    principleCallout: {
      heading: "핵심 원칙",
      body: "Cuius regio, eius religio\n통치자의 종교가 그 영지의 종교가 된다는 원칙으로, 제후에게 종교 선택권을 부여하였다.",
    },
    background:
      "루터의 종교개혁 이후 신성 로마 제국에서 루터파 개신교가 확산되었다. 이에 가톨릭 세력과 개신교 제후들 사이의 종교적·정치적 갈등이 심화되었다.",
    description:
      "1555년 아우쿠스부르크에서 종교 화의가 체결되었다. 제국의 제후들이 자신의 영지에서 가톨릭 또는 루터파를 선택할 수 있도록 인정하였다.",
    significance:
      "신성 로마 제국에서 가톨릭과 루터파의 제도적 공존을 인정하였다. 그러나 칼뱅파는 인정 대상에서 제외되었으며, 개인의 완전한 종교적 자유도 보장되지 않았다. 이러한 한계로 인해 이후에도 종교적 갈등이 지속되었다.",
    sidebar: {
      subtitle: "HOLY ROMAN EMPIRE — RELIGIOUS PEACE",
      displayYear: 1555,
      title: "아우쿠스부르크 화의",
      personEnglish: "Peace of Augsburg",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "act-of-uniformity-1559",
    pageId: "b",
    latitude: 51.499,
    longitude: -0.125,
    markerType: "point",
    pointStyle: "act-of-uniformity",
    tooltip: "1559년 · 통일법",
    title: "통일법 반포",
    keyFigures: {
      heading: "주요 인물",
      figures: [{ nameKo: "엘리자베스 1세", nameEn: "Elizabeth I", description: "잉글랜드의 종교적 안정을 추진한 여왕" }],
    },
    background:
      "헨리 8세의 수장법 이후 잉글랜드에서는 개신교와 가톨릭 사이의 종교 정책 변화가 반복되었다. 메리 1세는 가톨릭교회를 복원하였으나, 이후 즉위한 엘리자베스 1세는 종교적 혼란을 수습하고 국가의 안정을 도모하고자 하였다.",
    description:
      "1559년 엘리자베스 1세는 수장법과 통일법을 통해 잉글랜드 교회의 제도를 정비하였다. 수장법을 통해 국왕의 교회 통치권을 회복하고, 통일법을 통해 공동기도서에 따른 예배 방식을 규정하였다.",
    significance:
      "엘리자베스 시대의 종교적 정착을 통해 영국 국교회의 제도적 기반이 확립되었다. 잉글랜드는 로마 가톨릭교회로부터 독립된 종교 체제를 발전시켰으며, 종교적·정치적 안정을 도모하였다.",
    sidebar: {
      subtitle: "ENGLAND — RELIGIOUS SETTLEMENT",
      displayYear: 1559,
      title: "통일법 반포",
      secondaryTitle: "영국 국교회 확립",
      personEnglish: "Act of Uniformity",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "huguenot-wars-1562",
    pageId: "b",
    latitude: 48.5,
    longitude: 4.95,
    markerType: "point",
    pointStyle: "huguenot-shield-swords",
    tooltip: "1562년 · 위그노 전쟁",
    title: "위그노 전쟁",
    opposingForces: {
      heading: "대립 세력",
      sides: [
        { nameKo: "가톨릭 세력", body: "기즈 가문을 중심으로 한 가톨릭 귀족" },
        { nameKo: "위그노 세력", body: "부르봉 가문과 콩데 공 등을 중심으로 한 칼뱅파 개신교도" },
      ],
    },
    background:
      "프랑스에서 칼뱅의 종교개혁 사상이 확산되면서 위그노라 불리는 개신교도가 증가하였다. 이에 가톨릭 세력과 위그노 사이의 종교적 갈등이 심화되었으며, 유력 귀족 가문들의 정치적 권력 다툼도 종교 갈등과 결합하였다.",
    description:
      "1562년 프랑스 바시에서 발생한 위그노 학살을 계기로 프랑스 종교전쟁이 본격적으로 시작되었다. 이후 가톨릭 세력과 위그노 세력 사이에서 여러 차례 전쟁과 휴전이 반복되었다.",
    development:
      "1572년 성 바르톨로메우스 축일의 대학살이 발생하면서 종교적 갈등은 더욱 심화되었다. 이후 앙리 4세가 왕위에 올라 국가의 통합과 종교적 화해를 추진하였다.",
    outcome:
      "1598년 앙리 4세가 낭트 칙령을 반포하면서 장기간의 종교전쟁이 마무리되었다. 위그노에게 제한적인 신앙의 자유와 시민적 권리가 인정되었으며, 프랑스의 정치적 안정과 국가 통합을 위한 기반이 마련되었다.",
    significance: "",
    sidebar: {
      subtitle: "FRANCE — RELIGIOUS WARFARE",
      displayYear: 1562,
      title: "위그노 전쟁",
      personEnglish: "French Wars of Religion",
      periodLabel: "전쟁 기간",
      warPeriod: "1562–1598",
      backgroundHeading: "전쟁의 배경",
      developmentHeading: "주요 전개",
      descriptionHeading: "역사적 사건",
      outcomeHeading: "전쟁의 결과 및 역사적 의의",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "st-bartholomew-massacre-1572",
    pageId: "b",
    latitude: 48.8566,
    longitude: 2.3522,
    markerType: "point",
    pointStyle: "st-bartholomew-candle",
    tooltip: "1572년 · 성 바르톨로메우스의 날",
    title: "성 바르톨로메우스 축일의 대학살",
    keyFigures: {
      heading: "주요 인물",
      figures: [
        { nameKo: "샤를 9세", nameEn: "Charles IX", description: "당시 프랑스 국왕" },
        { nameKo: "카트린 드 메디시스", nameEn: "Catherine de' Medici", description: "프랑스 왕태후" },
        { nameKo: "나바르의 앙리", nameEn: "Henry of Navarre", description: "위그노 세력의 주요 인물이자 훗날 프랑스 국왕 앙리 4세" },
        { nameKo: "가스파르 드 콜리니", nameEn: "Gaspard de Coligny", description: "위그노 세력의 주요 지도자" },
      ],
    },
    background:
      "1562년 위그노 전쟁이 시작된 이후 프랑스에서는 가톨릭 세력과 칼뱅파 개신교도인 위그노 사이의 갈등이 지속되었다.\n\n양측의 화해를 위해 위그노 세력의 나바르의 앙리와 가톨릭 왕실의 마르그리트 드 발루아가 결혼하였으나, 종교적·정치적 긴장은 해소되지 않았다.",
    description:
      "1572년 8월 24일을 전후하여 파리에서 위그노를 대상으로 한 대규모 학살이 발생하였다. 위그노 지도자 콜리니를 비롯한 많은 개신교도가 희생되었으며, 폭력은 프랑스의 여러 도시로 확산되었다.",
    significance:
      "가톨릭과 위그노 사이의 불신과 적대감이 심화되었으며, 프랑스 종교전쟁이 장기화되는 계기가 되었다. 종교적 박해의 비극과 신앙의 자유 및 종교적 관용의 중요성을 보여주는 역사적 사건이다.",
    sidebar: {
      subtitle: "FRANCE — RELIGIOUS PERSECUTION",
      displayYear: 1572,
      title: "성 바르톨로메우스 축일의 대학살",
      personEnglish: "St. Bartholomew’s Day Massacre",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
  {
    id: "edict-of-nantes-1598",
    pageId: "b",
    latitude: 47.2184,
    longitude: -1.5536,
    markerType: "point",
    pointStyle: "edict-of-nantes",
    tooltip: "1598년 · 낭트 칙령",
    title: "낭트 칙령",
    keyFigures: {
      heading: "주요 인물",
      figures: [{ nameKo: "앙리 4세", nameEn: "Henry IV", description: "프랑스 부르봉 왕조의 초대 국왕" }],
    },
    provisions: {
      heading: "낭트 칙령의 주요 내용",
      items: [
        "위그노의 신앙 및 양심의 자유 인정",
        "일정한 지역에서 개신교 예배 허용",
        "위그노의 공직 진출 등 시민적 권리 인정",
        "일부 요새 도시의 한시적 보유 허용",
      ],
    },
    background:
      "1562년부터 지속된 위그노 전쟁으로 프랑스의 정치와 경제가 불안정해졌다. 위그노 출신이었던 앙리 4세는 가톨릭으로 개종한 이후 프랑스의 국가 통합과 종교적 갈등의 종식을 추진하였다.",
    description:
      "1598년 앙리 4세는 낭트 칙령을 반포하였다. 가톨릭교회의 지위를 유지하면서 위그노에게 제한적인 예배의 자유와 시민적 권리를 보장하였다.",
    aftermath: {
      heading: "이후의 역사",
      body: "1685년 루이 14세가 퐁텐블로 칙령을 통해 낭트 칙령을 폐지하면서 프랑스의 개신교도들은 다시 종교적 박해를 받게 되었다.",
    },
    significance:
      "약 36년간 지속된 프랑스 종교전쟁을 종식하고 국가의 정치적 안정을 회복하는 계기가 되었다. 제한적이지만 종교적 관용을 제도적으로 인정한 중요한 사건이다.",
    sidebar: {
      subtitle: "FRANCE — RELIGIOUS TOLERATION",
      displayYear: 1598,
      title: "낭트 칙령",
      personEnglish: "Edict of Nantes",
      backgroundHeading: "역사적 배경",
      descriptionHeading: "역사적 사건",
      significanceHeading: "역사적 의의",
    },
  },
];