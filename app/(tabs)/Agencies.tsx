import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { languageToCode } from '@/src/i18n';
import { agenciesApi } from '@/src/services/api';
import { useAppSelector } from '@/src/store';
import { logAndUseFallback, simpleErrorMessage } from '@/src/utils/errorHandling';

const agenciesData = [
  {
    id: '1',
    name: 'Maroc Telecom',
    image: require('../../assets/images/maroctelecom.png'),
    description: 'Official SIM card agency',
    feature: 'Wide coverage',
    website: 'https://www.iam.ma',
    phone: '+212529000000',
    locations: ['Marrakech - Gueliz', 'Casablanca - Maarif', 'Rabat - Agdal'],
    plans: ['Traveler 5GB', 'Explorer 10GB', 'Unlimited Day Pass'],
  },
];

const Agencies = () => {
  const router = useRouter();
  const [agencies, setAgencies] = useState<any[]>(agenciesData);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    let mounted = true;

    agenciesApi
      .list(languageToCode(language))
      .then((payload) => {
        if (!mounted) {
          return;
        }

        setNotice('');
        setAgencies(
          payload.map((agency) => ({
               id: agency.id,
               name: agency.name,
                image: agency.logo_url || agency.logoUrl ? { uri: agency.logo_url ?? agency.logoUrl ?? '' } : require('../../assets/images/maroctelecom.png'),
                description: agency.description,
                feature: agency.city,
                website: agency.website_url ?? agency.websiteUrl ?? 'https://example.com',
                phone: agency.phone ?? '+212600000000',
                locations: [agency.city],
                idParam: agency.id,
                plans: agency.plans
              ? Object.values(agency.plans).map((plan) => {
                  if (typeof plan === 'string') {
                    return plan;
                  }
                  if (plan && typeof plan === 'object' && 'title' in plan) {
                    const value = plan as { title?: unknown; price?: unknown };
                    return `${String(value.title ?? 'Plan')}${value.price ? ` - $${String(value.price)}` : ''}`;
                  }
                  return JSON.stringify(plan);
                })
              : ['Contact the agency for plan details'],
          })),
        );
      })
      .catch((error) => {
        if (mounted) {
          setNotice(simpleErrorMessage('Showing saved agency info. Some details may be unavailable.'));
          setAgencies(logAndUseFallback(error, { area: 'Agencies', action: 'list' }, agenciesData));
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [language]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>SIM Card Agencies</Text>
        <Text style={styles.subtitle}>Find official mobile network providers</Text>
      </View>

      <View style={styles.agenciesList}>
        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
        {loading ? (
          <View style={{ paddingVertical: 24 }}>
            <ActivityIndicator size="small" color="#0F3D5E" />
          </View>
        ) : (
          agencies.map((agency) => (
            <View key={agency.id} style={styles.agencyCard}>
              <View style={styles.agencyHeader}>
                <View style={styles.iconContainer}>
                  <Image source={agency.image} style={styles.icon} resizeMode="contain" />
                </View>
                <View style={styles.agencyInfo}>
                  <Text style={styles.agencyName}>{agency.name}</Text>
                  <View style={styles.descriptionRow}>
                    <Text style={styles.checkmark}>+</Text>
                    <Text style={styles.description}>{agency.description}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.agencyFooter}>
                <View style={styles.featureRow}>
                  <Text style={styles.locationIcon}>o</Text>
                  <Text style={styles.feature}>{agency.feature}</Text>
                </View>
                <TouchableOpacity
                  style={styles.viewButton}
                  onPress={() =>
                    router.push({
                      pathname: '/(tabs)/AgencyDetail' as any,
                      params: {
                        id: agency.idParam,
                        name: agency.name,
                        description: agency.description,
                        feature: agency.feature,
                        website: agency.website,
                        phone: agency.phone,
                        locations: JSON.stringify(agency.locations),
                        plans: JSON.stringify(agency.plans),
                      },
                    })
                  }
                >
                  <Text style={styles.viewButtonText}>View Agencies</Text>
                  <Text style={styles.arrow}>{'>'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.tipCard} className="mb-14">
        <View style={styles.tipIconContainer}>
          <AntDesign name="info-circle" size={20} color="#90CAF9" />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Traveler Tip:</Text>
          <Text style={styles.tipText}>
            For the best service and faster activation, always visit the agency nearest to your current location.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Agencies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#757575',
  },
  agenciesList: {
    padding: 16,
  },
  notice: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    borderRadius: 12,
    color: '#9A3412',
    fontSize: 13,
    marginBottom: 12,
    padding: 12,
  },
  agencyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  agencyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  icon: {
    width: 44,
    height: 44,
  },
  agencyInfo: {
    flex: 1,
  },
  agencyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  descriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmark: {
    color: '#9E9E9E',
    marginRight: 6,
    fontSize: 10,
  },
  description: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  agencyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  feature: {
    fontSize: 12,
    color: '#757575',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  viewButtonText: {
    color: '#FF7043',
    fontSize: 13,
    fontWeight: '500',
    marginRight: 4,
  },
  arrow: {
    color: '#FF7043',
    fontSize: 18,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#757575',
    lineHeight: 18,
  },
});
