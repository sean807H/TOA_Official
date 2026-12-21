import { CONTACT_EMAIL, CONTACT_PHONE } from '@/data/site';
import Button from './Button';
import HomeLink from './HomeLink';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <>
      <section id="contact" className={styles.cta}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaCopy}>
            <p className={styles.eyebrow}>프로젝트 문의</p>
            <h2 className={styles.ctaTitle}>공간정보 프로젝트, 함께 정확하게 완성해요.</h2>
            <p className={styles.ctaDescription}>
              현장 조건과 필요한 성과품을 알려주시면 맞춤형 측량·조사 방안을 안내해 드립니다.
            </p>
          </div>
          <div className={styles.ctaAction}>
            <Button href={`mailto:${CONTACT_EMAIL}`}>프로젝트 상담하기</Button>
            <p className={styles.ctaActionNote}>전화 및 이메일로 편하게 문의하세요.</p>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBlock}>
              <p className={styles.footerBrand}>(주)토아엔지니어링</p>
              <p className={styles.footerText}>측량 및 지형공간정보 전문기관</p>
              <p className={styles.footerText}>면허: 공공측량업, 지질조사 및 탐사업</p>
            </div>
            <div className={styles.footerBlock}>
              <p className={styles.footerLabel}>주소</p>
              <p className={styles.footerText}>
                본사: 경기도 화성시 남양읍 남양로 675, 1동 1715호(센트럴큐브시티)
              </p>
              <p className={styles.footerText}>지점: 서울시 송파구 정의로8길 13 수성위너스빌딩 4층</p>
            </div>
            <div className={styles.footerBlock}>
              <p className={styles.footerLabel}>연락처</p>
              <a className={styles.footerLink} href={`tel:${CONTACT_PHONE.replaceAll('-', '')}`}>
                {CONTACT_PHONE}
              </a>
              <a className={styles.footerLink} href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p className={styles.copyright}>© 2026 (주)토아엔지니어링. All Rights Reserved.</p>
            <HomeLink className={styles.footerLink}>맨 위로 ↑</HomeLink>
          </div>
        </div>
      </footer>
    </>
  );
}
