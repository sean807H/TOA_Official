'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// 홈으로 이동하는 링크. 이미 홈에 있으면 페이지 맨 위로 스크롤합니다.
export default function HomeLink({ children, ...props }) {
  const pathname = usePathname();

  const handleClick = (event) => {
    if (pathname !== '/') return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <Link href="/" onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
