import './globals.css';

export const metadata = {
  title: {
    default: '토아엔지니어링',
    template: '%s | 토아엔지니어링',
  },
  description:
    '(주)토아엔지니어링 - 공공측량, 드론측량, GIS, 지반조사를 수행하는 측량 및 지형공간정보 전문기관',
};

export const viewport = {
  themeColor: '#f4f7fb',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
