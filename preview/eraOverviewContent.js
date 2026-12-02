import { YEAR_THEMES } from "./yearThemes.js";

export const ERA_OVERVIEW_MAP_HINT =
  "지도 위의 핀을 선택하여 역사적 사건과 인물, 예술 작품을 살펴보세요.";

export const ERA_OVERVIEW_BY_YEAR = {
  1400: {
    eyebrow: "THE ERA · 15TH CENTURY",
    titleKo: "중세의 종말과 새로운 시대의 시작",
    titleEn: "The Dawn of a New Era",
    paragraphs: [
      "15세기 유럽은 중세의 질서에서 벗어나 근대 사회로 나아가는 전환기를 맞이하였다. 백년전쟁의 종결과 왕권의 강화는 중앙집권적 국가의 성장에 영향을 주었으며, 교회의 권위에 대한 비판과 개혁의 움직임도 나타나기 시작하였다.",
      "포르투갈과 에스파냐를 중심으로 새로운 항로를 개척하는 대항해 시대가 시작되었고, 이탈리아에서는 인간과 고전 문화를 중시하는 르네상스가 발전하였다. 이는 유럽인의 세계관과 사회, 문화에 커다란 변화를 가져왔다.",
    ],
    keywords: [
      "중세 질서의 변화",
      "왕권 강화",
      "대항해 시대",
      "초기 르네상스",
      "교회 개혁의 움직임",
    ],
  },
  1500: {
    eyebrow: "THE ERA · 16TH CENTURY",
    titleKo: "신앙의 분열과 인간의 재발견",
    titleEn: "Faith, Reason and Renaissance",
    paragraphs: [
      "16세기 유럽은 종교개혁과 르네상스를 중심으로 기존의 가치관과 사회 질서가 크게 변화한 시대였다. 마르틴 루터와 장 칼뱅의 종교개혁은 가톨릭 중심의 종교 질서를 변화시켰으며, 신앙의 대립은 여러 종교 전쟁으로 이어났다. 가톨릭교회 역시 내부 개혁을 추진하며 변화에 대응하였다.",
      "대항해 시대의 발전은 유럽의 활동 무대를 세계로 확대하였고, 국가 간 해상 패권 경쟁을 심화시켰다. 미술에서는 인간의 아름다움과 이성, 고전적 이상을 추구하는 르네상스가 절정에 이르렀다.",
    ],
    keywords: ["종교개혁", "가톨릭 개혁", "종교 전쟁", "해상 패권 경쟁", "르네상스"],
  },
  1600: {
    eyebrow: "THE ERA · 17TH CENTURY",
    titleKo: "절대왕정과 근대 국가의 형성",
    titleEn: "The Age of Absolutism",
    paragraphs: [
      "17세기 유럽은 종교적 갈등과 국가 간 패권 경쟁이 심화된 시대였다. 30년 전쟁과 베스트팔렌 조약을 거치며 근대 국제 질서가 발전하였고, 프랑스의 루이 14세를 대표로 하는 절대왕정이 성장하였다.",
      "영국과 네덜란드는 해외 무역과 식민지 개척을 통해 경제적 영향력을 확대하였다. 한편 미술에서는 강렬한 명암 대비와 역동적인 구도, 극적인 감정 표현을 특징으로 하는 바로크 양식이 발전하며 종교와 왕권, 시민 사회의 다양한 모습을 담아냈다.",
    ],
    keywords: ["절대왕정", "30년 전쟁", "근대 국제 질서", "해외 무역과 식민지", "바로크 미술"],
  },
  1700: {
    eyebrow: "THE ERA · 18TH CENTURY",
    titleKo: "계몽주의와 혁명의 시대",
    titleEn: "The Age of Enlightenment",
    paragraphs: [
      "18세기 유럽은 이성과 자유, 인간의 권리를 중시하는 계몽주의가 확산된 시대였다. 앞선 세기의 홉스와 로크에서 루소로 이어지는 사회계약설은 국가와 권력의 정당성에 대한 새로운 관점을 제시하였다. 일부 군주들은 계몽주의 사상을 받아들여 국가 개혁을 추진하였다.",
      "오스트리아 왕위 계승 전쟁과 7년 전쟁을 통해 유럽의 세력 균형이 변화하였으며, 계몽주의의 확산은 미국 독립혁명과 프랑스 혁명의 사상적 배경이 되었다. 미술에서는 귀족 사회의 우아함을 표현한 로코코에서 이성과 고전적 이상을 강조하는 신고전주의로 변화가 나타났다.",
    ],
    keywords: ["계몽주의", "사회계약설", "계몽전제군주", "시민혁명", "로코코와 신고전주의"],
  },
};

export function overviewOrnamentClass(yearKey) {
  const era = YEAR_THEMES[yearKey]?.era;
  if (era === "renaissance") {
    return "sidebar-ornament-rule sidebar-ornament-rule--renaissance";
  }
  if (era === "rococo") {
    return "sidebar-ornament-rule sidebar-ornament-rule--rococo";
  }
  return "sidebar-ornament-rule sidebar-ornament-rule--medieval";
}