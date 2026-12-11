import { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { languageToCode } from '../../i18n';
import { useAppSelector } from '../../store';
import { fallbackSlides, HomeSlide } from '../../data/homeContent';

const destinations = {
  marrakech: {
    image: require('../../../assets/images/marrakech.png'),
    en: ['Marrakech · Jemaa el-Fnaa', 'Meet me in the square at dusk', 'Find a Marrakech guide', 'Marrakech'],
    fr: ['Marrakech · Jemaa el-Fna', 'Rendez-vous sur la place au crépuscule', 'Trouver un guide à Marrakech', 'Marrakech'],
    es: ['Marrakech · Jemaa el-Fna', 'Nos vemos en la plaza al anochecer', 'Buscar guía en Marrakech', 'Marrakech'],
    ar: ['مراكش · جامع الفنا', 'موعدنا في الساحة عند الغروب', 'ابحث عن مرشد في مراكش', 'Marrakech'],
  },
  chefchaouen: {
    image: require('../../../assets/images/chefchaoun.png'),
    en: ['Chefchaouen · The Rif', 'A morning in the blue medina', 'Explore Chefchaouen', 'Chefchaouen'],
    fr: ['Chefchaouen · Le Rif', 'Un matin dans la médina bleue', 'Explorer Chefchaouen', 'Chefchaouen'],
    es: ['Chefchaouen · El Rif', 'Una mañana en la medina azul', 'Explorar Chefchaouen', 'Chefchaouen'],
    ar: ['شفشاون · الريف', 'صباح في المدينة الزرقاء', 'استكشف شفشاون', 'شفشاون'],
  },
  merzouga: {
    image: require('../../../assets/images/sahara.jpg'),
    en: ['Merzouga · The Sahara', 'Past the last dune, only sky', 'Explore desert stays', 'Merzouga'],
    fr: ['Merzouga · Le Sahara', 'Après la dernière dune, le ciel', 'Découvrir les séjours au désert', 'Merzouga'],
    es: ['Merzouga · El Sáhara', 'Tras la última duna, solo cielo', 'Descubrir estancias en el desierto', 'Merzouga'],
    ar: ['مرزوكة · الصحراء', 'خلف آخر كثيب تمتد السماء', 'اكتشف الإقامات الصحراوية', 'مرزوكة'],
  },
};

export default function Slider({ slides = fallbackSlides }: { slides?: HomeSlide[] }) {
  const router = useRouter();
  const lang = languageToCode(useAppSelector(state => state.preferences.language));
  const { width } = useWindowDimensions();
  const list = useRef<FlatList<HomeSlide>>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => {
      const next = (index + 1) % slides.length;
      list.current?.scrollToIndex({ index: next, animated: true });
      setIndex(next);
    }, 6500);
    return () => clearTimeout(timer);
  }, [index, slides.length]);

  return (
    <FlatList ref={list} data={slides} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
      keyExtractor={item => String(item.id)}
      getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
      onMomentumScrollEnd={e => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
      renderItem={({ item, index: slideIndex }) => {
        const story = item.destination && destinations[item.destination];
        const [label, heading, action, city] = story?.[lang] ?? [item.badge, item.title, '', ''];
        return (
          <View style={{ width, alignItems: 'center' }}>
            <ImageBackground source={story?.image ?? { uri: item.image }} style={[styles.card, { width: width * 0.9 }]}>
              <LinearGradient pointerEvents="none" colors={['transparent', 'rgba(7,23,36,0.32)', 'rgba(7,23,36,0.94)']}
                style={StyleSheet.absoluteFill} />
              <Text style={styles.label}>{label}</Text>
              <Text accessibilityRole="header" style={styles.heading}>{heading}</Text>
              {story ? (
                <Pressable accessibilityRole="button" onPress={() => {
                  if (item.destination === 'marrakech') router.push({ pathname: '/Guides', params: { city } });
                  else router.push({ pathname: '/Search', params: { cityQuery: city } });
                }} style={styles.action}>
                  <Text style={styles.actionText}>{action} →</Text>
                </Pressable>
              ) : <Text style={styles.actionText}>{item.subtitle}</Text>}
              <View style={styles.dots}>{slides.map((slide, i) => (
                <View key={slide.id} style={[styles.dot, i === slideIndex && styles.current]} />
              ))}</View>
            </ImageBackground>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 235, borderRadius: 24, overflow: 'hidden', padding: 18, justifyContent: 'flex-end' },
  label: { color: '#fff', fontSize: 12, letterSpacing: 1.2 },
  heading: { color: '#fff', fontSize: 30, fontFamily: 'serif', marginVertical: 4 },
  action: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  actionText: { color: '#fff', fontWeight: '700' },
  dots: { flexDirection: 'row', gap: 6, marginTop: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ddd' },
  current: { width: 18, backgroundColor: '#ffad65' },
});
