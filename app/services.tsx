import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';
import { ServiceLink } from '@/src/components/Home/Services';
import { fallbackServices } from '@/src/data/homeContent';
import { fetchServices } from '@/src/services/homeApi';
import { languageToCode } from '@/src/i18n';
import { useAppSelector } from '@/src/store';
import { logAndUseFallback } from '@/src/utils/errorHandling';

export default function ServicesDirectory() {
  const router = useRouter();
  const lang = languageToCode(useAppSelector(state => state.preferences.language));
  const [services, setServices] = useState(fallbackServices);
  useEffect(() => {
    let active = true;
    fetchServices(lang).then(items => {
      if (active) setServices(items);
    }).catch(error => {
      if (active) setServices(logAndUseFallback(error, { area: 'Services', action: 'list' }, fallbackServices));
    });
    return () => { active = false; };
  }, [lang]);
  return (
    <ScrollView contentContainerStyle={{ padding: 22, paddingBottom: 96, gap: 12 }}>
      <Pressable accessibilityRole="button" onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
        style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
        <Text style={{ color: '#205574' }}>← Back</Text>
      </Pressable>
      <Text accessibilityRole="header" style={{ fontFamily: 'PoppinsBold', fontSize: 28, color: '#173846' }}>All services</Text>
      {services.map(service => <ServiceLink key={service.id} service={service} expanded />)}
    </ScrollView>
  );
}
