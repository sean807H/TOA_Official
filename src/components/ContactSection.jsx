import { CONTACT_EMAIL, CONTACT_PHONE } from '@/data/site';
import HomeLink from './HomeLink';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <div className={styles.wrap}>
      <section id="contact" className={styles.contact}>
        <div className={`container ${styles.contactGrid}`}>
          <div>
            <p className={styles.label}>프로젝트 문의</p>
            <h2 className={styles.title}>
              공간정보 프로젝트,
              <br />
              함께 정확하게 완성해요.
            </h2>
            <p className={styles.description}>
              현장 조건과 필요한 성과품을 알려주시면 맞춤형 측량·조사 방안을 안내해 드립니다.
            </p>
          </div>
          <div className={styles.channels}>
            <a className={styles.channel} href={`tel:${CONTACT_PHONE.replaceAll('-', '')}`}>
              <span className={styles.channelLabel}>전화</span>
              <span className={`mono ${styles.channelValue}`}>{CONTACT_PHONE}</span>
            </a>
            <a className={styles.channel} href={`mailto:${CONTACT_EMAIL}`}>
              <span className={styles.channelLabel}>이메일</span>
              <span className={`mono ${styles.channelValue}`}>{CONTACT_EMAIL}</span>
            </a>
            <p className={styles.note}>전화 및 이메일로 편하게 문의하세요.</p>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <div>
            <p className={styles.footerBrand}>(주)토아엔지니어링</p>
            <p className={styles.footerText}>측량 및 지형공간정보 전문기관</p>
            <p className={styles.footerText}>면허: 공공측량업, 지질조사 및 탐사업</p>
          </div>
          <dl className={styles.addresses}>
            <div>
              <dt>본사</dt>
              <dd>경기도 화성시 남양읍 남양로 675, 1동 1715호(센트럴큐브시티)</dd>
            </div>
            <div>
              <dt>지점</dt>
              <dd>서울시 송파구 정의로8길 13 수성위너스빌딩 4층</dd>
            </div>
          </dl>
        </div>
        <div className={`container ${styles.footerBottom}`}>
          <p>© 2026 (주)토아엔지니어링. All Rights Reserved.</p>
          <HomeLink className={styles.topLink}>맨 위로 ↑</HomeLink>
        </div>
      </footer>
    </div>
  );
}
