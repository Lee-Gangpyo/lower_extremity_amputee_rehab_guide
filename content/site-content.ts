import type {
  AssessmentTemplate,
  AssessmentSessionRecord,
  ContentBlock,
  GuideGroup,
  GuidePart,
  GuideSection,
  PatientRecord,
  ProstheticModel,
  ReferenceCollection,
  RoleAssignment,
  VideoResource,
} from "@/lib/types";

type GuideSectionSeed = Omit<GuideSection, "navLabel" | "groupId" | "order" | "kind"> &
  Partial<Pick<GuideSection, "navLabel" | "groupId" | "order" | "kind" | "relatedSectionIds">>;

type SectionOverride = Partial<
  Pick<GuideSection, "title" | "navLabel" | "summary" | "tags" | "relatedSectionIds">
>;

type GroupSeed = Omit<GuideGroup, "sections"> & {
  kind: GuideSection["kind"];
  sections: GuideSectionSeed[];
  overrides?: Record<string, SectionOverride>;
};

const richText = (title: string | undefined, paragraphs: string[]): ContentBlock => ({
  type: "rich_text",
  title,
  paragraphs,
});

const warning = (title: string, items: string[]): ContentBlock => ({
  type: "warning",
  title,
  items,
});

const checklist = (title: string, items: string[]): ContentBlock => ({
  type: "checklist",
  title,
  items,
});

const table = (
  title: string,
  columns: string[],
  rows: string[][],
): ContentBlock => ({
  type: "table",
  title,
  columns,
  rows,
});

const terms = (
  title: string,
  entries: Array<{ term: string; description: string }>,
): ContentBlock => ({
  type: "term_list",
  title,
  terms: entries,
});

const modelCard = (title: string, modelId: string): ContentBlock => ({
  type: "model_card",
  title,
  modelId,
});

const videoCard = (title: string, videoId: string): ContentBlock => ({
  type: "video_card",
  title,
  videoId,
});

const figure = (title: string, caption: string, reference: string): ContentBlock => ({
  type: "figure",
  title,
  caption,
  reference,
});

const selectOptions = [
  { label: "매우 제한됨", value: "1", score: 1 },
  { label: "부분 수행", value: "2", score: 2 },
  { label: "안정적으로 수행", value: "3", score: 3 },
  { label: "환경 변화에도 수행", value: "4", score: 4 },
];

export const prostheticModels: ProstheticModel[] = [
  {
    id: "ottobock-3r80",
    slug: "ottobock-3r80",
    name: "Ottobock 3R80",
    manufacturer: "Ottobock",
    category: "단축 굴곡제어",
    page: 113,
    activityLevel: "중·고강도 활동",
    bestFor: "다양한 보행 속도와 계단/경사로 훈련을 준비하는 대퇴 절단 사용자",
    features: [
      "회전식 유압 시스템 기반 유각기 제어",
      "하중 의존적 입각기 안정성 조절",
      "초기 접촉 시 충격 흡수",
    ],
    trainingFocus: [
      "부하반응기 굴곡 활용",
      "천천히 앉기와 빠르게 앉기 구분",
      "계단 내려가기에서 점진적 굴곡 제어 학습",
    ],
  },
  {
    id: "ossur-mauch",
    slug: "ossur-mauch",
    name: "Ossur Mauch Knee",
    manufacturer: "Ossur",
    category: "단축 굴곡제어",
    page: 115,
    activityLevel: "중등도 활동",
    bestFor: "유압식 굴곡 제어를 통해 자연스러운 체중 이동을 연습할 사용자",
    features: [
      "유압식 스탠스/스윙 제어",
      "하중 활성화 입각 안정성",
      "변속 보행 대응",
    ],
    trainingFocus: [
      "엉덩관절 과신전 없이 체중 싣기",
      "경사로/계단 하행 시 리듬 유지",
      "보폭 변화에 맞춘 스윙 타이밍 조절",
    ],
  },
  {
    id: "blatchford-kx06",
    slug: "blatchford-kx06",
    name: "Blatchford KX06",
    manufacturer: "Blatchford",
    category: "다축 굴곡제어",
    page: 119,
    activityLevel: "중등도 활동",
    bestFor: "기능적 다리 짧아짐 효과와 발 끌림 감소가 중요한 사용자",
    features: [
      "다축 링크 구조",
      "안정성과 발 끌림 감소의 균형",
      "유각기에서 자연스러운 다리 길이 변화",
    ],
    trainingFocus: [
      "짧아진 기능적 다리 길이 활용",
      "짧은 보폭 환경에서 발 끌림 점검",
      "초기 스윙의 무릎 굴곡 타이밍 조정",
    ],
  },
  {
    id: "ottobock-3r60",
    slug: "ottobock-3r60",
    name: "Ottobock 3R60",
    manufacturer: "Ottobock",
    category: "다축 굴곡제어",
    page: 121,
    activityLevel: "저·중등도 활동",
    bestFor: "안정성과 간단한 조절 범위가 중요한 재활 초기 사용자",
    features: [
      "다축 링크와 입각 안정성",
      "간결한 조절 구조",
      "초기 보행 자신감 형성에 적합",
    ],
    trainingFocus: [
      "평지 보행 안정화",
      "체중 이동 패턴 균등화",
      "보행 속도 변화에 대한 반응 교육",
    ],
  },
  {
    id: "ossur-total-knee",
    slug: "ossur-total-knee",
    name: "Ossur Total Knee",
    manufacturer: "Ossur",
    category: "다축 굴곡제어",
    page: 123,
    activityLevel: "중등도 활동",
    bestFor: "자연스러운 기구학과 발끝 지면 이탈 효율이 필요한 사용자",
    features: [
      "인체 무릎에 가까운 다축 회전",
      "유각기 안전성 향상",
      "기능적 다리 길이 단축",
    ],
    trainingFocus: [
      "스윙 중 발끝 간섭 모니터링",
      "회전중심 변화에 따른 리듬 파악",
      "불규칙 지면 대응 훈련",
    ],
  },
  {
    id: "ottobock-kenevo",
    slug: "ottobock-kenevo",
    name: "Ottobock Kenevo",
    manufacturer: "Ottobock",
    category: "전자제어식",
    page: 127,
    activityLevel: "저·중등도 활동",
    bestFor: "안전 기능과 낙상 회복이 중요한 재활 초기/고령 사용자",
    features: [
      "낙상 위험 감소 알고리즘",
      "훈련 모드 전환",
      "상황별 저항 자동 조절",
    ],
    trainingFocus: [
      "모드별 보행 전략 교육",
      "앉았다 일어서기 안정성",
      "낙상 회복 루틴 학습",
    ],
  },
  {
    id: "ottobock-c-leg-4",
    slug: "ottobock-c-leg-4",
    name: "Ottobock C-Leg 4",
    manufacturer: "Ottobock",
    category: "전자제어식",
    page: 134,
    activityLevel: "중·고강도 활동",
    bestFor: "다양한 지형과 속도 변화에 대응해야 하는 지역사회 보행 사용자",
    features: [
      "센서 기반 유압 제어",
      "계단/경사로 대응",
      "실시간 보행 단계 감지",
    ],
    trainingFocus: [
      "변속 보행 적응",
      "지형 변화에서 체간 제어 유지",
      "계단과 경사로의 일관된 리듬 형성",
    ],
  },
  {
    id: "ottobock-genium-x3",
    slug: "ottobock-genium-x3",
    name: "Ottobock Genium X3",
    manufacturer: "Ottobock",
    category: "전자제어식",
    page: 138,
    activityLevel: "고강도 활동",
    bestFor: "높은 활동성과 복합 환경 적응이 필요한 사용자",
    features: [
      "고급 센서 융합",
      "방수 기능",
      "고난도 동작 지원",
    ],
    trainingFocus: [
      "고속 보행과 방향 전환",
      "실외 복합 지면 대응",
      "고난도 기능 동작 분해 훈련",
    ],
  },
  {
    id: "ossur-rheo",
    slug: "ossur-rheo",
    name: "Ossur Rheo / Rheo 3",
    manufacturer: "Ossur",
    category: "전자제어식",
    page: 142,
    activityLevel: "중·고강도 활동",
    bestFor: "자연스러운 보행 전환과 유연한 반응성이 필요한 사용자",
    features: [
      "자기유체 기반 제어",
      "상황별 저항 변화",
      "속도 전환 대응",
    ],
    trainingFocus: [
      "보행 속도 변화 적응",
      "유각기 타이밍 인지",
      "초기 접촉의 안정성 확보",
    ],
  },
  {
    id: "ossur-rheo-xc",
    slug: "ossur-rheo-xc",
    name: "Ossur Rheo XC",
    manufacturer: "Ossur",
    category: "전자제어식",
    page: 146,
    activityLevel: "고강도 활동",
    bestFor: "거친 지형과 실외 장거리 이동이 잦은 사용자",
    features: [
      "강화된 실외 대응 기능",
      "활동성 높은 환경에 적합",
      "보행 적응 알고리즘",
    ],
    trainingFocus: [
      "실외 환경 변화 대응",
      "오르막/내리막 안전성",
      "피로 누적 시 전략 수정",
    ],
  },
  {
    id: "blatchford-orion-3",
    slug: "blatchford-orion-3",
    name: "Blatchford Orion 3",
    manufacturer: "Blatchford",
    category: "전자제어식",
    page: 152,
    activityLevel: "중·고강도 활동",
    bestFor: "계단, 경사로, 실내외 전환이 많은 지역사회 사용자",
    features: [
      "전자제어식 유압 무릎",
      "입각기 굴곡 제어",
      "다양한 지형 전환 지원",
    ],
    trainingFocus: [
      "경사로/계단 리드미컬한 체중 이동",
      "앉기와 서기 사이클 반복",
      "실내외 보행 패턴 차이 조율",
    ],
  },
];

export const videos: VideoResource[] = [
  {
    id: "tt-stage1-warmup",
    title: "하퇴 1단계 준비운동",
    stage: "1단계",
    audience: "하퇴",
    page: 64,
    description: "혈액순환을 촉진하고 이후 스트레칭과 근력 훈련을 준비하는 짧은 워밍업 루틴",
  },
  {
    id: "tt-stage1-hip-flexor",
    title: "하퇴 1단계 엉덩관절 굽힘근 스트레칭",
    stage: "1단계",
    audience: "하퇴",
    page: 64,
    description: "관절구축 예방과 고관절 전면부 유연성 확보를 위한 기본 스트레칭",
  },
  {
    id: "tt-stage2-strength",
    title: "하퇴 2단계 엉덩관절 폄근 강화",
    stage: "2단계",
    audience: "하퇴",
    page: 66,
    description: "의지 제어와 추진력을 높이기 위한 중간 난이도 강화 과제",
  },
  {
    id: "tt-stage3-balance",
    title: "하퇴 3단계 스텝박스 점프 오르내리기",
    stage: "3단계",
    audience: "하퇴",
    page: 67,
    description: "고난도 균형 및 반응 속도 훈련으로 지역사회 보행 복귀를 준비",
  },
  {
    id: "tf-stage1-warmup",
    title: "대퇴 1단계 준비운동",
    stage: "1단계",
    audience: "대퇴",
    page: 69,
    description: "대퇴 절단자의 초기 체간-골반 정렬 확보를 위한 기본 준비운동",
  },
  {
    id: "tf-stage1-abduction",
    title: "대퇴 1단계 엉덩관절 모음근 강화",
    stage: "1단계",
    audience: "대퇴",
    page: 69,
    description: "소켓 제어 안정성과 측면 흔들림 감소를 위한 기초 근력 강화",
  },
  {
    id: "tf-stage2-balance",
    title: "대퇴 2단계 벽에 축구공 차기",
    stage: "2단계",
    audience: "대퇴",
    page: 70,
    description: "균형 전략과 체중 이동을 연결하는 중간 난이도 과제",
  },
  {
    id: "tf-stage3-stepbox",
    title: "대퇴 3단계 스텝박스 걸어서 오르기",
    stage: "3단계",
    audience: "대퇴",
    page: 72,
    description: "계단과 경사로 복귀를 대비한 고난도 하지 안정화 훈련",
  },
  {
    id: "cool-down-common",
    title: "하퇴·대퇴 공통 마무리운동",
    stage: "공통",
    audience: "공통",
    page: 68,
    description: "운동 후 긴장을 완화하고 다음 세션을 준비하는 정리 루틴",
  },
];

export const assessmentTemplates: AssessmentTemplate[] = [
  {
    id: "amp",
    slug: "amp",
    title: "절단환자 이동성 예측변수 (AMP)",
    description: "K-Level 예측과 의지 처방 의사결정을 지원하는 핵심 평가",
    page: 2,
    scoring: {
      method: "sum",
      label: "총점",
      interpretation: [
        { min: 0, max: 7, label: "K0-K1", description: "실내 제한적 이동 또는 의지 착용 전 단계" },
        { min: 8, max: 18, label: "K2", description: "제한적 지역사회 보행 가능성" },
        { min: 19, max: 27, label: "K3", description: "가변 보행 속도와 환경 변화 대응 가능성" },
        { min: 28, max: 40, label: "K4", description: "고강도 활동과 확장된 지역사회 이동 가능성" },
      ],
    },
    items: [
      { id: "sitting-balance", label: "앉은 자세 균형", type: "select", options: selectOptions },
      { id: "sit-stand", label: "앉았다 일어서기", type: "select", options: selectOptions },
      { id: "standing-balance", label: "기립 자세 안정성", type: "select", options: selectOptions },
      { id: "single-leg-stance", label: "단일 지지 수행", type: "select", options: selectOptions },
      { id: "obstacle-negotiation", label: "장애물 통과", type: "select", options: selectOptions },
    ],
  },
  {
    id: "general-profile",
    slug: "general-profile",
    title: "일반 현황",
    description: "절단 수준, 수술 시기, 목표, 동반질환을 기록하는 프로필 입력",
    page: 12,
    scoring: { method: "none", label: "기술형 기록" },
    items: [
      { id: "surgery-date", label: "수술 시기", type: "text" },
      { id: "amputation-level", label: "절단 수준", type: "text" },
      { id: "primary-goal", label: "현재 재활 목표", type: "text" },
      { id: "comorbidity", label: "동반질환 및 주의사항", type: "text" },
    ],
  },
  {
    id: "nrs",
    slug: "nrs",
    title: "통증 측정 (NRS)",
    description: "절단단 통증, 환상통, 활동 시 통증을 수치화해 추적",
    page: 14,
    scoring: {
      method: "average",
      label: "평균 통증점수",
      interpretation: [
        { min: 0, max: 3.9, label: "경도", description: "훈련 지속 가능, 모니터링 중심" },
        { min: 4, max: 6.9, label: "중등도", description: "훈련 강도 조절과 통증 관리 병행 필요" },
        { min: 7, max: 10, label: "중증", description: "즉각적인 통증 조절 전략과 의학적 검토 필요" },
      ],
    },
    items: [
      { id: "residual-limb-pain", label: "절단단 통증", type: "number", min: 0, max: 10 },
      { id: "phantom-pain", label: "환상통", type: "number", min: 0, max: 10 },
      { id: "exercise-pain", label: "활동 시 통증", type: "number", min: 0, max: 10 },
    ],
  },
  {
    id: "rom",
    slug: "rom",
    title: "관절가동범위 검사",
    description: "절단측과 건측의 ROM을 비교하고 구축 위험을 파악",
    page: 15,
    scoring: { method: "none", label: "각도 기록" },
    items: [
      { id: "hip-extension", label: "엉덩관절 신전 (°)", type: "number", min: -30, max: 45 },
      { id: "hip-abduction", label: "엉덩관절 벌림 (°)", type: "number", min: 0, max: 60 },
      { id: "knee-flexion", label: "무릎관절 굴곡 (°)", type: "number", min: 0, max: 150 },
      { id: "ankle-dorsiflexion", label: "발목 배측굴곡 (°)", type: "number", min: -20, max: 30 },
    ],
  },
  {
    id: "muscle-strength",
    slug: "muscle-strength",
    title: "근력검사",
    description: "몸통, 골반, 건측 하지의 핵심 근력을 MMT 기준으로 파악",
    page: 20,
    scoring: {
      method: "average",
      label: "평균 MMT",
      interpretation: [
        { min: 0, max: 2.4, label: "보조 필요", description: "중력 제거 환경 중심 훈련 필요" },
        { min: 2.5, max: 3.9, label: "기초 강화", description: "저항 증가 전 균형과 정렬 점검 필요" },
        { min: 4, max: 5, label: "기능 훈련 가능", description: "보행 및 계단 과제로 확장 가능" },
      ],
    },
    items: [
      { id: "hip-extensor", label: "엉덩관절 폄근", type: "number", min: 0, max: 5, step: 0.5 },
      { id: "hip-abductor", label: "엉덩관절 벌림근", type: "number", min: 0, max: 5, step: 0.5 },
      { id: "trunk-stability", label: "몸통 안정화", type: "number", min: 0, max: 5, step: 0.5 },
      { id: "sound-limb-strength", label: "건측 하지 근력", type: "number", min: 0, max: 5, step: 0.5 },
    ],
  },
  {
    id: "gait-function",
    slug: "gait-function",
    title: "보행기능검사",
    description: "보행 속도, 보행 보조도구, 체간 제어를 함께 확인하는 기능 평가",
    page: 30,
    scoring: { method: "average", label: "기능지표 평균", interpretation: [
      { min: 1, max: 1.9, label: "실내 중심", description: "평지 짧은 거리 보행 중심" },
      { min: 2, max: 2.9, label: "전이 단계", description: "감독 하 지역사회 보행 가능" },
      { min: 3, max: 4, label: "지역사회 보행", description: "환경 변화에 대한 대응이 가능" },
    ]},
    items: [
      { id: "walking-speed", label: "보행 속도", type: "select", options: selectOptions },
      { id: "assistive-device", label: "보조도구 의존도", type: "select", options: selectOptions },
      { id: "endurance", label: "지구력", type: "select", options: selectOptions },
      { id: "trunk-control", label: "체간 제어", type: "select", options: selectOptions },
    ],
  },
  {
    id: "fall-risk",
    slug: "fall-risk",
    title: "균형 및 낙상위험평가",
    description: "낙상력, 균형 자신감, 단일지지 수행으로 위험을 빠르게 분류",
    page: 31,
    scoring: {
      method: "sum",
      label: "위험점수",
      interpretation: [
        { min: 0, max: 4, label: "낮음", description: "표준 보행 훈련 유지" },
        { min: 5, max: 8, label: "중간", description: "보호자/치료사 감독 하 고난도 과제 진행" },
        { min: 9, max: 12, label: "높음", description: "안전 전략 교육과 환경 조정 우선" },
      ],
    },
    items: [
      { id: "fall-history", label: "최근 3개월 낙상력", type: "select", options: selectOptions },
      { id: "dual-task", label: "이중과제 수행 시 안정성", type: "select", options: selectOptions },
      { id: "single-support", label: "단일지지 수행", type: "select", options: selectOptions },
      { id: "confidence", label: "낙상에 대한 두려움", type: "select", options: selectOptions },
    ],
  },
  {
    id: "prosthetic-function",
    slug: "prosthetic-function",
    title: "의지기능평가",
    description: "의지 착용, 정렬 적응, 체중 지지 능력을 정리하는 평가",
    page: 33,
    scoring: { method: "average", label: "의지 기능 평균" },
    items: [
      { id: "don-doff", label: "착탈 능력", type: "select", options: selectOptions },
      { id: "socket-comfort", label: "소켓 편안함", type: "select", options: selectOptions },
      { id: "weight-bearing", label: "절단측 체중지지", type: "select", options: selectOptions },
      { id: "alignment-adaptation", label: "정렬 변화 적응", type: "select", options: selectOptions },
    ],
  },
  {
    id: "balance-function",
    slug: "balance-function",
    title: "균형기능평가",
    description: "정적 균형과 동적 균형 과제를 종합적으로 확인",
    page: 34,
    scoring: { method: "average", label: "균형기능 평균" },
    items: [
      { id: "quiet-stance", label: "정적 기립", type: "select", options: selectOptions },
      { id: "reach", label: "전방 도달", type: "select", options: selectOptions },
      { id: "turning", label: "회전 동작", type: "select", options: selectOptions },
      { id: "step-over", label: "장애물 넘기", type: "select", options: selectOptions },
    ],
  },
  {
    id: "abc-korean",
    slug: "abc-korean",
    title: "한국어판 활동 특이적 균형 자신감 척도",
    description: "실생활 상황에 대한 균형 자신감을 0-100으로 기록",
    page: 36,
    scoring: {
      method: "average",
      label: "평균 자신감",
      interpretation: [
        { min: 0, max: 49.9, label: "낮음", description: "낙상 두려움이 높아 단계적 노출 필요" },
        { min: 50, max: 79.9, label: "중간", description: "훈련 환경 확대와 반복 연습 필요" },
        { min: 80, max: 100, label: "높음", description: "지역사회 환경 과제 확장 가능" },
      ],
    },
    items: [
      { id: "stairs-confidence", label: "계단 오르내리기 자신감", type: "number", min: 0, max: 100 },
      { id: "crowd-confidence", label: "혼잡한 공간 보행 자신감", type: "number", min: 0, max: 100 },
      { id: "slope-confidence", label: "경사로 보행 자신감", type: "number", min: 0, max: 100 },
      { id: "transfer-confidence", label: "이동/전이 자신감", type: "number", min: 0, max: 100 },
    ],
  },
  {
    id: "mobility-capacity",
    slug: "mobility-capacity",
    title: "이동능력평가",
    description: "실내외 이동, 지역사회 장애물, 지구력 수행을 확인",
    page: 37,
    scoring: { method: "average", label: "이동능력 평균" },
    items: [
      { id: "indoor", label: "실내 이동", type: "select", options: selectOptions },
      { id: "outdoor", label: "실외 이동", type: "select", options: selectOptions },
      { id: "obstacles", label: "환경적 장애물 대응", type: "select", options: selectOptions },
      { id: "community-distance", label: "지역사회 이동 거리", type: "select", options: selectOptions },
    ],
  },
  {
    id: "activity-level",
    slug: "activity-level",
    title: "활동도 평가",
    description: "일상 활동량과 사회 복귀 수준을 점검",
    page: 39,
    scoring: { method: "average", label: "활동도 평균" },
    items: [
      { id: "daily-activity", label: "일상 활동량", type: "select", options: selectOptions },
      { id: "community-participation", label: "사회 참여", type: "select", options: selectOptions },
      { id: "work-school", label: "직업/학업 복귀", type: "select", options: selectOptions },
      { id: "exercise", label: "운동 참여", type: "select", options: selectOptions },
    ],
  },
  {
    id: "expert-mobility-scale",
    slug: "expert-mobility-scale",
    title: "절단의학 전문가 그룹 이동성 척도",
    description: "전문가 관찰을 통한 단계별 이동성 분류",
    page: 41,
    scoring: { method: "average", label: "전문가 이동성 평균" },
    items: [
      { id: "posture-transitions", label: "자세 전환", type: "select", options: selectOptions },
      { id: "uneven-ground", label: "불규칙 지면 대응", type: "select", options: selectOptions },
      { id: "stairs", label: "계단 과제", type: "select", options: selectOptions },
      { id: "speed-change", label: "속도 변화 대응", type: "select", options: selectOptions },
    ],
  },
  {
    id: "pogs",
    slug: "pogs",
    title: "의지보행관찰점수 (POGS)",
    description: "보행 주기 내 정렬과 보상 패턴을 관찰하는 점수체계",
    page: 43,
    scoring: {
      method: "sum",
      label: "총점",
      interpretation: [
        { min: 0, max: 4, label: "양호", description: "경미한 보상만 관찰" },
        { min: 5, max: 8, label: "주의", description: "주요 보행 단계에 선택적 중재 필요" },
        { min: 9, max: 12, label: "집중 중재", description: "정렬 및 제어 재교육이 우선" },
      ],
    },
    items: [
      { id: "trunk-lean", label: "몸통 옆 기울임", type: "number", min: 0, max: 2 },
      { id: "hip-extension", label: "입각기 엉덩이 최대 신전", type: "number", min: 0, max: 2 },
      { id: "toe-clearance", label: "발끝 지면 이탈", type: "number", min: 0, max: 2 },
      { id: "swing-whip", label: "유각기 채찍 운동", type: "number", min: 0, max: 2 },
      { id: "step-symmetry", label: "보폭 대칭", type: "number", min: 0, max: 2 },
    ],
  },
  {
    id: "blart",
    slug: "blart",
    title: "BLART 점수",
    description: "양측 대퇴 절단자 또는 고난도 케이스의 이동성 추론을 위한 보조 도구",
    page: 177,
    scoring: {
      method: "sum",
      label: "총점",
      interpretation: [
        { min: 0, max: 5, label: "기초 준비", description: "기본훈련 및 안전 확보 우선" },
        { min: 6, max: 12, label: "전이 단계", description: "의지 훈련과 집중 관찰 병행" },
        { min: 13, max: 20, label: "고급 진행", description: "전자제어식 무릎과 고난도 과제 검토 가능" },
      ],
    },
    items: [
      { id: "core-control", label: "몸통 제어", type: "number", min: 0, max: 4 },
      { id: "upper-limb-support", label: "상지 지지 의존도", type: "number", min: 0, max: 4 },
      { id: "weight-shift", label: "체중 이동 능력", type: "number", min: 0, max: 4 },
      { id: "confidence", label: "과제 자신감", type: "number", min: 0, max: 4 },
      { id: "environment-adaptation", label: "환경 적응", type: "number", min: 0, max: 4 },
    ],
  },
];

function assessmentSection(
  templateId: string,
  page: number,
  summary: string,
): GuideSectionSeed {
  const template = assessmentTemplates.find((candidate) => candidate.id === templateId);
  if (!template) {
    throw new Error(`Missing template: ${templateId}`);
  }

  return {
    id: `section-${template.slug}`,
    slug: template.slug,
    title: template.title,
    page,
    summary,
    tags: ["평가", "임상가", template.title],
    relatedAssessmentIds: [template.id],
    blocks: [
      richText("평가 목적", [template.description, summary]),
      checklist("입력 항목 구성", template.items.map((item) => item.label)),
      warning("활용 포인트", [
        "초기 평가와 재평가에서 동일한 조건을 유지해 변화를 비교합니다.",
        "점수는 의지 처방, 기본훈련 강도, 낙상 예방 전략과 연결해 해석합니다.",
      ]),
    ],
  };
}

const partOneIntroSections: GuideSectionSeed[] = [
  {
    id: "section-ebar-intro",
    slug: "evidence-based-rehab-program",
    title: "근거중심 절단환자 재활프로그램 소개",
    page: 2,
    summary: "EBAR는 과학적 근거, 임상 전문성, 환자 선호를 통합해 재활 과정을 표준화하는 접근입니다.",
    tags: ["EBAR", "프로토콜", "평가", "훈련"],
    blocks: [
      richText("핵심 방향", [
        "근거중심 절단환자 재활프로그램은 치료의 효율성과 예측 가능성을 높이고, 궁극적으로 기능적 결과를 극대화하는 것을 목표로 합니다.",
        "평가와 훈련을 하나의 순환 구조로 묶어, 임상가가 현실적인 목표를 설정하고 치료 반응을 추적할 수 있도록 설계됩니다.",
      ]),
      table(
        "하지절단 환자 재활 프로토콜",
        ["단계", "핵심 역할"],
        [
          ["평가 & 피드백", "신체, 기능, 통증, 심리, 사회환경 요소를 종합적으로 확인"],
          ["치료적 중재", "상처관리, 압박치료, 구축예방, 통증관리"],
          ["기본훈련", "근력, 균형, 이동, 목발보행 등 핵심 역량 강화"],
          ["격려 & 지지", "동기 유지와 심리적 지지 체계 확보"],
          ["의지장치 이해", "부품 기능, 착탈, 관리 교육"],
          ["사회복귀훈련", "계단, 경사, 대중교통, 직장·학교 적응"],
        ],
      ),
    ],
  },
  {
    id: "section-ebar-concept",
    slug: "ebar-concept-and-clinical-value",
    title: "근거중심 재활의 개념 및 임상적 의의",
    page: 2,
    summary: "근거를 토대로 의사결정을 표준화하면 재활 목표 설정, 중재 선택, 결과 추적이 한층 명확해집니다.",
    tags: ["근거중심", "표준화", "임상추론"],
    blocks: [
      richText("왜 필요한가", [
        "절단 재활은 환자의 기능 수준, 절단 수준, 통증, 심리 상태, 의지 구성에 따라 경로가 크게 달라집니다.",
        "EBAR는 이 복잡성을 표준화된 평가와 훈련 프로토콜로 연결해, 치료팀이 같은 언어로 의사결정을 내릴 수 있게 합니다.",
      ]),
      checklist("임상적 가치", [
        "현실적인 단기·장기 목표 설정",
        "기능 향상 정도의 객관적 추적",
        "의지 부품 선택에 대한 근거 제시",
        "낙상 위험과 보상 패턴의 조기 발견",
      ]),
    ],
  },
  {
    id: "section-amp-core",
    slug: "core-assessment-tools",
    title: "핵심 평가 도구",
    page: 2,
    summary: "AMP와 K-Level 추론은 의지 처방과 재활 강도 결정을 잇는 중요한 연결고리입니다.",
    tags: ["AMP", "K-Level", "평가도구"],
    relatedAssessmentIds: ["amp"],
    blocks: [
      richText("AMP의 위치", [
        "절단환자 이동성 예측변수(AMP)는 현재 기능 상태를 객관적으로 평가하고 의지를 착용했을 때의 잠재적 이동 능력을 예측하는 도구입니다.",
        "특히 미국 메디케어의 K-Level 분류와 연결되어 의지 무릎, 발, 재활 목표 설정에 결정적인 근거를 제공합니다.",
      ]),
      checklist("활용 목적", [
        "K-Level의 객관적 결정",
        "의지 부품 선택과 보험 근거 마련",
        "기준선 설정과 재평가 추적",
        "낙상 고위험군 선별",
      ]),
    ],
  },
  {
    id: "section-training-structure",
    slug: "training-session-structure",
    title: "훈련 프로그램의 구조",
    page: 7,
    summary: "약 1시간의 집중 세션 안에서 준비운동, 핵심 기능 훈련, 보행 특이 과제를 순차적으로 배치합니다.",
    tags: ["세션 구조", "준비운동", "핵심 기능훈련"],
    blocks: [
      richText("세션 구성", [
        "준비운동은 심폐지구력 훈련과 유연성 운동으로 시작해 구축을 예방하고 이후 과제의 효율을 높입니다.",
        "핵심 기능 훈련은 AMP 과제와 직접 연결되며, 체간/골반/건측 및 환측 근력을 강화하고 균형 전략을 형성하는 데 초점을 둡니다.",
      ]),
      checklist("권장 세션 흐름", [
        "15분 심폐지구력 + 10분 유연성",
        "AMP 과제와 연동되는 근력·균형 과제",
        "낙상 예방 및 체중 이동 교육",
        "자가 스트레칭과 홈프로그램 전환",
      ]),
      figure(
        "기능수준별 심폐지구력 훈련",
        "트레드밀, 고정식 자전거, 상지·골반 중심 스트레칭으로 구성되는 준비운동 예시",
        "Guide Figure 1",
      ),
    ],
  },
  {
    id: "section-multidimensional-overview",
    slug: "multidimensional-assessment-overview",
    title: "하지절단환자 다차원평가 개요",
    page: 12,
    summary: "통증, ROM, 근력, 보행, 균형, 활동도, 자신감, 보행관찰을 하나의 평가 체계로 묶습니다.",
    tags: ["다차원평가", "통증", "보행", "균형"],
    blocks: [
      richText("평가 프레임", [
        "PDF의 2장 구조는 일반 현황에서 시작해 통증, ROM, 근력, 보행, 낙상위험, 균형 자신감, 활동도, 의지보행관찰점수로 이어집니다.",
        "이 순서는 신체 준비도와 기능 성과, 그리고 환자의 자신감/사회참여 수준을 함께 보도록 설계되어 있습니다.",
      ]),
      table(
        "평가 범주",
        ["범주", "초점"],
        [
          ["신체기능", "통증, ROM, 근력, 체간/골반 안정성"],
          ["기능수행", "보행, 균형, 낙상위험, 이동능력"],
          ["참여수준", "활동도, 사회복귀, 자신감"],
          ["관찰지표", "POGS, 전문가 이동성 척도, AMP"],
        ],
      ),
    ],
  },
  {
    id: "section-clinical-application",
    slug: "clinical-application-and-problem-solving",
    title: "근거중심 절단환자 재활프로그램의 임상적 적용",
    page: 62,
    summary: "평가 데이터를 문제 해결 과정에 연결해 중재 우선순위와 의지 선택을 조정합니다.",
    tags: ["임상적 적용", "문제 해결", "중재 우선순위"],
    blocks: [
      richText("문제 해결 루프", [
        "평가 결과는 단순 기록이 아니라 문제 정의, 가설 설정, 중재 선택, 재평가의 순환 과정으로 이어져야 합니다.",
        "예를 들어 체중 이동 불균형과 몸통 옆 기울임이 함께 관찰되면, 엉덩관절 벌림근 강화와 정렬 조정, 체간 제어 훈련을 동시에 묶어야 합니다.",
      ]),
      checklist("임상가 의사결정 체크포인트", [
        "평가 결과를 의지 정렬과 함께 해석했는가",
        "낙상 위험이 높을 때 고난도 과제를 미뤘는가",
        "자가운동 과제가 실제 생활 환경으로 이어지는가",
      ]),
    ],
  },
  {
    id: "section-home-rehab",
    slug: "stepwise-home-rehab-program",
    title: "하퇴·대퇴 절단자를 위한 단계별 홈 재활 운동 프로그램",
    page: 63,
    summary: "하퇴/대퇴 절단자를 각각 3단계 난이도로 나누어 준비운동, 유연성, 근력, 균형, 마무리운동을 제공합니다.",
    tags: ["홈재활", "하퇴", "대퇴", "영상"],
    relatedVideoIds: videos.map((video) => video.id),
    blocks: [
      richText("프로그램 구성", [
        "홈 재활 프로그램은 환자가 자신의 상태에 맞춰 안전하고 효과적으로 자가 운동을 수행할 수 있도록 설계된 동영상 가이드입니다.",
        "하퇴 절단 프로그램과 대퇴 절단 프로그램을 각각 1단계, 2단계, 3단계로 나누고, 준비운동-유연성-근력-균형 및 안정성-마무리운동으로 구성합니다.",
      ]),
      warning("주의사항", [
        "담당 의사 또는 물리치료사의 상담 후 시작하도록 권장합니다.",
        "통증이나 불편함이 생기면 즉시 중단하고 전문가의 조언을 구합니다.",
        "무리하지 않는 범위에서 꾸준하게 시행하는 것이 중요합니다.",
      ]),
      videoCard("대표 영상 카드", "tt-stage1-warmup"),
      videoCard("대표 영상 카드", "tf-stage1-warmup"),
    ],
  },
];

const assessmentSections: GuideSectionSeed[] = [
  assessmentSection("general-profile", 12, "일반 현황은 이후 모든 재활 의사결정의 기준선이 됩니다."),
  assessmentSection("nrs", 14, "절단단 통증과 환상통의 변화는 훈련 강도와 의지 착용 지속시간 조정에 직접 연결됩니다."),
  assessmentSection("rom", 15, "관절가동범위는 구축 예방과 보행 전략의 범위를 결정합니다."),
  assessmentSection("muscle-strength", 20, "엉덩관절과 몸통 근력은 의지 제어와 체중 이동 안정성의 핵심입니다."),
  assessmentSection("gait-function", 30, "보행 기능은 속도, 지구력, 보조도구 의존도, 체간 전략을 함께 봐야 합니다."),
  assessmentSection("fall-risk", 31, "낙상 위험 평가는 고난도 과제 진입 시점과 안전 전략을 조절합니다."),
  assessmentSection("prosthetic-function", 33, "의지 기능 평가는 착탈, 정렬 적응, 체중지지 준비도를 확인합니다."),
  assessmentSection("balance-function", 34, "정적·동적 균형 모두를 점검해야 실제 지역사회 보행과 연결됩니다."),
  assessmentSection("abc-korean", 36, "자신감 지표는 기능 수준과 별도로 행동 변화를 설명하는 중요한 변수입니다."),
  assessmentSection("mobility-capacity", 37, "이동 능력 평가는 실내외 환경 전환 가능성을 정리합니다."),
  assessmentSection("activity-level", 39, "활동도 평가는 사회복귀와 운동 참여 수준을 함께 보여줍니다."),
  assessmentSection("expert-mobility-scale", 41, "전문가 이동성 척도는 관찰 기반 추론을 구조화합니다."),
  assessmentSection("pogs", 43, "POGS는 몸통 기울임, 스텝 대칭, 스윙 중 채찍 운동 같은 보상패턴을 추적합니다."),
];

const kneeClassificationSections: GuideSectionSeed[] = [
  {
    id: "section-terminology",
    slug: "terminology",
    title: "용어설명",
    page: 74,
    summary: "기본 입각/유각 상태, 단축/다축, 순간회전중심 등 의지무릎의 기구학적 용어를 정리합니다.",
    tags: ["용어", "단축", "다축", "ICR"],
    blocks: [
      terms("주요 용어", [
        {
          term: "기본 입각 상태",
          description: "의지무릎이 입각 시 굴곡 저항을 기본적으로 제공하는 상태",
        },
        {
          term: "기본 유각 상태",
          description: "체중 부하로 활성화되기 전 입각기 굴곡 저항이 비활성화된 상태",
        },
        {
          term: "순간회전중심(ICR)",
          description: "다축 무릎에서 특정 순간 실제 회전이 이루어지는 중심점",
        },
      ]),
    ],
  },
  {
    id: "section-gait-cycle",
    slug: "gait-cycle",
    title: "보행주기",
    page: 78,
    summary: "정상 보행주기 이해는 의지무릎 동작과 보상 패턴을 해석하는 기본 전제입니다.",
    tags: ["보행주기", "입각기", "유각기"],
    blocks: [
      richText("해석 포인트", [
        "Perry의 보행단계를 기준으로 입각기와 유각기의 정상 기능을 이해하면, 각 의지무릎이 어느 단계에서 어떤 지원을 제공하는지 비교하기 쉬워집니다.",
        "예를 들어 중기 유각기에서 과도한 발뒤꿈치 들림이 나타나면 긴 보폭 보행과 에너지 효율 저하로 이어질 수 있습니다.",
      ]),
      figure("Perry의 보행주기", "정상 보행 단계를 시각적으로 정리한 핵심 도식", "Guide Figure 2"),
    ],
  },
  {
    id: "section-prosthetic-gait-training",
    slug: "prosthetic-gait-training",
    title: "의지보행훈련",
    page: 82,
    summary: "정렬, 체중 싣기, 속도 변화, 환경 적응을 동시에 다루는 보행특이 훈련 파트입니다.",
    tags: ["의지보행", "체중이동", "속도변화"],
    blocks: [
      checklist("보행 훈련 순서", [
        "정렬과 체중 지지 확인",
        "평지 보행의 대칭성 확보",
        "변속 보행과 방향 전환",
        "계단·경사·장애물 환경으로 확대",
      ]),
    ],
  },
  {
    id: "section-alignment-overview",
    slug: "alignment-overview",
    title: "의지 정렬의 개요",
    page: 84,
    summary: "정렬은 체중부하선과 회전축의 관계를 조절해 안정성과 움직임의 질을 바꿉니다.",
    tags: ["정렬", "관상면", "시상면"],
    blocks: [
      richText("정렬의 의미", [
        "소켓, 무릎, 발의 상대적 위치는 입각기 안정성과 유각기 다리 길이에 직접적인 영향을 줍니다.",
        "정렬 변화는 환자의 보행 보상, 에너지 소비, 낙상 위험을 함께 바꾸므로 훈련과 동시 해석이 필요합니다.",
      ]),
      figure("정렬 개요", "관상면과 시상면 정렬을 함께 보는 이유를 설명하는 블록", "Guide Figure 3-4"),
    ],
  },
  {
    id: "section-alignment-three-steps",
    slug: "alignment-three-steps",
    title: "의지 정렬의 3단계",
    page: 84,
    summary: "벤치 정렬, 정적 정렬, 동적 정렬의 세 단계를 통해 실제 보행까지 연결합니다.",
    tags: ["벤치정렬", "정적정렬", "동적정렬"],
    blocks: [
      checklist("정렬 체크 순서", [
        "기본 구조를 맞추는 벤치 정렬",
        "기립과 체중 싣기를 보는 정적 정렬",
        "실제 보행 반응을 확인하는 동적 정렬",
      ]),
    ],
  },
  {
    id: "section-transtibial-alignment",
    slug: "transtibial-alignment",
    title: "하퇴의지 정렬 기준",
    page: 85,
    summary: "하퇴 의지는 발목-발 구성과 무릎 과제보다 발끝 이탈과 체중선 안정성이 중요합니다.",
    tags: ["하퇴의지", "정렬기준"],
    blocks: [richText(undefined, ["하퇴 절단자의 정렬은 발끝 지면 이탈, 보폭 대칭, 발목 기능 대체 전략을 함께 고려해야 합니다."])],
  },
  {
    id: "section-transfemoral-alignment",
    slug: "transfemoral-alignment",
    title: "대퇴의지 정렬 기준",
    page: 85,
    summary: "대퇴 의지는 무릎 회전축과 체중부하선의 관계가 입각기 안정성을 좌우합니다.",
    tags: ["대퇴의지", "정렬기준"],
    blocks: [richText(undefined, ["대퇴 정렬은 입각기 안정성과 유각기 발 끌림 방지를 동시에 다루어야 하므로 무릎 종류와 환자 전략을 함께 해석해야 합니다."])],
  },
  {
    id: "section-gait-analysis",
    slug: "prosthetic-gait-analysis",
    title: "의지보행분석",
    page: 89,
    summary: "보행 분석은 정렬 문제와 근력/운동제어 문제를 분리해 해석하는 과정입니다.",
    tags: ["보행분석", "POGS", "보상패턴"],
    blocks: [
      richText(undefined, [
        "몸통 옆 기울임, 과도한 엉덩관절 굴곡, 스윙 중 채찍 운동은 정렬, 근력, 소켓 적합성, 사용자 전략을 함께 반영합니다.",
        "비디오 분석, POGS 점수, 임상 관찰을 묶어 중재 우선순위를 정합니다.",
      ]),
    ],
  },
  {
    id: "section-knee-selection",
    slug: "knee-selection-considerations",
    title: "의지 선택 시 고려 사항",
    page: 109,
    summary: "활동 수준, 환경 요구, 안전성, 체중, 잔존 근력, 학습 가능성을 함께 봅니다.",
    tags: ["의지선택", "활동수준", "안전성"],
    blocks: [
      table(
        "선택 체크리스트",
        ["고려 요소", "질문"],
        [
          ["활동 수준", "실내 중심인가, 변속 보행과 실외 보행이 필요한가"],
          ["안전성", "낙상 회복과 입각기 안정성이 최우선인가"],
          ["인지·학습", "모드 전환과 전자제어 이해가 가능한가"],
          ["환경", "계단, 경사, 불규칙 지면 노출이 많은가"],
        ],
      ),
    ],
  },
  {
    id: "section-knee-decision-tree",
    slug: "mechanical-vs-mpk-decision-structure",
    title: "기계식 및 전자제어식 의지무릎 의사결정구조",
    page: 110,
    summary: "기계식과 전자제어식 무릎은 사용자 목표와 안전 요구 수준에 따라 구분해 적용합니다.",
    tags: ["의사결정", "기계식", "전자제어식"],
    blocks: [
      checklist("의사결정 기준", [
        "낙상 위험과 회복 전략",
        "지역사회 보행 필요도",
        "속도 변화 및 계단 과제 요구도",
        "유지보수와 사용 편의성",
      ]),
    ],
  },
  {
    id: "section-gait-cycle-comparison",
    slug: "gait-cycle-comparison",
    title: "무릎 의지 모델별 보행주기 단계별 기능 비교 분석",
    page: 155,
    summary: "각 모델의 입각기 안정성과 유각기 대응 차이를 보행 단계 기준으로 비교합니다.",
    tags: ["비교분석", "보행주기", "모델비교"],
    blocks: [
      table(
        "대표 비교 포인트",
        ["보행 단계", "비교 질문"],
        [
          ["초기 접촉", "충격 흡수와 체중수용이 얼마나 안정적인가"],
          ["부하반응", "입각기 굴곡 제어를 활용할 수 있는가"],
          ["유각기", "발 끌림 없이 보폭 변화를 허용하는가"],
          ["환경 전환", "계단·경사로에서 별도 전략이 필요한가"],
        ],
      ),
    ],
  },
  {
    id: "section-mpk-notes",
    slug: "mpk-training-notes",
    title: "전자제어식 의지 무릎 재활훈련 참고사항",
    page: 157,
    summary: "전자제어식 무릎은 기능을 이해시키는 교육과 모드별 전략 훈련이 필수입니다.",
    tags: ["전자제어식", "재활훈련", "모드교육"],
    blocks: [
      checklist("임상가 체크포인트", [
        "모드 변화와 저항 변화를 환자가 언어로 설명할 수 있는가",
        "계단, 경사, 앉기에서 기능 활용 차이를 이해하는가",
        "배터리와 유지보수 교육이 포함되었는가",
      ]),
    ],
  },
];

const classificationSections: GuideSectionSeed[] = [
  {
    id: "section-mechanical-knee",
    slug: "mechanical-knee-joint",
    title: "기계식 의지 무릎",
    page: 101,
    summary: "전자 장치 없이 기계적 구조만으로 동작하는 무릎으로, 단순성과 예측 가능성이 강점입니다.",
    tags: ["기계식", "단순구조"],
    blocks: [richText(undefined, ["기계식 무릎은 설정이 단순하지만 속도 변화와 복합 지형 대응 범위는 제한적일 수 있습니다."])],
  },
  {
    id: "section-locking-knee",
    slug: "manual-locking-knee-joint",
    title: "잠금식 의지 무릎",
    page: 102,
    summary: "입각 안정성을 최우선으로 하는 구조로, 재활 초기와 안전성 요구가 큰 상황에 유용합니다.",
    tags: ["잠금식", "안정성"],
    blocks: [richText(undefined, ["잠금식 무릎은 안정적이지만 보행 효율과 자연스러움은 감소할 수 있어 단계적 해제가 중요합니다."])],
  },
  {
    id: "section-brake-knee",
    slug: "brake-knee-joint",
    title: "브레이크식 의지 무릎",
    page: 103,
    summary: "하중이 실릴 때 브레이크 저항으로 입각 안정성을 보조합니다.",
    tags: ["브레이크식", "입각안정성"],
    blocks: [richText(undefined, ["브레이크식 구조는 사용자의 체중 싣기 패턴에 따라 안정성이 달라지므로 훈련 중 정확한 체중 이동 교육이 중요합니다."])],
  },
  {
    id: "section-pneumatic-knee",
    slug: "pneumatic-control-knee-joint",
    title: "공압식 의지 무릎",
    page: 104,
    summary: "공압 실린더를 활용해 유각기를 조절하며, 보행 속도 변화에 일정 부분 대응합니다.",
    tags: ["공압식", "유각기제어"],
    blocks: [richText(undefined, ["공압식 무릎은 주로 유각기 제어에 강점이 있어 보폭과 리듬의 자연스러움을 높이는 데 쓰입니다."])],
  },
  {
    id: "section-hydraulic-knee",
    slug: "hydraulic-control-knee-joint",
    title: "유압식 의지 무릎",
    page: 106,
    summary: "유압 밸브를 통해 입각기와 유각기의 저항을 정교하게 조절합니다.",
    tags: ["유압식", "저항조절"],
    blocks: [richText(undefined, ["유압식 무릎은 속도 변화와 경사 과제에 상대적으로 강하지만, 환자의 부하 전략을 먼저 확보해야 성능이 드러납니다."])],
  },
  {
    id: "section-mpk",
    slug: "microprocessor-knee-joint",
    title: "전자제어식 의지 무릎",
    page: 108,
    summary: "센서와 마이크로프로세서가 보행 상황에 따라 실시간으로 저항을 조절합니다.",
    tags: ["전자제어식", "센서", "마이크로프로세서"],
    blocks: [richText(undefined, ["전자제어식 무릎은 안전성과 환경 적응성을 높이지만, 교육과 유지관리 체계가 함께 마련되어야 합니다."])],
  },
];

const modelSections: GuideSectionSeed[] = prostheticModels.map((model) => ({
  id: `section-${model.slug}`,
  slug: model.slug,
  title: model.name,
  page: model.page,
  summary: `${model.name}은/는 ${model.category} 범주에 속하며 ${model.bestFor}에 적합합니다.`,
  tags: [model.manufacturer, model.category, model.activityLevel],
  relatedModelIds: [model.id],
  blocks: [
    richText("적합한 대상", [model.bestFor, `활동 수준: ${model.activityLevel}`]),
    checklist("핵심 특징", model.features),
    checklist("훈련 시 고려사항", model.trainingFocus),
    modelCard("모델 카드", model.id),
  ],
}));

const bilateralSections: GuideSectionSeed[] = [
  {
    id: "section-bilateral-overview",
    slug: "bilateral-transfemoral-rehabilitation",
    title: "양측 대퇴 절단자의 의지재활",
    page: 162,
    summary: "양측 대퇴 절단자는 에너지 요구량과 균형 전략이 크게 달라 별도 경로가 필요합니다.",
    tags: ["양측 대퇴", "재활"],
    blocks: [richText(undefined, ["양측 대퇴 절단 재활은 스터비, 상지 지지 전략, 낙상 회복, 전자제어식 무릎 전환을 단계적으로 설계해야 합니다."])],
  },
  {
    id: "section-bilateral-ptot",
    slug: "bilateral-pt-ot-evaluation",
    title: "물리치료 및 작업치료 평가 진행",
    page: 162,
    summary: "양측 절단자는 이동성뿐 아니라 일상생활 동작과 상지 보조 전략을 함께 평가합니다.",
    tags: ["PT", "OT", "평가"],
    blocks: [checklist("평가 초점", ["상지 지지 전략", "체간 안정화", "이동/전이", "생활동작 적응"])],
  },
  {
    id: "section-bilateral-discussion",
    slug: "multidisciplinary-discussion",
    title: "다학제적 논의",
    page: 163,
    summary: "의사, 치료사, 의지보조기사가 공통 목표와 위험 관리를 합의해야 합니다.",
    tags: ["다학제", "협업"],
    blocks: [checklist("합의해야 할 항목", ["단기 목표", "보조도구 전략", "의지 진행 기준", "낙상 대응 계획"])],
  },
  {
    id: "section-bilateral-progress-mpk",
    slug: "progress-to-mpk",
    title: "전자제어식 무릎으로의 진행",
    page: 166,
    summary: "기계식 또는 스터비 단계에서 충분한 체중 이동 전략을 익힌 뒤 전자제어식으로 전환합니다.",
    tags: ["진행기준", "전자제어식"],
    blocks: [richText(undefined, ["전환 시점은 안전성, 체간 제어, 상지 지지 의존도, 학습 가능성을 함께 보고 결정합니다."])],
  },
  {
    id: "section-bilateral-dual-mpk",
    slug: "dual-mpk",
    title: "양측 전자제어식 무릎",
    page: 167,
    summary: "양측 전자제어식 무릎은 높은 잠재력을 제공하지만 모드 이해와 배터리 관리 교육이 필수입니다.",
    tags: ["양측", "전자제어식"],
    blocks: [warning("주의사항", ["대칭적 체중 이동이 형성되기 전 무리한 속도 증가를 피합니다.", "배터리 상태와 예비 전략을 반드시 교육합니다."])],
  },
  {
    id: "section-fall-recovery",
    slug: "fall-recovery",
    title: "낙상회복",
    page: 168,
    summary: "낙상 후 회복은 고난도 기능이 아니라 기본 안전기술로 조기 교육해야 합니다.",
    tags: ["낙상회복", "안전"],
    blocks: [checklist("교육 요소", ["낙상 후 멈춤", "도움 요청", "상지 사용", "보조도구 접근"])],
  },
  {
    id: "section-sit-to-stand",
    slug: "sit-to-stand",
    title: "앉았다 일어서기",
    page: 169,
    summary: "앉기와 서기는 절단측 체중지지 자신감과 무릎 굴곡 제어를 동시에 요구합니다.",
    tags: ["앉았다일어서기", "체중지지"],
    blocks: [richText(undefined, ["의자를 벽에 고정하고 절단측 엉덩이에 치료사 촉각 피드백을 주며 자신감을 높이는 접근이 제시됩니다."])],
  },
  {
    id: "section-stairs",
    slug: "stairs",
    title: "계단",
    page: 170,
    summary: "계단 훈련은 발 위치 정확도와 하중 활성화 굴곡 제어를 함께 익히는 과정입니다.",
    tags: ["계단", "굴곡제어"],
    blocks: [checklist("계단 훈련 원칙", ["낮은 계단에서 시작", "발 절반 위치 정확도 확보", "엉덩관절 굴곡으로 굴곡 제어 기능 활성화"])],
  },
  {
    id: "section-ramp",
    slug: "ramp",
    title: "경사로",
    page: 171,
    summary: "경사로는 하중을 싣는 타이밍과 체간 전경/후경 조절을 반복적으로 학습해야 합니다.",
    tags: ["경사로", "체간전략"],
    blocks: [richText(undefined, ["난간이 있고 굴곡 제어 기능이 충분히 작동될 정도의 경사로에서 시작하는 것이 권장됩니다."])],
  },
  {
    id: "section-stair-ascent",
    slug: "stair-ascent",
    title: "계단오르기",
    page: 172,
    summary: "상향 과제에서는 추진력보다 안전한 전이와 체간 정렬 유지가 우선입니다.",
    tags: ["계단오르기"],
    blocks: [richText(undefined, ["보폭, 손잡이 사용, 체중 이동 시점을 명확히 구분해 성공 경험을 쌓는 것이 중요합니다."])],
  },
  {
    id: "section-precautions",
    slug: "precautions",
    title: "주의사항",
    page: 172,
    summary: "잠금 기능 오작동, 과도한 망설임, 장비 의존도 증가를 방지하는 안전 지침입니다.",
    tags: ["주의사항", "안전"],
    blocks: [warning("임상가 메모", ["세션 중 수동 잠금 기능이 방해가 된다면 일시 해제 후 종료 시 재활성화를 확인합니다.", "체중을 싣지 않으면 무릎 기능이 제대로 작동하지 않는다는 점을 반복 교육합니다."])],
  },
];

const appendixSections: GuideSectionSeed[] = [
  {
    id: "section-mobility-grades",
    slug: "manufacturer-mobility-grades",
    title: "제조사별 이동성 등급 및 치료 목표",
    page: 174,
    summary: "Ottobock과 Ossur의 활동 수준 분류를 비교해 치료 목표를 정렬합니다.",
    tags: ["제조사", "이동성등급", "치료목표"],
    blocks: [
      table(
        "Ottobock 이동성 등급",
        ["등급", "핵심 특징", "치료 목표"],
        [
          ["M1", "실내에서 제한적 이동", "실내 서기 및 제한된 이동성 회복"],
          ["M2", "낮은 환경 장애물 극복", "실내외 제한적 이동성 회복"],
          ["M3", "다양한 속도와 환경 대응", "실내외 이동 능력의 광범위 회복"],
          ["M4", "높은 기능 요구와 충격 대응", "모든 제한 없는 실내외 이동 회복"],
        ],
      ),
      table(
        "Ossur Impact Levels",
        ["수준", "주요 활동", "예시"],
        [
          ["LOW", "부드럽고 꾸준한 일상 활동", "집 주변 이동, 지역사회 적당한 보행"],
          ["MODERATE", "속도/패턴 변화가 있는 일상 활동", "쇼핑, 실외 자신감 있는 보행"],
          ["HIGH", "빠른 걷기, 계단, 조깅 포함", "육체노동, 레크리에이션 스포츠"],
          ["EXTREME", "달리기와 육상 경기", "단거리·장거리 러닝"],
        ],
      ),
    ],
  },
  {
    id: "section-clinical-flow",
    slug: "clinical-pathway-flow",
    title: "하지절단 환자 재활을 위한 임상진료지침 순서도",
    page: 176,
    summary: "평가-중재-기본훈련-의지 이해-사회복귀의 흐름을 한 장의 경로도로 정리합니다.",
    tags: ["순서도", "임상진료지침"],
    blocks: [
      figure(
        "임상진료지침 순서도",
        "치료적 중재와 기본훈련, 의지 이해, 사회복귀가 순환적으로 연결되는 구조",
        "Appendix Figure 2",
      ),
    ],
  },
  {
    id: "section-blart-appendix",
    slug: "blart-score",
    title: "BLART 점수",
    page: 177,
    summary: "고난도 케이스에서 재활 진행 수준을 추론하는 부록 도구입니다.",
    tags: ["BLART", "부록"],
    relatedAssessmentIds: ["blart"],
    blocks: [
      richText(undefined, [
        "BLART는 양측 대퇴 절단자와 같은 고난도 사례에서 몸통 제어, 상지 지지, 환경 적응을 종합적으로 판단하는 보조 도구로 활용할 수 있습니다.",
      ]),
      checklist("사용 시점", [
        "양측 대퇴 절단자 초기 계획 수립",
        "전자제어식 무릎 전환 여부 검토",
        "낙상 회복과 고난도 과제 준비도 평가",
      ]),
    ],
  },
];

function finalizeSections(
  sections: GuideSectionSeed[],
  groupId: string,
  kind: GuideSection["kind"],
  overrides: Record<string, SectionOverride> = {},
): GuideSection[] {
  return sections.map((section, index) => {
    const override = overrides[section.slug] ?? {};

    return {
      ...section,
      ...override,
      title: override.title ?? section.title,
      summary: override.summary ?? section.summary,
      tags: override.tags ?? section.tags,
      relatedSectionIds: override.relatedSectionIds ?? section.relatedSectionIds,
      navLabel: override.navLabel ?? section.navLabel ?? override.title ?? section.title,
      groupId,
      order: index + 1,
      kind: section.kind ?? kind,
    };
  });
}

function createGuidePart(
  config: Omit<GuidePart, "groups" | "sections"> & { groups: GroupSeed[] },
): GuidePart {
  const groups = config.groups.map((group) => ({
    ...group,
    sections: finalizeSections(group.sections, group.id, group.kind, group.overrides),
  }));

  return {
    ...config,
    groups,
    sections: groups.flatMap((group) => group.sections),
  };
}

const partOneGroups: GroupSeed[] = [
  {
    id: "part-1-foundation",
    label: "Chapter 1",
    title: "근거중심 재활의 틀",
    description: "평가와 훈련을 어떤 순서와 기준으로 연결할지 먼저 정리합니다.",
    kind: "guide",
    sections: [partOneIntroSections[0], partOneIntroSections[1], partOneIntroSections[2]],
    overrides: {
      "evidence-based-rehab-program": {
        navLabel: "EBAR 소개",
        summary: "근거중심 절단 재활의 전체 프레임을 소개하며 이후 평가와 훈련 단계를 읽는 기준을 제시합니다.",
      },
      "ebar-concept-and-clinical-value": {
        navLabel: "개념과 의의",
        summary: "근거를 표준화된 임상 의사결정으로 바꾸는 이유를 설명하며 다음 평가 단계의 필요성을 연결합니다.",
      },
      "core-assessment-tools": {
        navLabel: "핵심 평가",
        summary: "AMP와 K-Level 추론의 위치를 정리하며 재활 강도와 의지 선택의 출발점을 만듭니다.",
      },
    },
  },
  {
    id: "part-1-training",
    label: "Chapter 2",
    title: "훈련 세션과 자가운동",
    description: "기준선 평가를 실제 세션 구조와 홈 프로그램으로 바꾸는 단계입니다.",
    kind: "guide",
    sections: [partOneIntroSections[3], partOneIntroSections[6]],
    overrides: {
      "training-session-structure": {
        navLabel: "훈련 설계",
        summary: "평가 결과를 한 시간 내외의 세션 흐름으로 전환할 때 어떤 과제를 먼저 배치할지 안내합니다.",
      },
      "stepwise-home-rehab-program": {
        navLabel: "자가운동",
        summary: "임상 훈련에서 확인한 과제를 하퇴·대퇴 절단자용 홈 재활 단계로 이어주는 자가운동 가이드입니다.",
      },
    },
  },
  {
    id: "part-1-baseline",
    label: "Chapter 3",
    title: "다차원 평가의 출발점",
    description: "평가 항목을 신체기능, 수행, 참여 수준으로 나눠 읽는 기준선입니다.",
    kind: "guide",
    sections: [partOneIntroSections[4], assessmentSections[0]],
    overrides: {
      "multidimensional-assessment-overview": {
        navLabel: "평가 프레임",
        summary: "통증부터 보행관찰까지의 평가 항목을 한 체계로 묶어 이후 세부 평가가 어떤 범주에 속하는지 설명합니다.",
      },
      "general-profile": { navLabel: "일반 현황" },
    },
  },
  {
    id: "part-1-performance",
    label: "Chapter 4",
    title: "신체기능과 수행 평가",
    description: "통증, ROM, 근력, 보행, 낙상위험을 통해 훈련 준비도와 안전성을 확인합니다.",
    kind: "assessment",
    sections: assessmentSections.slice(1, 8),
    overrides: {
      nrs: { navLabel: "통증" },
      rom: { navLabel: "ROM" },
      "muscle-strength": { navLabel: "근력" },
      "gait-function": { navLabel: "보행" },
      "fall-risk": { navLabel: "낙상위험" },
      "prosthetic-function": { navLabel: "의지기능" },
      "balance-function": { navLabel: "균형기능" },
    },
  },
  {
    id: "part-1-participation",
    label: "Chapter 5",
    title: "참여·관찰 지표",
    description: "자신감, 활동도, 전문가 관찰 지표를 통해 지역사회 적응과 다음 의사결정을 정리합니다.",
    kind: "assessment",
    sections: [...assessmentSections.slice(8), partOneIntroSections[5]],
    overrides: {
      "abc-korean": { navLabel: "ABC 자신감" },
      "mobility-capacity": { navLabel: "이동능력" },
      "activity-level": { navLabel: "활동도" },
      "expert-mobility-scale": { navLabel: "전문가 이동성" },
      pogs: { navLabel: "POGS" },
      "clinical-application-and-problem-solving": {
        navLabel: "임상 적용",
        summary: "앞선 평가 결과를 문제 정의와 중재 우선순위로 연결해 실제 치료계획으로 바꾸는 마무리 섹션입니다.",
      },
    },
  },
];

const partTwoGroups: GroupSeed[] = [
  {
    id: "part-2-principles",
    label: "Chapter 1",
    title: "기초 개념과 보행 원리",
    description: "용어와 보행주기를 먼저 잡아야 이후 정렬과 모델 비교가 읽힙니다.",
    kind: "guide",
    sections: kneeClassificationSections.slice(0, 2),
    overrides: {
      terminology: { navLabel: "용어" },
      "gait-cycle": { navLabel: "보행주기" },
    },
  },
  {
    id: "part-2-alignment",
    label: "Chapter 2",
    title: "정렬과 보행분석",
    description: "정렬, 체중부하선, 보행관찰을 함께 읽으며 문제 원인을 분리합니다.",
    kind: "guide",
    sections: kneeClassificationSections.slice(2, 8),
    overrides: {
      "prosthetic-gait-training": { navLabel: "보행훈련" },
      "alignment-overview": { navLabel: "정렬 개요" },
      "alignment-three-steps": { navLabel: "정렬 3단계" },
      "transtibial-alignment": { navLabel: "하퇴 정렬" },
      "transfemoral-alignment": { navLabel: "대퇴 정렬" },
      "prosthetic-gait-analysis": {
        navLabel: "보행분석",
        relatedSectionIds: ["section-pogs"],
      },
    },
  },
  {
    id: "part-2-selection",
    label: "Chapter 3",
    title: "무릎 분류와 선택 기준",
    description: "기계식과 전자제어식 무릎의 역할을 스크리닝과 결정 구조로 나눠 읽습니다.",
    kind: "guide",
    sections: [
      kneeClassificationSections[8],
      kneeClassificationSections[9],
      ...classificationSections,
    ],
    overrides: {
      "knee-selection-considerations": {
        navLabel: "선택 기준",
        summary: "활동 수준, 낙상 위험, 인지, 환경 요구를 먼저 거르며 어떤 무릎군을 검토할지 정하는 스크리닝입니다.",
        relatedSectionIds: ["section-mobility-grades"],
      },
      "mechanical-vs-mpk-decision-structure": {
        navLabel: "결정 구조",
        summary: "안전성, 환경 요구, 학습 가능성을 기준으로 기계식과 전자제어식 무릎 중 어떤 방향으로 좁혀갈지 정리합니다.",
        relatedSectionIds: ["section-mobility-grades"],
      },
      "mechanical-knee-joint": { navLabel: "기계식" },
      "manual-locking-knee-joint": { navLabel: "잠금식" },
      "brake-knee-joint": { navLabel: "브레이크식" },
      "pneumatic-control-knee-joint": { navLabel: "공압식" },
      "hydraulic-control-knee-joint": { navLabel: "유압식" },
      "microprocessor-knee-joint": { navLabel: "전자제어식" },
    },
  },
  {
    id: "part-2-models",
    label: "Chapter 4",
    title: "대표 모델 비교",
    description: "비교 기준을 먼저 보고 대표 모델별 특징과 훈련 포인트를 이어서 확인합니다.",
    kind: "model",
    sections: [kneeClassificationSections[10], ...modelSections],
    overrides: {
      "gait-cycle-comparison": {
        title: "모델별 기능 비교",
        navLabel: "모델 비교",
        summary: "초기 접촉부터 계단·경사까지 각 모델의 입각기 안정성과 유각기 대응 차이를 보행 단계별로 비교합니다.",
        relatedSectionIds: ["section-mobility-grades"],
      },
    },
  },
  {
    id: "part-2-mpk",
    label: "Chapter 5",
    title: "전자제어식 무릎 훈련",
    description: "MPK의 개념 이해, 모델 특성, 상황별 훈련 전략을 한 묶음으로 학습합니다.",
    kind: "guide",
    sections: [classificationSections[5], kneeClassificationSections[11]],
    overrides: {
      "microprocessor-knee-joint": { navLabel: "MPK 정의" },
      "mpk-training-notes": {
        navLabel: "MPK 훈련",
        relatedSectionIds: ["section-mobility-grades"],
      },
    },
  },
  {
    id: "part-2-bilateral",
    label: "Chapter 6",
    title: "양측 대퇴 절단 재활",
    description: "양측 대퇴 절단자의 평가, 전환, 낙상회복, 계단·경사 과제를 별도 경로로 정리합니다.",
    kind: "guide",
    sections: bilateralSections,
    overrides: {
      "bilateral-transfemoral-rehabilitation": {
        navLabel: "양측 재활",
        relatedSectionIds: ["section-blart-appendix"],
      },
      "bilateral-pt-ot-evaluation": { navLabel: "평가" },
      "multidisciplinary-discussion": { navLabel: "다학제" },
      "progress-to-mpk": {
        navLabel: "전환",
        relatedSectionIds: ["section-blart-appendix"],
      },
      "dual-mpk": {
        navLabel: "양측 MPK",
        relatedSectionIds: ["section-blart-appendix"],
      },
      "fall-recovery": {
        navLabel: "낙상회복",
        relatedSectionIds: ["section-blart-appendix"],
      },
      "sit-to-stand": { navLabel: "앉았다 일어서기" },
      stairs: { navLabel: "계단" },
      ramp: { navLabel: "경사로" },
      "stair-ascent": { navLabel: "계단오르기" },
      precautions: { navLabel: "주의사항" },
    },
  },
];

const referenceOverrides: Record<string, SectionOverride> = {
  "manufacturer-mobility-grades": {
    navLabel: "이동성 등급표",
    relatedSectionIds: [
      "section-knee-selection",
      "section-knee-decision-tree",
      "section-gait-cycle-comparison",
    ],
  },
  "clinical-pathway-flow": {
    title: "하지절단 환자 재활 임상진료지침 순서도",
    navLabel: "임상진료지침",
  },
  "blart-score": {
    title: "BLART 해설",
    navLabel: "BLART",
    summary: "양측 대퇴 절단자 등 고난도 케이스에서 재활 진행 수준을 읽는 보조 지표의 의미와 활용 시점을 정리합니다.",
  },
};

export const guideParts: GuidePart[] = [
  createGuidePart({
    id: "part-1",
    slug: "part-1",
    label: "PART I",
    title: "근거중심 재활평가와 기본훈련",
    description:
      "평가 프레임, 핵심 측정, 기본훈련, 홈 재활까지 임상가가 실제 재활 흐름으로 읽을 수 있게 정리합니다.",
    accent: "from-brand via-brand-soft to-accent",
    groups: partOneGroups,
  }),
  createGuidePart({
    id: "part-2",
    slug: "part-2",
    label: "PART II",
    title: "의지무릎 이해와 적용 훈련",
    description:
      "보행 원리, 정렬, 선택 기준, 대표 모델, 전자제어식 무릎 훈련, 양측 대퇴 절단 재활을 단계적으로 정리합니다.",
    accent: "from-brand-soft via-brand to-[#173a59]",
    groups: partTwoGroups,
  }),
];

export const referenceCollection: ReferenceCollection = {
  id: "reference-core",
  slug: "appendix",
  label: "REFERENCE",
  title: "참고자료",
  description:
    "제조사 이동성 등급표, 임상진료지침 순서도, BLART 해설을 가이드 본문과 연결되는 참고 레이어로 제공합니다.",
  items: finalizeSections(appendixSections, "reference-core", "reference", referenceOverrides),
};

export const appendixGuidePart: GuidePart = {
  id: "part-3",
  slug: "part-3",
  label: "PART III",
  title: referenceCollection.title,
  description: referenceCollection.description,
  accent: "from-[#173a59] via-brand to-accent",
  groups: [
    {
      id: "reference-core",
      label: "Reference",
      title: "핵심 참고자료",
      description: "가이드 본문을 보완하는 표, 순서도, 해설 자료입니다.",
      sections: referenceCollection.items,
    },
  ],
  sections: referenceCollection.items,
};

export const demoPatients: PatientRecord[] = [
  {
    id: "patient-kim",
    name: "김민수",
    amputationLevel: "대퇴 절단",
    goal: "전자제어식 무릎 적응과 지역사회 보행 복귀",
    assignedClinician: "이강표",
    riskLabel: "중간 낙상위험",
    lastSessionId: "session-kim-pogs",
  },
  {
    id: "patient-park",
    name: "박서연",
    amputationLevel: "하퇴 절단",
    goal: "홈 재활 2단계에서 3단계로 진행",
    assignedClinician: "김재활",
    riskLabel: "낮은 낙상위험",
    lastSessionId: "session-park-abc",
  },
  {
    id: "patient-choi",
    name: "최영호",
    amputationLevel: "양측 대퇴 절단",
    goal: "양측 전자제어식 무릎 전환 검토",
    assignedClinician: "이강표",
    riskLabel: "높은 낙상위험",
    lastSessionId: "session-choi-blart",
  },
];

export const demoSessions: AssessmentSessionRecord[] = [
  {
    id: "session-kim-pogs",
    patientId: "patient-kim",
    templateId: "pogs",
    title: "POGS 초기 평가",
    status: "진행 중",
    updatedAt: "2026-04-22",
    note: "부하반응기 체중 이동과 몸통 옆 기울임 재교육 필요",
    initialResponses: {
      "trunk-lean": 1,
      "hip-extension": 1,
      "toe-clearance": 2,
      "swing-whip": 1,
      "step-symmetry": 1,
    },
  },
  {
    id: "session-park-abc",
    patientId: "patient-park",
    templateId: "abc-korean",
    title: "균형 자신감 추적",
    status: "검토 완료",
    updatedAt: "2026-04-20",
    note: "계단과 경사로 자신감 회복이 다음 목표",
    initialResponses: {
      "stairs-confidence": 55,
      "crowd-confidence": 72,
      "slope-confidence": 48,
      "transfer-confidence": 80,
    },
  },
  {
    id: "session-choi-blart",
    patientId: "patient-choi",
    templateId: "blart",
    title: "양측 대퇴 절단 BLART 스크리닝",
    status: "초안",
    updatedAt: "2026-04-18",
    note: "상지 지지 감소와 체중 이동 전략 반복이 필요",
    initialResponses: {
      "core-control": 2,
      "upper-limb-support": 1,
      "weight-shift": 2,
      "confidence": 2,
      "environment-adaptation": 1,
    },
  },
];

export const roleAssignments: RoleAssignment[] = [
  {
    email: "admin@example.com",
    role: "admin",
    note: "초기 CMS와 사용자 역할 설정을 담당하는 관리자 계정",
  },
  {
    email: "clinician@example.com",
    role: "clinician",
    note: "평가 입력과 환자 세션 기록을 사용하는 임상가 계정",
  },
];

export const homepageMetrics = [
  { label: "학습 파트", value: `${guideParts.length}` },
  { label: "가이드 그룹", value: `${guideParts.reduce((sum, part) => sum + part.groups.length, 0)}개` },
  { label: "평가 템플릿", value: `${assessmentTemplates.length}종` },
  { label: "참고자료", value: `${referenceCollection.items.length}종` },
];

export const assessmentCategoryHighlights = [
  "통증, ROM, 근력, 보행, 균형, 활동도, 이동성, POGS, BLART를 포함",
  "점수 계산 로직은 템플릿 기반으로 분리",
  "추후 Supabase에 저장 가능한 구조",
];

export function getAllGuideSections() {
  return guideParts.flatMap((part) =>
    part.sections.map((section) => ({
      ...section,
      part,
    })),
  );
}

export function getAllReferenceItems() {
  return referenceCollection.items;
}
