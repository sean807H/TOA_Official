import { IBM_Plex_Mono } from 'next/font/google';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { SITE_URL, SITE_VERIFICATION } from '@/data/site';
import './globals.css';

// 번호, 날짜, 전화번호 같은 수치 표기에 쓰는 고정폭 글꼴
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const description =
  '(주)토아엔지니어링 - 공공측량, 드론측량, GIS, 지반조사를 수행하는 측량 및 지형공간정보 전문기관';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '토아엔지니어링',
    template: '%s | 토아엔지니어링',
  },
  description,
  // 각 페이지가 자기 주소를 대표 주소로 알리도록 합니다.
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '토아엔지니어링',
    title: '토아엔지니어링',
    description,
    images: ['/videos/homepage-video-poster.jpg'],
  },
  verification: {
    google: SITE_VERIFICATION.google || undefined,
    other: SITE_VERIFICATION.naver
      ? { 'naver-site-verification': SITE_VERIFICATION.naver }
      : undefined,
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}
