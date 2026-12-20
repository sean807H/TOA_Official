import { Linking, Pressable, Text, View, useWindowDimensions } from 'react-native';
import styles from './styles';

export function ActionButton({ label, onPress, outline = false, light = false, style }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outline && styles.buttonOutline,
        light && styles.buttonLight,
        style,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, outline && styles.buttonOutlineText, light && styles.buttonLightText]}>
        {label}
      </Text>
    </Pressable>
  );
}
export function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <View style={styles.sectionHeading}>
      {eyebrow ? <Text style={[styles.eyebrow, styles.sectionEyebrow]}>{eyebrow}</Text> : null}
      <Text style={[styles.sectionTitle, light && styles.lightText]}>{title}</Text>
      {description ? <Text style={[styles.sectionDescription, light && styles.lightMuted]}>{description}</Text> : null}
    </View>
  );
}

export function ContactSection({ onContact, onNavigate, onLayout }) {
  const { width } = useWindowDimensions();
  const compact = width < 680;

  return (
    <>
      <View nativeID="contact" onLayout={onLayout} style={styles.cta}>
        <View style={[styles.ctaInner, compact && styles.ctaInnerCompact]}>
          <View style={styles.ctaCopy}>
            <Text style={styles.eyebrow}>프로젝트 문의</Text>
            <Text style={styles.ctaTitle}>공간정보 프로젝트, 함께 정확하게 완성해요.</Text>
            <Text style={styles.ctaDescription}>
              현장 조건과 필요한 성과품을 알려주시면 맞춤형 측량·조사 방안을 안내해 드립니다.
            </Text>
          </View>
          <View style={styles.ctaAction}>
            <ActionButton label="프로젝트 상담하기" onPress={onContact} />
            <Text style={styles.ctaActionNote}>전화 및 이메일로 편하게 문의하세요.</Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <View style={[styles.footerTop, compact && styles.footerTopCompact]}>
            <View style={styles.footerBrandBlock}>
              <Text style={styles.footerBrand}>(주)토아엔지니어링</Text>
              <Text style={styles.footerText}>측량 및 지형공간정보 전문기관</Text>
              <Text style={styles.footerText}>면허: 공공측량업, 지질조사 및 탐사업</Text>
            </View>
            <View style={styles.footerInfo}>
              <Text style={styles.footerLabel}>주소</Text>
              <Text style={styles.footerText}>
                본사: 경기도 화성시 남양읍 남양로 675, 1동 1715호(센트럴큐브시티)
              </Text>
              <Text style={styles.footerText}>
                지점: 서울시 송파구 정의로8길 13 수성위너스빌딩 4층
              </Text>
            </View>
            <View style={styles.footerInfo}>
              <Text style={styles.footerLabel}>연락처</Text>
              <Pressable onPress={() => Linking.openURL('tel:0221429296')}>
                <Text style={styles.footerLink}>02-2142-9296</Text>
              </Pressable>
              <Pressable onPress={onContact}>
                <Text style={styles.footerLink}>cjskms@naver.com</Text>
              </Pressable>
            </View>
          </View>
          <View style={[styles.footerBottom, compact && styles.footerBottomCompact]}>
            <Text style={styles.copyright}>© 2026 (주)토아엔지니어링. All Rights Reserved.</Text>
            <Pressable onPress={() => onNavigate('home')} style={styles.footerHome}>
              <Text style={styles.footerLink}>맨 위로 ↑</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </>
  );
}
