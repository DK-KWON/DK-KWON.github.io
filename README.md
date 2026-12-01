# 권동규 | Equity Research

GitHub Pages로 올리는 리서치 리포트 공유 사이트.

## 폴더 구조

```
index.html          메인 페이지 (이름, 소개, 연락처 수정은 여기서)
data/reports.js     리포트 목록 ← 리포트 추가/수정은 이 파일만 고치면 됨
reports/            리포트 PDF를 넣는 폴더
assets/style.css    디자인
assets/app.js       필터·검색 동작
.nojekyll           GitHub Pages가 파일을 그대로 쓰게 하는 빈 파일 (지우지 말 것)
```

## 처음 올리기 (웹 브라우저만으로)

1. GitHub에 로그인하고 오른쪽 위 **+ → New repository**를 누른다.
2. Repository name에 **`아이디.github.io`**를 그대로 입력한다. (예: 아이디가 `dgkwon`이면 `dgkwon.github.io`)
   공개 범위는 **Public**으로 둔다. 무료 계정에서 Pages는 공개 저장소에서만 된다.
3. 만든 저장소에서 **Add file → Upload files**를 누르고, 압축을 푼 폴더 안의 파일과 폴더를 전부 끌어다 놓은 뒤 **Commit changes**.
   `.nojekyll`처럼 점으로 시작하는 파일은 숨김 파일이라 안 보일 수 있다. 빠져도 사이트는 동작한다.
4. 저장소의 **Settings → Pages**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)**로 두고 Save.
5. 1~2분 뒤 `https://아이디.github.io`에 사이트가 뜬다.

## 리포트 추가하기

1. PDF 파일 이름을 영어·숫자·하이픈으로 바꾼다. (예: `hd-electric-2026-10.pdf`) 한글이나 공백이 있으면 링크가 깨질 수 있다.
2. 저장소의 `reports` 폴더에 들어가 **Add file → Upload files**로 PDF를 올린다.
3. `data/reports.js`를 열고 연필 아이콘(Edit)을 눌러 해당 항목의 `report`(리포트)와 `slides`(PPT)에 `"reports/hd-electric-report.pdf"`처럼 경로를 넣는다. 하나만 있으면 하나만 채워도 된다.
4. **Commit changes**. 1분 정도 뒤에 사이트에 반영된다.

PPT는 **PDF로 저장해서** 올리면 브라우저에서 바로 열린다. `.pptx`를 그대로 올리면 클릭 시 다운로드된다. 웹 업로드는 파일당 25MB까지라 큰 PPT는 PDF로 줄여서 올리는 게 좋다.

`opinion`에 `"Buy"`, `"Neutral"`, `"Sell"` 중 하나를 넣으면 색깔로 표시되고, `target`(예: `"841,200원"`, `"$237.14"`)과 `targetYear`(예: `"2028E"`)를 넣으면 의견 옆에 `TP 841,200원 · 2028E`로 나온다. `date`에 `"2026-11"`처럼 넣으면 최신순으로 정렬되고, 맨 위 리포트에 NEW 표시가 붙는다.

리포트는 한 페이지에 10편씩 보이고, 넘으면 아래에 페이지 버튼이 생긴다.

## 마켓 모니터 연동

상단 지수 띠와 오른쪽 마켓 모니터 카드는 같은 도메인의 마켓 모니터(`/market-monitor/`, 저장소 `dk-kwon/market-monitor`)가 만든 데이터를 읽는다. 마켓 모니터가 아직 없거나 데이터가 없으면 띠는 숨겨지고 카드는 기본 문구를 보여준다. 마켓 모니터에서 Claude 브리핑을 켜면 카드에 최신 브리핑 헤드라인이 나온다. 라이트/다크 테마는 두 사이트가 같은 설정을 공유한다.

## 꼭 고칠 것

- `index.html`의 이메일(`your-email@example.com`)과 LinkedIn 주소
- `data/reports.js`의 투자의견, 날짜, 요약은 실제 리포트 내용으로 교체
- 팀 리포트를 공개할 때는 팀원 동의를 받고, 공동 작성자를 `note`에 적어두기

## 파일을 같은 이름으로 바꿔 올렸는데 예전 파일이 열릴 때

브라우저 캐시 때문이다. `data/reports.js`에서 경로 끝에 `?v=2`, `?v=3`처럼 숫자를 붙이거나 올리면 새 파일을 받아 온다. 예: `"reports/AI_Industry_report.pdf?v=2"`
