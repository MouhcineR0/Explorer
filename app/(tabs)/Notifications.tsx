import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  time: string;
  kind: 'booking' | 'guide' | 'deal';
  unread?: boolean;
};

const notifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Booking Confirmed',
    message: 'Your Desert Glamping booking is confirmed for Apr 18 - Apr 20.',
    time: '2h ago',
    kind: 'booking',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Guide Replied',
    message: 'Youssef El Idrissi replied to your request and is available this weekend.',
    time: '5h ago',
    kind: 'guide',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Limited Deal',
    message: '20% off selected riads in Marrakech is live for the next 24 hours.',
    time: 'Yesterday',
    kind: 'deal',
  },
  {
    id: 'n4',
    title: 'Reminder',
    message: 'Your guide experience starts tomorrow. Check itinerary and pickup point.',
    time: '2d ago',
    kind: 'booking',
  },
];

const accentByKind = {
  booking: '#0F766E',
  guide: '#1D4ED8',
  deal: '#C2410C',
};

const iconByKind = {
  booking: 'flight-takeoff',
  guide: 'support-agent',
  deal: 'local-offer',
} as const;

export default function Notifications() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(450)}>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.subtitle}>Booking updates, guide messages, and travel deals.</Text>
      </Animated.View>

      <View style={styles.filterRow}>
        <Pressable style={styles.filterChipActive}>
          <Text style={styles.filterTextActive}>All</Text>
        </Pressable>
        <Pressable style={styles.filterChip}>
          <Text style={styles.filterText}>Unread</Text>
        </Pressable>
        <Pressable style={styles.filterChip}>
          <Text style={styles.filterText}>Bookings</Text>
        </Pressable>
      </View>

      <View style={styles.listWrap}>
        {notifications.map((item, index) => (
          <Animated.View key={item.id} entering={FadeInDown.duration(400).delay(index * 90)} style={styles.card}>
            <View style={[styles.iconWrap, { backgroundColor: `${accentByKind[item.kind]}20` }]}>
              <MaterialIcons name={iconByKind[item.kind]} size={20} color={accentByKind[item.kind]} />
            </View>

            <View style={styles.cardBody}>
              <View style={styles.cardTopRow}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <Text style={styles.cardMessage}>{item.message}</Text>
              <View style={styles.metaRow}>
                <View style={[styles.tag, { borderColor: accentByKind[item.kind] }]}>
                  <Text style={[styles.tagText, { color: accentByKind[item.kind] }]}>{item.kind.toUpperCase()}</Text>
                </View>
                {item.unread ? <View style={styles.unreadDot} /> : null}
              </View>
            </View>
          </Animated.View>
        ))}
      </View>

      <Pressable style={styles.clearButton}>
        <Ionicons name="checkmark-done" size={18} color="#0F3D5E" />
        <Text style={styles.clearText}>Mark all as read</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 100,
  },
  title: {
    fontFamily: 'PoppinsBold',
    fontSize: 24,
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 6,
    fontFamily: 'Inter',
    color: '#64748B',
    fontSize: 14,
  },
  filterRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },
  filterChip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#E2E8F0',
  },
  filterChipActive: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0F3D5E',
  },
  filterText: {
    color: '#334155',
    fontFamily: 'PoppinsMed',
    fontSize: 12,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontFamily: 'PoppinsMed',
    fontSize: 12,
  },
  listWrap: {
    marginTop: 14,
    gap: 12,
  },
  card: {
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    gap: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  cardTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#111827',
    flex: 1,
  },
  timeText: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#64748B',
  },
  cardMessage: {
    marginTop: 4,
    fontFamily: 'Inter',
    color: '#475569',
    lineHeight: 20,
    fontSize: 13,
  },
  metaRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagText: {
    fontFamily: 'PoppinsMed',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: '#F97316',
  },
  clearButton: {
    marginTop: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  clearText: {
    fontFamily: 'PoppinsMed',
    color: '#0F3D5E',
  },
});
