import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { fallbackServices, HomeService } from '../../data/homeContent';

export function ServiceLink({ service, expanded = false }: { service: HomeService; expanded?: boolean }) {
  const Icon = service.type === 'material' ? MaterialIcons : Ionicons;
  return (
    <Link href={service.link} asChild>
      <Pressable accessibilityRole="link" style={expanded ? styles.row : styles.shortcut}
        android_ripple={{ color: '#E7EEE9' }}>
        <View style={[styles.icon, { backgroundColor: service.bg }]}>
          <Icon name={service.icon as never} color={service.color} size={23} />
        </View>
        <Text style={expanded ? styles.rowLabel : styles.label}>{service.label}</Text>
        {expanded && <Ionicons name="chevron-forward" color="#506777" size={18} />}
      </Pressable>
    </Link>
  );
}

export default function Services({ services = fallbackServices }: { services?: HomeService[] }) {
  return (
    <View style={styles.panel}>
      <View style={styles.heading}>
        <Text style={styles.title}>Trip essentials</Text>
        <Link href="/services" asChild>
          <Pressable accessibilityRole="link" style={styles.directoryLink}>
            <Text style={styles.linkText}>View all services</Text>
            <Ionicons name="arrow-forward" color="#205574" size={15} />
          </Pressable>
        </Link>
      </View>
      <View style={styles.shortcuts}>
        {services.slice(0, 4).map(service => <ServiceLink key={service.id} service={service} />)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginHorizontal: 18, marginTop: 16, borderRadius: 26, padding: 14, backgroundColor: '#FCF9F2' },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' },
  title: { color: '#173846', fontFamily: 'PoppinsMed', fontSize: 18 },
  directoryLink: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44 },
  linkText: { fontFamily: 'InterMed', fontSize: 13, color: '#205574' },
  shortcuts: { flexDirection: 'row', paddingVertical: 6 },
  shortcut: { flex: 1, alignItems: 'center', gap: 8 },
  icon: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: 'InterMed', fontSize: 12, color: '#293F47', textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 20, padding: 14, backgroundColor: '#FFFDF9' },
  rowLabel: { flex: 1, fontFamily: 'PoppinsMed', fontSize: 16, color: '#173846' },
});
