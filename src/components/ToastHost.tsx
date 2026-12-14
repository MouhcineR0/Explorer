import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Modal, type ModalProps, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dismissToast, registerToastHost, type Toast } from '../utils/toast';

const appearance = {
  error: { icon: 'alert-circle', color: '#FFAB81' },
  success: { icon: 'check-circle', color: '#83DFC0' },
  info: { icon: 'info', color: '#A2D9FF' },
} as const;

export function ToastHost() {
  const [toast, setToast] = useState<Toast | null>(null);
  const insets = useSafeAreaInsets();
  useEffect(() => registerToastHost(setToast), []);

  if (!toast) return null;
  const { icon, color } = appearance[toast.kind];
  return (
    <View pointerEvents="box-none" style={[styles.overlay, { top: insets.top + 12 }]}>
      <View style={styles.card}>
        <Feather name={icon} color={color} size={21} />
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.message}>
          {toast.message}
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Dismiss message" onPress={dismissToast} style={styles.close}>
          <Feather name="x" color="#FFFCF7" size={18} />
        </Pressable>
      </View>
    </View>
  );
}

export function ToastModal({ children, ...props }: ModalProps) {
  return (
    <Modal {...props}>
      {children}
      {props.visible !== false && <ToastHost />}
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', left: 14, right: 14, alignItems: 'center', zIndex: 1000 },
  card: {
    flexDirection: 'row', alignItems: 'center', paddingLeft: 16, paddingRight: 4,
    width: '100%', maxWidth: 460, borderRadius: 18, backgroundColor: '#102F43', elevation: 6,
    shadowColor: '#102F43', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.18, shadowRadius: 12,
  },
  message: { flex: 1, paddingVertical: 15, marginLeft: 12, color: '#FFFCF7', fontFamily: 'InterMed', fontSize: 14, lineHeight: 20 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
