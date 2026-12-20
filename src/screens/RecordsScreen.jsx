import { Text, View, useWindowDimensions } from 'react-native';
import { geoRecords, surveyRecords } from '../data';
import { ActionButton, ContactSection } from '../components';
import styles from '../styles';

export function RecordsScreen({ type, onNavigate, onContact }) {
  const isSurvey = type === 'survey';
  const records = isSurvey ? surveyRecords : geoRecords;
  const { width } = useWindowDimensions();
  const compact = width < 640;

  return (
    <>
      <View style={styles.banner}>
        <View style={styles.bannerInner}>
          <Text style={styles.bannerEyebrow}>주요 용역</Text>
          <Text style={styles.bannerTitle}>
            {isSurvey ? '측량 수행실적' : '지반조사 수행실적'}
          </Text>
          <Text style={styles.bannerDescription}>
            {isSurvey
              ? '(주)토아엔지니어링 공공측량·드론측량·설계측량 주요 용역 수행 실적'
              : '지질조사 및 탐사업 (엔지니어링사업 토질·지질) 등록 업체'}
          </Text>
        </View>
      </View>
      <View style={styles.recordsSection}>
        {!isSurvey ? (
          <View style={styles.noticeBox}>
            <Text style={styles.noticeTitle}>업종 등록 및 수행 범위</Text>
            <Text style={styles.bodyText}>
              지질조사 및 탐사업: 시추조사, 토질시험, 지질조사, 보고서 작성 등을 수행하는 엔지니어링사업(토질·지질) 등록 업체
            </Text>
          </View>
        ) : null}
        <View style={styles.recordActions}>
          <Text style={styles.recordCount}>
            {isSurvey
              ? `총 ${records.length}건의 주요 측량 용역 실적`
              : `총 ${records.length}건의 지반조사 용역 실적`}
          </Text>
          <ActionButton
            label={isSurvey ? '지반조사 실적 보기 →' : '← 측량 실적 보기'}
            outline
            onPress={() => onNavigate(isSurvey ? 'geo' : 'survey')}
          />
        </View>
        {records.length > 0 ? (
          <View style={styles.recordList}>
            {!compact ? (
              <View style={styles.recordListHeader}>
                <Text style={[styles.recordHeaderCell, styles.recordPeriodColumn]}>
                  {isSurvey ? '용역 기간' : '계약일'}
                </Text>
                <Text style={[styles.recordHeaderCell, styles.recordProjectColumn]}>용역명</Text>
                {isSurvey ? (
                  <Text style={[styles.recordHeaderCell, styles.recordClientColumn]}>발주처</Text>
                ) : null}
              </View>
            ) : null}
            {records.map(([period, project, client], index) => (
              <View
                key={`${period}-${index}`}
                style={[styles.recordRow, compact && styles.recordRowCompact]}
              >
                <Text
                  style={[
                    styles.recordPeriod,
                    styles.recordPeriodColumn,
                    compact && styles.recordPeriodCompact,
                  ]}
                >
                  {period}
                </Text>
                <Text
                  style={[
                    styles.recordProject,
                    styles.recordProjectColumn,
                    compact && styles.recordProjectCompact,
                  ]}
                >
                  {project}
                </Text>
                {client ? (
                  <Text
                    style={[
                      styles.recordClient,
                      styles.recordClientColumn,
                      compact && styles.recordClientCompact,
                    ]}
                  >
                    {client}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>등록된 수행실적이 없습니다</Text>
            <Text style={styles.bodyText}>
              지반조사 수행실적 자료를 전달해 주시면 목록에 추가할 수 있습니다.
            </Text>
          </View>
        )}
      </View>
      <ContactSection onContact={onContact} onNavigate={onNavigate} />
    </>
  );
}
