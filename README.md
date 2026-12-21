# (주)토아엔지니어링 웹사이트

회사 소개, 사업 분야, 드론 측량 프로세스, 수행 실적과 문의 정보를 담은 Next.js(App Router) 웹사이트입니다.

## 개발 서버

```powershell
npm install
npm run dev
```

`http://localhost:3000`에서 확인합니다. 운영 빌드는 `npm run build`, 빌드 결과 실행은 `npm run start`입니다. Node.js 20.9 이상이 필요합니다. Vercel에서는 프레임워크를 Next.js로 선택하면 별도 설정 없이 배포됩니다.

PowerShell에서 `npm`이 스크립트 실행 정책으로 차단되면 `npm.cmd run dev`를 사용하세요.

## 경로

- `/`: 홈 (핵심역량 `#capabilities`, 사업분야 `#business`, 드론프로세스 `#process`, 문의 `#contact`)
- `/records/survey`: 측량 수행실적
- `/records/geo`: 지반조사 수행실적

## 코드 구성

- `src/app/layout.jsx`, `src/app/globals.css`: 루트 레이아웃, 메타데이터, 색상 변수와 기본 스타일
- `src/app/(site)/`: 공개 사이트. `layout.jsx`가 헤더와 문의/푸터를 감쌉니다.
  - `page.jsx`, `home.module.css`: 홈 화면
  - `records/[type]/`: 실적 화면
- `src/components/`: 헤더(`Header`), 문의/푸터(`ContactSection`), 버튼(`Button`), 홈 링크(`HomeLink`)
- `src/data/site.js`: 사이트 문구, 메뉴, 수행 실적 데이터
- `src/assets/`: 이미지 (`next/image`로 최적화)
- `public/videos/`: 메인 화면 영상과 포스터

스타일은 CSS Modules를 사용합니다. 색상 변수와 공통 클래스(`container`, `mono`)는 `globals.css`에 있고, 글꼴은 Pretendard(본문)와 IBM Plex Mono(번호·날짜·전화번호)입니다. 헤더와 홈 링크만 클라이언트 컴포넌트이고 나머지는 서버 컴포넌트입니다.

관리자 화면과 서버 API는 공개 사이트와 분리해 `src/app/admin/`, `src/app/api/` 아래에 추가합니다.
