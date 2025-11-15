import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import StyledInput from './StyledInput';
import StyledButton from './StyledButton';

const EditEventModal = ({ visible, event, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [schedule, setSchedule] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (event) {
      setName(event.name || '');
      setSchedule(event.schedule || '');
      setAddress(event.address || '');
    }
  }, [event]);

  const handleSave = async () => {
    if (!name || !schedule) {
      alert('Nombre y horario son obligatorios');
      return;
    }

    setLoading(true);
    try {
      await onSave({
        name,
        schedule,
        address: address || undefined
      });
      onClose();
    } catch (error) {
      console.error('Error al guardar evento:', error);
      alert('Error al actualizar el evento');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Reset fields to original event data on close
    if (event) {
      setName(event.name || '');
      setSchedule(event.schedule || '');
      setAddress(event.address || '');
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Editar Evento</Text>
            <Pressable onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>×</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.form}>
            <StyledInput
              placeholder="Nombre del Evento *"
              value={name}
              onChangeText={setName}
            />
            <StyledInput
              placeholder="Horario (ej. 19:00 - 21:00) *"
              value={schedule}
              onChangeText={setSchedule}
            />
            <StyledInput
              placeholder="Dirección (Opcional)"
              value={address}
              onChangeText={setAddress}
            />
            
            <View style={styles.buttonContainer}>
              <StyledButton
                title={loading ? "Guardando..." : "Guardar Cambios"}
                onPress={handleSave}
                disabled={loading}
              />
              <Pressable 
                style={styles.cancelButton} 
                onPress={handleClose}
                disabled={loading}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: SIZES.padding,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius * 1.5,
    width: '100%',
    maxWidth: 500,
    maxHeight: '80%',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayMedium,
  },
  modalTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 24,
    color: COLORS.grayDark,
    fontWeight: 'bold',
  },
  form: {
    padding: SIZES.padding,
  },
  buttonContainer: {
    marginTop: SIZES.base,
  },
  cancelButton: {
    padding: SIZES.padding / 1.5,
    alignItems: 'center',
    marginVertical: SIZES.base,
  },
  cancelButtonText: {
    color: COLORS.grayDark,
    fontSize: SIZES.body3,
    fontWeight: '600',
  },
});

export default EditEventModal;