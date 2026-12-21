import Link from 'next/link';
import styles from './Button.module.css';

// 링크 형태의 버튼. 내부 경로는 next/link, mailto·tel 등은 일반 <a> 로 렌더링합니다.
export default function Button({ href, outline = false, className, children }) {
  const classes = [styles.button, outline && styles.outline, className].filter(Boolean).join(' ');
  const Component = href.startsWith('/') ? Link : 'a';

  return (
    <Component href={href} className={classes}>
      {children}
    </Component>
  );
}
