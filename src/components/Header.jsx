'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CONTACT_PHONE, menuItems } from '@/data/site';
import HomeLink from './HomeLink';
import styles from './Header.module.css';

const SECTION_IDS = menuItems.filter((item) => item.section).map((item) => item.section);

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const [scrolledSection, setScrolledSection] = useState(null);
  const onHome = pathname === '/';
  const activeSection = onHome ? scrolledSection : null;

  // 섹션 앵커가 고정 헤더에 가려지지 않도록 헤더 높이를 CSS 변수로 공유합니다.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    const sync = () => {
      document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // 홈에서는 현재 보고 있는 섹션의 메뉴를 강조합니다.
  useEffect(() => {
    if (!onHome) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = (headerRef.current?.offsetHeight ?? 0) + 24;
      let current = null;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = SECTION_IDS[SECTION_IDS.length - 1];
      setScrolledSection(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onHome]);

  const handleSectionClick = (event, item) => {
    if (!onHome) return;
    const element = document.getElementById(item.section);
    if (!element) return;
    event.preventDefault();
    element.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState(null, '', item.href);
  };

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <HomeLink className={styles.brand}>
          <span className={styles.brandName}>(주)토아엔지니어링</span>
          <span className={styles.brandCaption}>측량 및 지형공간정보 전문기관</span>
        </HomeLink>
        <nav className={styles.nav} aria-label="주 메뉴">
          {menuItems.map((item) => {
            const active = item.section
              ? activeSection === item.section
              : item.href === '/'
                ? onHome && !activeSection
                : pathname === item.href;
            const className = active ? `${styles.item} ${styles.itemActive}` : styles.item;
            const current = active ? (item.section ? 'location' : 'page') : undefined;

            if (item.href === '/') {
              return (
                <HomeLink key={item.label} className={className} aria-current={current}>
                  {item.label}
                </HomeLink>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={className}
                aria-current={current}
                onClick={item.section ? (event) => handleSectionClick(event, item) : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <a className={`mono ${styles.phone}`} href={`tel:${CONTACT_PHONE.replaceAll('-', '')}`}>
          {CONTACT_PHONE}
        </a>
      </div>
    </header>
  );
}
