import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import AppStatusBar from './src/components/StatusBar';
import { menuItems } from './src/data';
import { HomeScreen } from './src/screens/HomeScreen';
import { RecordsScreen } from './src/screens/RecordsScreen';
import styles from './src/styles';

export default function App() {
  const [page, setPage] = useState('home');
  const [activeSection, setActiveSection] = useState(null);
  const { width } = useWindowDimensions();
  const compact = width < 680;
  const scrollRef = useRef(null);
  const sectionOffsets = useRef({});
  const pendingSection = useRef(null);
  const recordSectionLayout = (section, y) => {
    sectionOffsets.current[section] = y;
    if (pendingSection.current === section) {
      scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true });
      pendingSection.current = null;
    }
  };

  useEffect(() => {
    if (page !== 'home' || !pendingSection.current) return undefined;
    const timer = setTimeout(() => {
      const offset = sectionOffsets.current[pendingSection.current];
      if (typeof offset === 'number') {
        scrollRef.current?.scrollTo({ y: Math.max(0, offset - 12), animated: true });
        pendingSection.current = null;
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [page]);

  const navigate = (nextPage) => {
    pendingSection.current = null;
    setActiveSection(null);
    setPage(nextPage);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const navigateToSection = (section) => {
    setActiveSection(section);
    pendingSection.current = section;
    if (page === 'home') {
      const offset = sectionOffsets.current[section];
      if (typeof offset === 'number') {
        scrollRef.current?.scrollTo({ y: Math.max(0, offset - 12), animated: true });
        pendingSection.current = null;
      }
    } else {
      setPage('home');
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }
  };

  const handleContact = async () => {
    try {
      await Linking.openURL('mailto:cjskms@naver.com');
    } catch {
      Alert.alert('이메일 앱을 열 수 없습니다', '문의 이메일: cjskms@naver.com');
    }
  };

  return (
    <View style={styles.app}>
      <AppStatusBar />
      <View style={styles.header}>
        <View style={[styles.headerInner, compact && styles.headerInnerCompact]}>
          <Pressable
            style={[styles.brandBlock, compact && styles.brandBlockCompact]}
            onPress={() => navigate('home')}
            accessibilityRole="button"
          >
            <Text style={styles.brand}>(주)토아엔지니어링</Text>
            <Text style={styles.brandCaption}>측량 및 지형공간정보 전문기관</Text>
          </Pressable>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.menu, compact && styles.menuCompact]}
            style={[styles.menuScroll, compact && styles.menuScrollCompact]}
          >
            {menuItems.map((item) => {
              const active = item.section
                ? page === 'home' && activeSection === item.section
                : item.page === 'home'
                  ? page === 'home' && !activeSection
                  : page === item.page;
              return (
                <Pressable
                  key={item.label}
                  onPress={() => (item.section ? navigateToSection(item.section) : navigate(item.page))}
                  style={[styles.menuItem, active && styles.menuItemActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={[styles.menuText, active && styles.menuTextActive]}>{item.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
      <ScrollView
        ref={scrollRef}
        key={page}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {page === 'home' ? (
          <HomeScreen
            onNavigate={navigate}
            onContact={handleContact}
            onSectionLayout={recordSectionLayout}
          />
        ) : (
          <RecordsScreen
            type={page}
            onNavigate={navigate}
            onContact={handleContact}
          />
        )}
      </ScrollView>
    </View>
  );
}
