import Link from 'next/link';
import { notFound } from 'next/navigation';
import { recordTypes } from '@/data/site';
import styles from './records.module.css';

// survey, geo 두 경로만 빌드 시 정적으로 생성합니다.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(recordTypes).map((type) => ({ type }));
}

export async function generateMetadata({ params }) {
  const { type } = await params;
  const config = recordTypes[type];
  return config ? { title: config.title, description: config.description } : {};
}

export default async function RecordsPage({ params }) {
  const { type } = await params;
  const config = recordTypes[type];
  if (!config) notFound();

  const isSurvey = type === 'survey';
  const { records } = config;

  return (
    <>
      <section className={styles.banner}>
        <div className="container">
          <p className={styles.bannerLabel}>주요 용역</p>
          <h1 className={styles.bannerTitle}>{config.title}</h1>
          <p className={styles.bannerDescription}>{config.description}</p>
          <nav className={styles.tabs} aria-label="실적 구분">
            {Object.entries(recordTypes).map(([key, item]) => (
              <Link
                key={key}
                href={`/records/${key}`}
                className={key === type ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                aria-current={key === type ? 'page' : undefined}
              >
                {item.tabLabel}
                <span className={`mono ${styles.tabCount}`}>{item.records.length}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <section className={`container ${styles.recordsSection}`}>
        {!isSurvey ? (
          <div className={styles.noticeBox}>
            <h2 className={styles.noticeTitle}>업종 등록 및 수행 범위</h2>
            <p className={styles.bodyText}>
              지질조사 및 탐사업: 시추조사, 토질시험, 지질조사, 보고서 작성 등을 수행하는
              엔지니어링사업(토질·지질) 등록 업체
            </p>
          </div>
        ) : null}
        <p className={styles.recordCount}>
          {isSurvey
            ? `총 ${records.length}건의 주요 측량 용역 실적`
            : `총 ${records.length}건의 지반조사 용역 실적`}
        </p>
        {records.length > 0 ? (
          <div className={styles.recordList}>
            <div className={styles.recordListHeader} aria-hidden="true">
              <span className={styles.periodColumn}>{isSurvey ? '용역 기간' : '계약일'}</span>
              <span className={styles.projectColumn}>용역명</span>
              {isSurvey ? <span className={styles.clientColumn}>발주처</span> : null}
            </div>
            <ul>
              {records.map(([period, project, client], index) => (
                <li key={`${period}-${index}`} className={styles.recordRow}>
                  <span className={`mono ${styles.recordPeriod} ${styles.periodColumn}`}>{period}</span>
                  <span className={`${styles.recordProject} ${styles.projectColumn}`}>{project}</span>
                  {client ? (
                    <span className={`${styles.recordClient} ${styles.clientColumn}`}>{client}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>등록된 수행실적이 없습니다</p>
            <p className={styles.bodyText}>
              수행실적 자료를 전달해 주시면 목록에 추가할 수 있습니다.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
