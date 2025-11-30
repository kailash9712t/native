// InvalidKeyModal.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';

interface InvalidKeyModalProps {
  visible: boolean;
  onClose: () => void;
  onRetry: () => void;
}

export default function InvalidKeyModal({ visible, onClose, onRetry }: InvalidKeyModalProps) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Error Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.errorCircle}>
              <Text style={styles.xIcon}>✕</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Invalid Key</Text>

          {/* Description */}
          <Text style={styles.description}>Please enter valid key!</Text>

          {/* Retry Button */}
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={onRetry}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#000',
    borderRadius: 24,
    padding: 40,
    width: '85%',
    maxWidth: 380,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  iconContainer: {
    marginBottom: 15,
  },
  errorCircle: {
    width: 50,
    height: 50,
    borderRadius: 40,
    backgroundColor: '#FF0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  xIcon: {
    fontSize: 22,
    color: '#000',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 3,
    fontFamily: 'Inter_400Regular',
  },
  description: {
    fontSize: 16,
    color: '#6C6C70',
    marginBottom: 20,
    fontFamily: 'Inter_400Regular',
  },
  retryButton: {
    backgroundColor: '#0A7AFF',
    paddingVertical: 12,
    paddingHorizontal: 48,
    borderRadius: 17,
    width: '100%',
    alignItems: 'center',
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Inter_400Regular',
  },
});