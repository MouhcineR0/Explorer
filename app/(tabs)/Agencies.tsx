import { AntDesign } from '@expo/vector-icons'
import axios from 'axios'
import React, { useEffect } from 'react'
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// Agencies data structure
const agenciesData = [
  {
    id: 1,
    name: 'Maroc Telecom',
    image: require('../../assets/images/maroctelecom.png'),
    description: 'Official SIM card agency',
    feature: 'Wide coverage',
  },
  {
    id: 2,
    name: 'Orange Morocco',
    image: require('../../assets/images/orangetelecom.png'),
    description: 'Official SIM card agency',
    feature: 'Urban specialist',
  },
  {
    id: 3,
    name: 'Inwi',
    image: require('../../assets/images/inwitelecom.png'),
    description: 'Official SIM card agency',
    feature: 'Great value plans',
  },
]

const Agencies = () => {
    const getAgencies = async () => {
      const res = await axios.get("http://192.168.1.100:3306/api/agenciess");
      console.log(res.data);
      return res.data;
    };
    useEffect(() => {
        console.log("ttttt");
        const load = async () => {
        const data = await getAgencies();
        console.log("AGENCIES:ff", data);
    };

    load();
  });

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🏛️</Text>
        <Text style={styles.title}>SIM Card Agencies in Morocco</Text>
        <Text style={styles.subtitle}>
          Stay connected during your trip. Find official agencies for reliable mobile internet.
        </Text>
      </View>

      {/* Agencies List */}
      <View style={styles.agenciesList}>
        {agenciesData.map((agency) => (
          <View key={agency.id} style={styles.agencyCard}>
            {/* Icon and Name */}
            <View style={styles.agencyHeader}>
              <View style={styles.iconContainer}>
                <Image source={agency.image} style={styles.icon} resizeMode="contain" />
              </View>
              <View style={styles.agencyInfo}>
                <Text style={styles.agencyName}>{agency.name}</Text>
                <View style={styles.descriptionRow}>
                  <Text style={styles.checkmark}>✓</Text>
                  <Text style={styles.description}>{agency.description}</Text>
                </View>
              </View>
            </View>

            {/* Feature and Button */}
            <View style={styles.agencyFooter}>
              <View style={styles.featureRow}>
                <Text style={styles.locationIcon}>📍</Text>
                <Text style={styles.feature}>{agency.feature}</Text>
              </View>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Agencies</Text>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {/* Traveler Tip */}
      <View style={styles.tipCard}>
        <View style={styles.tipIconContainer}>
          <AntDesign name='info-circle' size={20} color="#90CAF9" />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Traveler Tip:</Text>
          <Text style={styles.tipText}>
            For the best service and faster activation, always visit the agency nearest to your current location.
          </Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default Agencies

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    backgroundColor: '#FFF9F0',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 13,
    color: '#757575',
    lineHeight: 19,
    maxWidth: 320,
  },
  agenciesList: {
    padding: 16,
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
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 0.05,
    // shadowRadius: 3,
    // elevation: 1,
  },
  tipIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    // marginTop: 2,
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
})