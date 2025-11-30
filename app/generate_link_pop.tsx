// LinkReadyModal.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, TextInput, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';

interface LinkReadyModalProps {
  visible: boolean;
  onClose: () => void;
  link: string;
  onGenerateNew: () => void;
}

export default function LinkReadyModal({ 
  visible, 
  onClose, 
  link,
  onGenerateNew 
}: LinkReadyModalProps) {
  
  const handleCopy = async () => {
    await Clipboard.setStringAsync(link);
  };


  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Title with Link Icon */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Link is ready </Text>
            <Text style={styles.linkIcon}>🔗</Text>
          </View>

          {/* Link Input with Copy Button */}
          <View style={styles.linkContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.linkInput}
                value={link}
                editable={false}
                selectTextOnFocus={true}
              />
              <TouchableOpacity 
                style={styles.copyButton}
                onPress={handleCopy}
              >
                <View style={styles.copyIcon}>
                  <View style={styles.copyRect1} />
                  <View style={styles.copyRect2} />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Generate New Link Button */}
          <TouchableOpacity 
            style={styles.generateButton}
            onPress={onGenerateNew}
          >
            <Text style={styles.generateButtonText}>Generate New Link!</Text>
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
    backgroundColor: '#1C1C1E',
    borderRadius: 24,
    padding: 32,
    width: '90%',
    maxWidth: 420,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'Inter_400Regular',
  },
  linkIcon: {
    fontSize: 28,
    marginLeft: 4,
  },
  linkContainer: {
    width: '100%',
    marginBottom: 20,
  },
  pasteLabel: {
    fontSize: 12,
    color: '#8E8E93',
    fontFamily: 'Inter_400Regular',
    marginBottom: 4,
    alignSelf: 'flex-end',
    marginRight: 8,
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  linkInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingLeft: 16,
    paddingRight: 70,
    fontSize: 16,
    color: '#000',
    fontFamily: 'Inter_400Regular',
    borderWidth: 2,
    borderColor: '#0A7AFF',
    width: '100%',
    textAlign: 'left',
  },
  copyButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 20,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  copyIcon: {
    width: 24,
    height: 24,
    position: 'relative',
  },
  copyRect1: {
    position: 'absolute',
    width: 14,
    height: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    backgroundColor: 'transparent',
    top: 0,
    left: 0,
  },
  copyRect2: {
    position: 'absolute',
    width: 14,
    height: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    backgroundColor: '#2C2C2E',
    top: 4,
    left: 4,
  },
  generateButton: {
    backgroundColor: '#0A7AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 17,
    width: '100%',
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_400Regular',
  },
});