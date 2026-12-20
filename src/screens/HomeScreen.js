import { Image, Text, View, useWindowDimensions } from 'react-native';
import { businessAreas, capabilities, deliverables, workflow } from '../data';
import { ActionButton, ContactSection, SectionHeading } from '../components';
import HomeVideo from '../components/HomeVideo';
import styles from '../styles';

export function HomeScreen({ onNavigate, onContact, onSectionLayout }) {
  const { width } = useWindowDimensions();
  const compact = width < 560;
  const desktop = width >= 980;
  const processDense = width >= 760;

  return (
    <>
      <View style={[styles.hero, compact && styles.heroCompact]}>
        <View
          style={[
            styles.heroInner,
            desktop && styles.heroInnerDesktop,
            !desktop && styles.heroInnerStacked,
          ]}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroEyebrow}>측량 및 지형공간정보 전문기관</Text>
            <Text style={[styles.heroTitle, !desktop && styles.heroTitleCompact]}>
              정확한 측량과{'\n'}
              <Text style={styles.heroTitleAccent}>믿을 수 있는 성과</Text>
            </Text>
            <Text style={styles.heroDescription}>
              공공측량, 드론측량, GIS, 지반조사를 수행하고 기술사 검토를 거친 성과품을 제공합니다.
            </Text>
            <View style={[styles.buttonRow, compact && styles.buttonRowCompact]}>
              <ActionButton
                label="프로젝트 상담하기"
                onPress={onContact}
                style={compact && styles.buttonFullWidth}
              />
              <ActionButton
                label="수행실적 보기"
                outline
                onPress={() => onNavigate('survey')}
                style={compact && styles.buttonFullWidth}
              />
            </View>
          </View>
          <View style={[styles.heroVisual, !desktop && styles.heroVisualCompact]}>
            <View style={styles.heroVideoFrame}>
              <HomeVideo />
            </View>
            <Text style={styles.heroVideoCaption}>토아엔지니어링 소개 영상</Text>
          </View>
        </View>
      </View>

      <View
        nativeID="capabilities"
        onLayout={(event) => onSectionLayout('capabilities', event.nativeEvent.layout.y)}
        style={[styles.section, compact && styles.sectionCompact]}
      >
        <View style={styles.sectionInner}>
          <SectionHeading
            title="토아엔지니어링의 핵심역량"
            description="기술사 검토, 관련 면허, 현장 장비를 바탕으로 프로젝트를 수행합니다."
          />
          <View
            style={[
              styles.cardGrid,
              compact && styles.cardGridCompact,
              desktop && styles.cardGridDesktop,
            ]}
          >
            {capabilities.map((item) => (
              <View
                key={item.number}
                style={[
                  styles.capabilityCard,
                  desktop && styles.quarterCard,
                ]}
              >
                <Text style={styles.cardNumber}>{item.number}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.bodyText}>{item.description}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View
        nativeID="business"
        onLayout={(event) => onSectionLayout('business', event.nativeEvent.layout.y)}
        style={[styles.section, styles.altSection, compact && styles.sectionCompact]}
      >
        <View style={styles.sectionInner}>
          <SectionHeading
            title="사업 분야"
            description="공공측량부터 드론측량, GIS, 지반조사까지 수행합니다."
          />
          <View style={[styles.businessGrid, desktop && styles.businessGridDesktop]}>
            {businessAreas.map((area, index) => (
              <View
                key={area.title}
                style={[styles.businessCard, desktop && styles.businessCardDesktop]}
              >
                <View style={styles.businessCardHeading}>
                  <Text style={styles.businessNumber}>
                    {String(index + 1).padStart(2, '0')}
                  </Text>
                  <Text style={[styles.cardTitle, styles.businessTitle]}>{area.title}</Text>
                </View>
                <Text style={styles.listLabel}>주요 과업 및 데이터</Text>
                {area.tasks.map((task) => (
                  <Text key={task} style={styles.bulletText}>•  {task}</Text>
                ))}
                <Text style={styles.listLabel}>토아엔지니어링의 강점</Text>
                {area.strengths.map((strength) => (
                  <Text key={strength} style={styles.bulletText}>✓  {strength}</Text>
                ))}
              </View>
            ))}
          </View>
        </View>
      </View>

      <View
        nativeID="process"
        onLayout={(event) => onSectionLayout('process', event.nativeEvent.layout.y)}
        style={[styles.section, styles.processSection, compact && styles.sectionCompact]}
      >
        <View style={styles.sectionInner}>
          <SectionHeading
            title="드론 측량 프로세스"
            description="계획 수립부터 성과품 검수까지"
          />
          <View
            style={[
              styles.stepGrid,
              compact && styles.stepGridCompact,
              processDense && styles.stepGridDesktop,
            ]}
          >
            {workflow.map((step, index) => (
              <View
                key={step.title}
                style={[
                  styles.stepCard,
                  compact && styles.stepCardCompact,
                  processDense && styles.thirdWidthCard,
                ]}
              >
                <View
                  style={[
                    styles.stepImageFrame,
                    processDense && styles.stepImageFrameDesktop,
                  ]}
                >
                  <Image
                    source={step.image}
                    style={styles.stepImage}
                    resizeMode="cover"
                    accessibilityLabel={`${step.title} 과정 이미지`}
                  />
                </View>
                <View
                  style={[
                    styles.stepCardContent,
                    processDense && styles.stepCardContentDesktop,
                  ]}
                >
                  <Text style={styles.stepBadge}>{String(index + 1).padStart(2, '0')}</Text>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={styles.deliverablesPanel}>
            <View
              style={[
                styles.deliverablesHeading,
                compact && styles.deliverablesHeadingCompact,
              ]}
            >
              <View>
                <Text style={styles.subheading}>주요 결과물</Text>
              </View>
              <Text style={styles.deliverablesHint}>드론 측량 결과로 제작하는 성과품</Text>
            </View>
            <View
              style={[
                styles.cardGrid,
                compact && styles.cardGridCompact,
                desktop && styles.cardGridDesktop,
              ]}
            >
              {deliverables.map((item) => (
                <View
                  key={item.title}
                  style={[
                    styles.deliverableCard,
                    compact && styles.fullWidthCard,
                    desktop && styles.quarterCard,
                  ]}
                >
                  <View style={styles.deliverableImageFrame}>
                    <Image
                      source={item.image}
                      style={styles.deliverableImage}
                      resizeMode="contain"
                      accessibilityLabel={`${item.title} 결과물 이미지`}
                    />
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.bodyText}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
      <ContactSection
        onContact={onContact}
        onNavigate={onNavigate}
        onLayout={(event) => onSectionLayout('contact', event.nativeEvent.layout.y)}
      />
    </>
  );
}
