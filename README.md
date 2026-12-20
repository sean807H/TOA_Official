# (주)토아엔지니어링 앱

기존 홈페이지의 회사 소개, 사업 분야, 드론 측량 프로세스, 측량 수행 실적과 문의 정보를 Expo/React Native 앱으로 옮긴 프로젝트입니다. 웹 브라우저에서도 React Native Web으로 미리 볼 수 있습니다.

## 웹 개발 서버

```powershell
npm install
npm run dev
```

`http://localhost:3000`에서 확인합니다.

PowerShell에서 `npm`이 스크립트 실행 정책으로 차단되면 `npm.cmd run dev`를 사용하세요. VS Code에서는 새 터미널을 열면 Node.js 경로가 적용됩니다.

## 코드 구성

- `App.js`: 앱 시작 화면, 메뉴 이동
- `src/screens/`: 홈 화면과 실적 화면
- `src/components.js`: 공통 버튼, 섹션 제목, 문의/푸터
- `src/components/HomeVideo.*.js`: 웹/모바일 동영상 플레이어
- `src/data.js`: 홈페이지 문구와 측량 실적
- `src/styles.js`: 공통 색상 및 화면 스타일
- `assets/`: 앱 및 웹 미리보기용 미디어

## 네이티브 앱 실행

Expo Go 또는 Android/iOS 시뮬레이터에서 실행할 수 있습니다. Android 에뮬레이터는 `npm run android`, macOS의 iOS 시뮬레이터는 `npm run ios`를 사용합니다.

메인 화면 영상은 모바일용 `assets/homepage-video.mp4`와 웹용 `assets/homepage-video.webm`으로 제공됩니다.
