// 리포트 목록. 새 리포트를 추가하려면 아래 형식대로 항목을 하나 더 넣으면 돼.
//
// title    : 리포트 제목 (필수)
// ticker   : 종목명/티커 (선택)
// market   : "국내" | "해외" | "매크로" | "산업"   → 상단 필터에 쓰임
// sector   : 섹터 태그 (선택)
// opinion  : "Buy" | "Neutral" | "Sell" | ""      → 비워두면 배지 없음
// date     : "2026-11" 처럼 연-월 (선택, 최신순 정렬에 쓰임)
// summary  : 한두 줄 핵심 요약
// file     : reports/ 폴더에 넣은 PDF 파일명 (예: "reports/hd-electric.pdf"). 비워두면 '준비 중'으로 표시
// note     : 팀 리포트일 때 맡은 파트 등 (선택)
//
// ※ 아래 투자의견·날짜·요약은 비워두거나 임시로 써둔 부분이 있으니 실제 리포트 내용으로 꼭 고쳐줘.

window.REPORTS = [
  {
    title: "HD현대일렉트릭 기업분석",
    ticker: "267260",
    market: "국내",
    sector: "전력기기",
    opinion: "",
    date: "",
    summary: "AI 데이터센터와 전력망 투자 사이클 속 변압기·전력기기 수요를 바탕으로 실적을 추정하고 밸류에이션을 진행했다.",
    file: "",
    note: "학회 2인 팀 · 실적 추정 Excel 모델, 밸류에이션 담당"
  },
  {
    title: "Coherent Corp. 기업분석",
    ticker: "COHR",
    market: "해외",
    sector: "광통신 · 포토닉스",
    opinion: "",
    date: "",
    summary: "AI 데이터센터용 광트랜시버·포토닉스 수요를 중심으로 멀티플 기반 밸류에이션을 수행했다.",
    file: "",
    note: "금융투자학회 기업분석"
  },
  {
    title: "Vertex Pharmaceuticals 분석",
    ticker: "VRTX",
    market: "해외",
    sector: "바이오",
    opinion: "",
    date: "",
    summary: "바이오파마 산업분석부터 시작해 CF 치료제 프랜차이즈와 JOURNAVX(급성 통증) 매출 추정을 다뤘다.",
    file: "",
    note: "RICH 해외주 팀 · 산업분석, JOURNAVX 매출 추정 담당"
  },
  {
    title: "Intercontinental Exchange: AI 수익화와 금융 인프라",
    ticker: "ICE",
    market: "해외",
    sector: "금융 인프라",
    opinion: "",
    date: "",
    summary: "FY2025 10-K와 2026년 2분기 실적, MarketAxess 인수를 바탕으로 FDMI 사업과 AI 수익화 논리를 점검했다.",
    file: "",
    note: ""
  },
  {
    title: "원전·SMR과 AI 전력 수요",
    ticker: "두산에너빌리티 · Centrus Energy",
    market: "산업",
    sector: "에너지",
    opinion: "",
    date: "",
    summary: "AI 데이터센터 전력 수요 증가가 원전과 SMR 밸류체인에 미치는 영향을 분석했다.",
    file: "",
    note: ""
  },
  {
    title: "디지털자산 입법과 스테이블코인 수혜주",
    ticker: "헥토파이낸셜 · 우리기술투자",
    market: "국내",
    sector: "핀테크",
    opinion: "",
    date: "",
    summary: "국내 디지털자산 법안과 스테이블코인 도입 논의가 관련 종목에 주는 노출도를 살펴봤다.",
    file: "",
    note: ""
  },
  {
    title: "스테이블코인 법안(GENIUS·CLARITY)과 투자 전략",
    ticker: "",
    market: "매크로",
    sector: "디지털자산",
    opinion: "",
    date: "",
    summary: "미국 스테이블코인 입법 흐름을 정리하고 이에 따른 투자 전략을 제시했다.",
    file: "",
    note: ""
  },
  {
    title: "미 국채 시장 스트레스와 일본 금리",
    ticker: "",
    market: "매크로",
    sector: "금리",
    opinion: "",
    date: "",
    summary: "미국 국채 시장의 스트레스 요인과 일본 금리 움직임이 주는 파급 효과를 다뤘다.",
    file: "",
    note: ""
  },
  {
    title: "'AI 패러독스'와 엔터프라이즈 소프트웨어",
    ticker: "ServiceNow · 삼성SDS",
    market: "해외",
    sector: "소프트웨어",
    opinion: "",
    date: "",
    summary: "AI 확산이 엔터프라이즈 소프트웨어 기업에 기회인지 위협인지를 따져봤다.",
    file: "",
    note: ""
  },
  {
    title: "SK오션플랜트: 해상풍력 정책 수혜",
    ticker: "100090",
    market: "국내",
    sector: "해상풍력",
    opinion: "",
    date: "",
    summary: "국내 해상풍력 정책 방향과 하부구조물 수주 가능성을 점검했다.",
    file: "",
    note: ""
  },
  {
    title: "BGF리테일: 인플레이션 프록시",
    ticker: "282330",
    market: "국내",
    sector: "유통",
    opinion: "",
    date: "",
    summary: "편의점 업황을 물가 흐름의 대리 지표로 보고 BGF리테일을 분석했다.",
    file: "",
    note: ""
  }
];
