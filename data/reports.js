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
  }
