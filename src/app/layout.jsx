import { IBM_Plex_Mono } from 'next/font/google';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';

// 번호, 날짜, 전화번호 같은 수치 표기에 쓰는 고정폭 글꼴
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: '토아엔지니어링',
    template: '%s | 토아엔지니어링',
  },
  description:
    '(주)토아엔지니어링 - 공공측량, 드론측량, GIS, 지반조사를 수행하는 측량 및 지형공간정보 전문기관',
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
