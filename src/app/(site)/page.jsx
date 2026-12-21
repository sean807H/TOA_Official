import Image from 'next/image';
import Button from '@/components/Button';
import {
  CONTACT_EMAIL,
  businessAreas,
  capabilities,
  clients,
  deliverables,
  facts,
  workflow,
} from '@/data/site';
import styles from './home.module.css';

const twoDigits = (index) => String(index + 1).padStart(2, '0');

function SectionHeader({ index, title, description }) {
  return (
    <header className={styles.sectionHeader}>
      <span className={`mono ${styles.sectionIndex}`}>{index}</span>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionDescription}>{description}</p>
    </header>
  );
}

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.heroLabel}>측량 및 지형공간정보 전문기관</p>
            <h1 className={styles.heroTitle}>
              정확한 측량과
              <br />
              믿을 수 있는 성과
            </h1>
            <p className={styles.heroDescription}>
              공공측량, 드론측량, GIS, 지반조사를 수행하고 기술사 검토를 거친 성과품을 제공합니다.
            </p>
            <div className={styles.buttonRow}>
              <Button href={`mailto:${CONTACT_EMAIL}`}>프로젝트 상담하기</Button>
              <Button href="/records/survey" outline>
                수행실적 보기 <span aria-hidden="true">→</span>
              </Button>
            </div>
          </div>
          <figure className={styles.heroFigure}>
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
            <figcaption className={styles.heroCaption}>토아엔지니어링 소개 영상</figcaption>
          </figure>
        </div>

        <div className="container">
          <ul className={styles.facts}>
            {facts.map((fact) => (
              <li key={fact.label} className={styles.fact}>
                <strong className={styles.factValue}>{fact.value}</strong>
                <span className={styles.factLabel}>{fact.label}</span>
              </li>
            ))}
          </ul>
          <div className={styles.clients}>
            <h2 className={styles.clientsLabel}>주요 발주처</h2>
            <ul className={styles.clientList}>
              {clients.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="capabilities" className={styles.section}>
        <div className="container">
          <SectionHeader
            index="01"
            title="토아엔지니어링의 핵심역량"
            description="기술사 검토, 관련 면허, 현장 장비를 바탕으로 프로젝트를 수행합니다."
          />
          <ul className={styles.capabilityGrid}>
            {capabilities.map((item) => (
              <li key={item.number} className={styles.capability}>
                <span className={`mono ${styles.itemIndex}`}>{item.number}</span>
                <h3 className={styles.capabilityTitle}>{item.title}</h3>
                <p className={styles.bodyText}>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="business" className={`${styles.section} ${styles.softSection}`}>
        <div className="container">
          <SectionHeader
            index="02"
            title="사업 분야"
            description="공공측량부터 드론측량, GIS, 지반조사까지 수행합니다."
          />
          <div className={styles.areaTable}>
            <div className={styles.areaHead} aria-hidden="true">
              <span>분야</span>
              <span>주요 과업 및 데이터</span>
              <span>토아엔지니어링의 강점</span>
            </div>
            {businessAreas.map((area, index) => (
              <article key={area.title} className={styles.areaRow}>
                <h3 className={styles.areaTitle}>
                  <span className={`mono ${styles.itemIndex}`}>{twoDigits(index)}</span>
                  {area.title}
                </h3>
                <div>
                  <p className={styles.areaLabel}>주요 과업 및 데이터</p>
                  <ul className={styles.areaList}>
                    {area.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={styles.areaLabel}>토아엔지니어링의 강점</p>
                  <ul className={`${styles.areaList} ${styles.strengthList}`}>
                    {area.strengths.map((strength) => (
                      <li key={strength}>{strength}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className={`${styles.section} ${styles.darkSection}`}>
        <div className="container">
          <SectionHeader
            index="03"
            title="드론 측량 프로세스"
            description="계획 수립부터 성과품 검수까지"
          />
          <ol className={styles.stepGrid}>
            {workflow.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <div className={styles.stepImageFrame}>
                  <Image
                    src={step.image}
                    alt={`${step.title} 과정 이미지`}
                    fill
                    sizes="120px"
                    className={styles.stepImage}
                  />
                </div>
                <div>
                  <span className={`mono ${styles.stepIndex}`}>{twoDigits(index)}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <SectionHeader
            index="04"
            title="주요 결과물"
            description="드론 측량 결과로 제작하는 성과품"
          />
          <ul className={styles.deliverableGrid}>
            {deliverables.map((item) => (
              <li key={item.title}>
                <figure>
                  <div className={styles.deliverableImageFrame}>
                    <Image
                      src={item.image}
                      alt={`${item.title} 결과물 이미지`}
                      fill
                      sizes="(min-width: 760px) 50vw, 100vw"
                      className={styles.deliverableImage}
                    />
                  </div>
                  <figcaption className={styles.deliverableCaption}>
                    <h3 className={styles.deliverableTitle}>{item.title}</h3>
                    <p className={styles.bodyText}>{item.description}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
