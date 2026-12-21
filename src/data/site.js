import workflowStepA from '../assets/workflow-step-a.jpg';
import workflowStepB from '../assets/workflow-step-b.jpg';
import workflowStepC from '../assets/workflow-step-c.jpg';
import workflowStepD from '../assets/workflow-step-d.jpg';
import workflowStepE from '../assets/workflow-step-e.jpg';
import workflowStepF from '../assets/workflow-step-f.jpg';
import workflowStepG from '../assets/workflow-step-g.jpg';
import workflowStepH from '../assets/workflow-step-h.jpg';
import workflowStepI from '../assets/workflow-step-i.jpg';
import deliverableDSM from '../assets/deliverable-dsm.jpg';
import deliverableOrthophoto from '../assets/deliverable-orthophoto.jpg';
import deliverable3DModel from '../assets/deliverable-3d-model.jpg';
import deliverableTopographicMap from '../assets/deliverable-topographic-map.jpg';

export const capabilities = [
  {
    number: '01',
    title: '기술사 자체 보유',
    description:
      '측량 및 지형공간정보기술사의 직접 지휘 하에 성과품 검증 프로세스를 거쳐 오차 없는 데이터를 산출합니다.',
  },
  {
    number: '02',
    title: '공공측량·지질조사 면허',
    description:
      '공공측량업 및 지질조사 및 탐사업(엔지니어링사업 토질·지질) 등록 업체로서 관계 법령과 작업 규정을 완벽히 준수합니다.',
  },
  {
    number: '03',
    title: '드론 매핑 기술 고도화',
    description:
      '회전익·고정익 고정밀 RTK 드론 및 정밀 후처리 소프트웨어를 활용하여 접근이 어려운 지역도 신속하게 데이터화합니다.',
  },
  {
    number: '04',
    title: '최적화 및 데이터 기반',
    description:
      '단순 측량을 넘어 가성비와 운용 효율을 극대화한 데이터 구조를 설계하며 디지털 트윈 연계 인프라 구축을 실현합니다.',
  },
];

export const businessAreas = [
  {
    title: '공공측량',
    tasks: [
      '국가기준점 및 공공기준점 측량',
      '도시계획 지도 제작 및 도로/지형 수치지도 수정',
      '지자체 시설물 관리용 정밀 측량',
    ],
    strengths: [
      '기술사 성과 검증을 통한 오차 제로화',
      '공공 성과심사 원패스(One-Pass) 프로세스 노하우 보유',
    ],
  },
  {
    title: '드론(UAV) 전문 측량',
    tasks: [
      'cm급 정밀 고해상도 정사영상(Ortho-image) 제작',
      '3D 지형 점군 데이터(Point Cloud) 모델링',
      '광역 토공량 산출 및 디지털 정밀 지형 분석',
    ],
    strengths: [
      '전통 측량 방식 대비 작업 시간 80% 이상 단축',
      '현장 여건별 최적의 센서/기종 커스터마이징 매핑',
    ],
  },
  {
    title: '지형공간정보 (GIS)',
    tasks: [
      '수치지도 DB 구축 및 GIS 속성 데이터 매핑',
      '스마트시티 및 디지털 트윈 플랫폼 연계 데이터 가공',
      '3D 실감형 공간정보 모델링 백데이터 제공',
    ],
    strengths: [
      '플랫폼에 즉시 최적화 적용이 가능한 경량화/정밀화 표준 데이터 가공 기술력',
    ],
  },
  {
    title: '지질조사 및 탐사업',
    tasks: ['지반조사용역 (시추조사, 토질시험, 지질조사, 보고서 작성 등)'],
    strengths: [
      '엔지니어링사업(토질·지질) 등록 업체로서 신뢰도 높은 지반조사 및 성과 보고서 작성',
    ],
  },
  {
    title: '일반 및 설계 측량',
    tasks: [
      '토목 설계 단계별 노선/단지/현황 측량',
      '공사 전·중·후 지형 변화 추적 측량 및 검측',
    ],
    strengths: ['정밀 GNSS 장비 기반 신속 현장 기동성', '오차 최소화를 통한 시공 원가 절감 기여'],
  },
];

export const workflow = [
  { title: '작업계획 수립', image: workflowStepA },
  { title: '대공표지 설치', image: workflowStepB },
  { title: '지상기준점 측량 (GCP)', image: workflowStepC },
  { title: '드론 사진 촬영', image: workflowStepD },
  { title: '항공삼각측량 / Point Cloud 생성', image: workflowStepG },
  { title: '수치표면모델 (DSM) 생성', image: workflowStepE },
  { title: '정사영상지도 제작', image: workflowStepF },
  { title: '지형지물 3D 묘사 / 수치지형도 제작', image: workflowStepH },
  { title: '품질관리 및 정밀점검', image: workflowStepI },
];

export const deliverables = [
  {
    title: '수치표면모델 (DSM)',
    description: '고도 정보 기반 정밀 지형·지물 표면 모델',
    image: deliverableDSM,
  },
  {
    title: '정사영상 (Ortho-image)',
    description: '기하보정이 완료된 고해상도 정밀 영상지도',
    image: deliverableOrthophoto,
  },
  {
    title: '3D 모델링',
    description: '실감형 입체 지형·시설물 3차원 모델',
    image: deliverable3DModel,
  },
  {
    title: '수치지형도 제작 (벡터화)',
    description: '설계 및 GIS 연계가 가능한 정밀 벡터 지형도',
    image: deliverableTopographicMap,
  },
];

export const surveyRecords = [
  ['2026-12-10 ~ 2027-12-31', '삼동배수분구 외 1개소 도시침수예방사업 기본 및 실시설계용역', '의왕시 도시주택국 하수과'],
  ['2026-11-20 ~ 2027-06-16', '국도21호선 남동교차로 개선공사 기본 및 실시설계용역을 위한 지형현황도(무인비행장치)작성', '대전지방국토관리청'],
  ['2026-01-03 ~ 2026-10-30', '경부선 청도-부산간 작업자 이동통로 확보를위한 기술조사 및 실시설계 용역(드론측량수행_75km)', '국가철도공단'],
  ['2025-02-25 ~ 2025-05-31', '2026여수세계섬박람회 주행사장 조성 기본 및 실시설계용역을 위한 지형현황도(무인비행장치)작성', '재단법인2026여수세계섬박람회조직위원회'],
  ['2025-02-10 ~ 2025-12-31', '양기-양지 도로 확포장공사 기본 및 실시설계 용역을 위한 지형현황도(무인비행장치)작성', '경기도 건설본부 도로건설과'],
  ['2025-02-17 ~ 2025-06-16', '이천 공공하수처리시설 증설사업 기본 및 실시설계를 위한 지형측량(무인비행장치)용역', '이천시 상하수도사업소'],
  ['2024-11-11 ~ 2025-11-13', '국도17호선 여수 소라 덕양교차로 개선공사 실시설계용역', '익산지방국토관리청'],
  ['2024-07-29 ~ 2024-12-31', '중앙선 용문차량기지 외 17개소 재해예방공사 실시설계용역', '국가철도공단'],
  ['2024-06-03 ~ 2024-12-31', '단양군 생활권 보행환경 종합정비사업 실시설계용역', '단양군청'],
  ['2024-05-24 ~ 2024-12-02', '서산공항 건설사업 타당성평가 및 기본계획 수립용역을 위한 지형측량(무인비행장치) 용역', '국토교통부 공항건설팀'],
  ['2024-01-02 ~ 2024-12-04', '장안면 노진리 소규모공공하수도 설치사업 측량조사 용역', '화성시 맑은물사업소'],
  ['2023-12-14 ~ 2024-05-15', '백령도 소형공항 건설사업 타당성평가 및 기본계획 수립을 위한 지형측량(무인비행장치) 용역', '국토교통부 공항건설팀'],
  ['2023-01-13 ~ 2023-09-30', '국립축산과학원 축산자원 개발부 이전에 따른 이주단지 조성사업 조사설계용역', '농촌진흥청 국립축산과학원'],
  ['2022-09-19 ~ 2023-01-22', '국립산림레포츠진흥센터 조성사업 건축기획 및 타당성 조사', '산림청 산림휴양등산과'],
  ['2022-02-02 ~ 2022-03-31', '대전차량기술단 인입철도 이설공사 실시설계', '국가철도공단'],
  ['2022-01-20 ~ 2022-12-27', '윗배우니천(소하천) 정비사업 실시설계 용역', '파주시 친수하천과'],
  ['2021-01-05 ~ 2021-10-12', '고모IC-송우간 도로 확·포장공사 기본 및 실시설계 용역', '포천시/도로과'],
  ['2020-11-23 ~ 2021-09-24', '속달지구내 도로개설공사 기본 및 실시설계용역', '군포시 건설과'],
  ['2020-11-23 ~ 2021-09-24', '둔터지구내 도로개설공사 기본 및 실시설계용역', '군포시 건설과'],
  ['2020-05-20 ~ 2020-10-31', '국가지원지방도68호선 경주강동-안강 건설공사 기본 및 실시설계용역', '부산지방국토관리청'],
];

export const geoRecords = [
  ['2021-11-03', '국립축산과학원 축산자원개발부 이전에 따른 이주단지 조성사업 조사설계용역'],
  ['2022-08-24', '이천시 부필 하수관로 정비사업 기본 및 실시설계용역'],
  ['2023-04-25', '백령도 소형공항 건설사업 타당성평가 및 기본계획 수립'],
  ['2024-01-18', '서산공항 건설사업 타당성평가 및 기본계획 수립 용역'],
  ['2024-03-06', '구암2 자연재해위험개선지구 정비사업 기본 및 실시설계'],
  ['2024-04-25', '이천 공공하수처리시설 증설사업 기본 및 실시설계용역'],
  ['2024-05-02', '중앙선 용문차량기지 외 17개소 재해예방공사 실시설계 용역'],
  ['2024-10-10', '삼동배수분구 외 1개소 도시침수예방사업 기본 및 실시설계용역'],
];

export const CONTACT_EMAIL = 'cjskms@naver.com';
export const CONTACT_PHONE = '02-2142-9296';

export const recordTypes = {
  survey: {
    tabLabel: '측량 실적',
    title: '측량 수행실적',
    description: '(주)토아엔지니어링 공공측량·드론측량·설계측량 주요 용역 수행 실적',
    records: surveyRecords,
  },
  geo: {
    tabLabel: '지반조사 실적',
    title: '지반조사 수행실적',
    description: '지질조사 및 탐사업 (엔지니어링사업 토질·지질) 등록 업체',
    records: geoRecords,
  },
};

export const menuItems = [
  { label: '회사소개', href: '/' },
  { label: '핵심역량', href: '/#capabilities', section: 'capabilities' },
  { label: '사업분야', href: '/#business', section: 'business' },
  { label: '드론프로세스', href: '/#process', section: 'process' },
  { label: '측량 실적', href: '/records/survey' },
  { label: '지반조사 실적', href: '/records/geo' },
  { label: '문의', href: '/#contact', section: 'contact' },
];

// 측량 실적에서 중복을 뺀 발주처 목록 (실적 순서 유지)
export const clients = [...new Set(surveyRecords.map(([, , client]) => client))];

export const facts = [
  { value: `${surveyRecords.length}건`, label: '측량 주요 용역 실적' },
  { value: `${geoRecords.length}건`, label: '지반조사 용역 실적' },
  { value: '기술사 보유', label: '측량 및 지형공간정보기술사 직접 지휘' },
  { value: '면허 2종', label: '공공측량업 · 지질조사 및 탐사업' },
];

// 배포 주소. 자체 도메인을 연결하면 이 값만 바꾸면 됩니다.
export const SITE_URL = 'https://toaofficial.vercel.app';

// 검색엔진 소유 확인 코드 (서치 콘솔 / 서치어드바이저의 "HTML 태그" 방식에서 발급)
export const SITE_VERIFICATION = {
  google: 'TFtj13Kb8suFdgiaLRV0Lmv2yy0oSkIhKPzcDpFv5l0',
  naver: 'c09115052da50d0ffbeba50a2f699391458d4026',
};
