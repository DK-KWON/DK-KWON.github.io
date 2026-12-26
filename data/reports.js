// 리포트 목록. 새 리서치를 추가하려면 아래 형식대로 항목을 하나 더 넣으면 돼.
//
// title    : 제목 (필수)
// ticker   : 종목명/티커 (선택)
// market   : "국내" | "해외" | "매크로" | "산업"   → 상단 필터에 쓰임
// sector   : 섹터 태그 (선택)
// opinion  : "Buy" | "Neutral" | "Sell" | ""      → 비워두면 '—'
// target   : 목표주가, 단위까지 (예: "841,200원", "$237.14") (선택)
// targetYear : 목표주가 기준 연도 (예: "2028E") (선택)
// date     : "2026-11" 처럼 연-월 (선택, 최신순 정렬에 쓰임. 맨 위 리포트에 NEW 표시)
// summary  : 한두 줄 핵심 요약
// report   : 리포트 파일 경로 (예: "reports/hd-electric-report.pdf")
// slides   : PPT 파일 경로 (예: "reports/hd-electric-slides.pdf" 또는 ".pptx")
//            → 둘 다 비워두면 '준비 중', 하나만 채우면 그 버튼만 보여
//            → PDF는 브라우저에서 바로 열리고, PPT(.pptx)는 다운로드돼
// note     : 팀 리포트일 때 맡은 파트 등 (선택)
//
// ※ 파일 끝의 ]; 는 지우면 안 돼. 마지막 항목 뒤에는 쉼표를 붙이지 않기.

window.REPORTS = [
  {
    title: "AI 산업분석: 수요보다 돈줄이 속도를 정한다",
    ticker: "",
    market: "산업",
    sector: "AI 인프라",
    opinion: "",
    date: "2026-11",
    summary: "AI 수요는 실적으로 확인됐지만 2027년 이후 성장 속도는 신용 시장과 AI 매출이 좌우한다는 관점에서 가치사슬별 강약을 점검.",
    report: "reports/AI_Industry_report.pdf?v=3",
    slides: "",
    note: "개인 리서치"
  },
  {
    title: "HD현대일렉트릭",
    ticker: "267260",
    market: "국내",
    sector: "전력기기",
    opinion: "Buy",
    target: "841,200원",
    targetYear: "2028E",
    date: "2026-11",
    summary: "AI 데이터센터와 전력망 투자 사이클 속 변압기·전력기기 수요를 바탕으로 실적을 추정하고 밸류에이션을 진행.",
    report: "",
    slides: "reports/HDHyundaiElectric_PPT.pdf",
    note: "2026-2 RICH 신입세미나"
  },
  {
    title: "Vertex Pharmaceuticals",
    ticker: "VRTX",
    market: "해외",
    sector: "바이오",
    opinion: "Buy",
    target: "$865.84",
    targetYear: "2028E",
    date: "2026-10",
    summary: "바이오파마 산업분석과 CF 치료제, JOURNAVX(급성 통증) 등 매출 추정.",
    report: "reports/Vertex_report.pdf",
    slides: "reports/Vertex_PPT.pdf",
    note: "2026-2 RICH 해외주"
  },
  {
    title: "Intercontinental Exchange",
    ticker: "ICE",
    market: "해외",
    sector: "금융 인프라",
    opinion: "Buy",
    target: "$237.14",
    targetYear: "2028E",
    date: "2026-09",
    summary: "MarketAxess 인수를 바탕으로 FDMI 사업과 AI 수익화 논리를 점검.",
    report: "reports/ICE_report.pdf?v=2",
    slides: "reports/ICE_PPT.pdf",
    note: "2026-2 RICH 해외주"
  },
  {
    title: "美 장기금리는 고착, 9월 클래리티법이 분기점",
    ticker: "",
    market: "매크로",
    sector: "금리 · 미 국채",
    opinion: "",
    date: "2026-08",
    summary: "재정적자·인플레이션 우려와 해외 수요 이탈로 미 장기금리가 높게 고착된 배경을 짚고, 9월 클래리티법 진전을 분기점으로 본 시나리오별 대응을 제시.",
    report: "reports/US_Treasury_report.pdf?v=2",
    slides: "",
    note: "개인 리서치"
  }
];
