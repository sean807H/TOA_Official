# (주)토아엔지니어링 앱

기존 홈페이지의 회사 소개, 사업 분야, 드론 측량 프로세스, 측량 수행 실적과 문의 정보를 Expo/React Native 앱으로 옮긴 프로젝트입니다. 웹에서는 React Native Web을 Vite로 빌드합니다.

## 웹 개발 서버

```powershell
npm install
npm run dev
```

`http://localhost:3000`에서 확인합니다. 운영 빌드는 `npm run build`로 생성하며, 로컬에서 결과를 확인하려면 `npm run preview`를 실행합니다. Vercel에서는 프레임워크를 Vite, 빌드 명령을 `npm run build`, 출력 디렉터리를 `dist`로 설정합니다.

PowerShell에서 `npm`이 스크립트 실행 정책으로 차단되면 `npm.cmd run dev`를 사용하세요. VS Code에서는 새 터미널을 열면 Node.js 경로가 적용됩니다.

## 코드 구성

- `App.jsx`: 앱 화면과 메뉴 이동
- `App.js`: Expo 진입점 호환 래퍼
- `index.html`, `src/main.jsx`, `vite.config.mjs`: Vite 웹 진입점과 설정
- `src/screens/`: 홈 화면과 실적 화면
- `src/components.jsx`: 공통 버튼, 섹션 제목, 문의/푸터
- `src/components/HomeVideo.*`: Expo 및 Vite용 동영상 플레이어
- `src/data.js`: 홈페이지 문구와 측량 실적
- `src/styles.js`: 공통 색상 및 화면 스타일
- `assets/`: 앱 및 웹 미리보기용 미디어

## 네이티브 앱 실행

Expo Go 또는 Android/iOS 시뮬레이터에서 실행할 수 있습니다. Android 에뮬레이터는 `npm run android`, macOS의 iOS 시뮬레이터는 `npm run ios`를 사용합니다.

메인 화면 영상은 모바일용 `assets/homepage-video.mp4`와 웹용 `assets/homepage-video.webm`으로 제공됩니다.
