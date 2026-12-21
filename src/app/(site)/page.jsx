import Image from 'next/image';
import Button from '@/components/Button';
import { CONTACT_EMAIL, businessAreas, capabilities, deliverables, workflow } from '@/data/site';
import styles from './home.module.css';

const twoDigits = (index) => String(index + 1).padStart(2, '0');

function SectionHeading({ title, description }) {
  return (
    <div className={styles.sectionHeading}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionDescription}>{description}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>측량 및 지형공간정보 전문기관</p>
            <h1 className={styles.heroTitle}>
              정확한 측량과
              <br />
              <span className={styles.heroTitleAccent}>믿을 수 있는 성과</span>
            </h1>
            <p className={styles.heroDescription}>
              공공측량, 드론측량, GIS, 지반조사를 수행하고 기술사 검토를 거친 성과품을 제공합니다.
            </p>
            <div className={styles.buttonRow}>
              <Button href={`mailto:${CONTACT_EMAIL}`}>프로젝트 상담하기</Button>
              <Button href="/records/survey" outline>
                수행실적 보기
              </Button>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroVideoFrame}>
              <video
                className={styles.heroVideo}
                poster="/videos/homepage-video-poster.jpg"
                controls
                autoPlay
                muted
                loop
                playsInline
                aria-label="토아엔지니어링 홈페이지 소개 영상"
              >
                <source src="/videos/homepage-video.webm" type="video/webm" />
                <source src="/videos/homepage-video.mp4" type="video/mp4" />
              </video>
            </div>
            <p className={styles.heroVideoCaption}>토아엔지니어링 소개 영상</p>
          </div>
        </div>
      </section>

      <section id="capabilities" className={styles.section}>
        <div className={styles.sectionInner}>
          <SectionHeading
            title="토아엔지니어링의 핵심역량"
            description="기술사 검토, 관련 면허, 현장 장비를 바탕으로 프로젝트를 수행합니다."
          />
          <ul className={styles.cardGrid}>
            {capabilities.map((item) => (
              <li key={item.number} className={styles.capabilityCard}>
                <p className={styles.cardNumber}>{item.number}</p>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.bodyText}>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="business" className={`${styles.section} ${styles.altSection}`}>
        <div className={styles.sectionInner}>
          <SectionHeading
            title="사업 분야"
            description="공공측량부터 드론측량, GIS, 지반조사까지 수행합니다."
          />
          <div className={styles.businessGrid}>
            {businessAreas.map((area, index) => (
              <article key={area.title} className={styles.businessCard}>
                <div className={styles.businessCardHeading}>
                  <span className={styles.businessNumber}>{twoDigits(index)}</span>
                  <h3 className={`${styles.cardTitle} ${styles.businessTitle}`}>{area.title}</h3>
                </div>
                <p className={styles.listLabel}>주요 과업 및 데이터</p>
                <ul>
                  {area.tasks.map((task) => (
                    <li key={task} className={styles.bulletText}>
                      <span aria-hidden="true">•</span>
                      {task}
                    </li>
                  ))}
                </ul>
                <p className={styles.listLabel}>토아엔지니어링의 강점</p>
                <ul>
                  {area.strengths.map((strength) => (
                    <li key={strength} className={styles.bulletText}>
                      <span aria-hidden="true">✓</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className={`${styles.section} ${styles.altSection}`}>
        <div className={styles.sectionInner}>
          <SectionHeading title="드론 측량 프로세스" description="계획 수립부터 성과품 검수까지" />
          <ol className={styles.stepGrid}>
            {workflow.map((step, index) => (
              <li key={step.title} className={styles.stepCard}>
                <div className={styles.stepImageFrame}>
                  <Image
                    src={step.image}
                    alt={`${step.title} 과정 이미지`}
                    fill
                    sizes="(min-width: 760px) 88px, 50vw"
                    className={styles.stepImage}
                  />
                </div>
                <div className={styles.stepCardContent}>
                  <span className={styles.stepBadge}>{twoDigits(index)}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.deliverablesPanel}>
            <div className={styles.deliverablesHeading}>
              <h3 className={styles.subheading}>주요 결과물</h3>
              <p className={styles.deliverablesHint}>드론 측량 결과로 제작하는 성과품</p>
            </div>
            <ul className={styles.deliverableGrid}>
              {deliverables.map((item) => (
                <li key={item.title} className={styles.deliverableCard}>
                  <div className={styles.deliverableImageFrame}>
                    <Image
                      src={item.image}
                      alt={`${item.title} 결과물 이미지`}
                      fill
                      sizes="(min-width: 980px) 250px, (min-width: 560px) 50vw, 100vw"
                      className={styles.deliverableImage}
                    />
                  </div>
                  <h4 className={styles.cardTitle}>{item.title}</h4>
                  <p className={styles.bodyText}>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
