import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { fallbackGuideHighlight, HomeGuideHighlight } from '../../data/homeContent';

export default function GuidCard({ guide = fallbackGuideHighlight }: { guide?: HomeGuideHighlight }) {
  const router = useRouter();
  const action = guide.id ? 'Book this guide' : 'Browse guides';
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={guide.id ? `Book ${guide.name}` : action}
      onPress={() => guide.id ? router.push({ pathname: '/GuideDetails', params: { id: guide.id, book: '1' } }) : router.push('/Guides')}
      style={styles.card} android_ripple={{ color: '#C8DFD6' }}>
      <Text style={styles.kicker}>Meet a local guide</Text>
      <View style={styles.profile}>
        <Image source={{ uri: guide.image }} style={styles.portrait} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{guide.name}</Text>
          <Text numberOfLines={3} style={styles.bio}>{guide.description}</Text>
        </View>
      </View>
      <Text style={styles.action}>{action} →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 18, marginTop: 16, borderRadius: 28, padding: 22, gap: 16, backgroundColor: '#E4EFEB' },
  kicker: { color: '#38665A', fontFamily: 'InterMed', fontSize: 14 },
  profile: { flexDirection: 'row', gap: 15, alignItems: 'center' },
  portrait: { width: 78, height: 94, borderRadius: 22, backgroundColor: '#CADDD6' },
  name: { color: '#173D35', fontFamily: 'PoppinsBold', fontSize: 21 },
  bio: { color: '#35554C', fontFamily: 'Inter', lineHeight: 20, fontSize: 14, marginTop: 4 },
  action: { alignSelf: 'flex-start', color: '#fff', backgroundColor: '#214F43', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 22, overflow: 'hidden', fontFamily: 'InterMed' },
});
