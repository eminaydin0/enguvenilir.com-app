import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../constants/theme';

const BookingModal = ({ visible, onClose, onSubmit, providerName, providerId }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [notes, setNotes] = useState('');

  const services = [
    { id: 1, name: 'Genel Hizmet', duration: '1-2 saat', price: 'Ücretsiz' },
    { id: 2, name: 'Acil Hizmet', duration: '30 dakika', price: '+50 TL' },
    { id: 3, name: 'Özel Hizmet', duration: '2-3 saat', price: '+100 TL' },
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    
    return dates;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime || !selectedService) {
      Alert.alert('Hata', 'Lütfen tarih, saat ve hizmet seçin.');
      return;
    }

    const bookingData = {
      providerId,
      providerName,
      date: selectedDate,
      time: selectedTime,
      service: selectedService,
      notes: notes.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    onSubmit(bookingData);
    
    // Reset form
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedService(null);
    setNotes('');
    onClose();
  };

  const renderDateItem = (date) => {
    const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
    const isToday = date.toDateString() === new Date().toDateString();
    
    return (
      <TouchableOpacity
        key={date.toISOString()}
        style={[styles.dateItem, isSelected && styles.selectedDateItem]}
        onPress={() => setSelectedDate(date)}
      >
        <Text style={[styles.dateText, isSelected && styles.selectedDateText]}>
          {formatDate(date)}
        </Text>
        {isToday && <Text style={styles.todayLabel}>Bugün</Text>}
      </TouchableOpacity>
    );
  };

  const renderTimeSlot = (time) => {
    const isSelected = selectedTime === time;
    const isAvailable = true; // Gerçek uygulamada API'den kontrol edilecek
    
    return (
      <TouchableOpacity
        key={time}
        style={[
          styles.timeSlot,
          isSelected && styles.selectedTimeSlot,
          !isAvailable && styles.unavailableTimeSlot
        ]}
        onPress={() => isAvailable && setSelectedTime(time)}
        disabled={!isAvailable}
      >
        <Text style={[
          styles.timeText,
          isSelected && styles.selectedTimeText,
          !isAvailable && styles.unavailableTimeText
        ]}>
          {time}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderServiceItem = (service) => {
    const isSelected = selectedService?.id === service.id;
    
    return (
      <TouchableOpacity
        key={service.id}
        style={[styles.serviceItem, isSelected && styles.selectedServiceItem]}
        onPress={() => setSelectedService(service)}
      >
        <View style={styles.serviceInfo}>
          <Text style={[styles.serviceName, isSelected && styles.selectedServiceName]}>
            {service.name}
          </Text>
          <Text style={[styles.serviceDetails, isSelected && styles.selectedServiceDetails]}>
            {service.duration} • {service.price}
          </Text>
        </View>
        {isSelected && (
          <Ionicons name="checkmark-circle" size={24} color={THEME.colors.primary} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Randevu Al</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={THEME.colors.gray600} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Provider Info */}
            <View style={styles.providerInfo}>
              <Text style={styles.providerName}>{providerName}</Text>
              <Text style={styles.providerSubtitle}>Randevu detaylarını seçin</Text>
            </View>

            {/* Date Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tarih Seçin</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesContainer}>
                {getAvailableDates().map(renderDateItem)}
              </ScrollView>
            </View>

            {/* Time Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Saat Seçin</Text>
              <View style={styles.timeSlotsContainer}>
                {timeSlots && timeSlots.map(renderTimeSlot)}
              </View>
            </View>

            {/* Service Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Hizmet Türü</Text>
              {services && services.map(renderServiceItem)}
            </View>

            {/* Notes */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Notlar (İsteğe bağlı)</Text>
              <View style={styles.notesContainer}>
                <Text style={styles.notesPlaceholder}>
                  Özel isteklerinizi veya açıklamalarınızı yazın...
                </Text>
              </View>
            </View>

            {/* Booking Summary */}
            {selectedDate && selectedTime && selectedService && (
              <View style={styles.summaryContainer}>
                <Text style={styles.summaryTitle}>Randevu Özeti</Text>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Tarih:</Text>
                  <Text style={styles.summaryValue}>{formatDate(selectedDate)}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Saat:</Text>
                  <Text style={styles.summaryValue}>{selectedTime}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Hizmet:</Text>
                  <Text style={styles.summaryValue}>{selectedService.name}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Süre:</Text>
                  <Text style={styles.summaryValue}>{selectedService.duration}</Text>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>İptal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <LinearGradient
                colors={THEME.colors.gradient1}
                style={styles.submitButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.submitButtonText}>Randevu Al</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: THEME.colors.white,
    borderTopLeftRadius: THEME.radius.xl,
    borderTopRightRadius: THEME.radius.xl,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.gray100,
  },
  title: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.gray800,
  },
  closeButton: {
    padding: THEME.spacing[1],
  },
  content: {
    flex: 1,
    paddingHorizontal: THEME.spacing[6],
  },
  providerInfo: {
    alignItems: 'center',
    paddingVertical: THEME.spacing[6],
  },
  providerName: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[1],
  },
  providerSubtitle: {
    fontSize: THEME.typography.base,
    color: THEME.colors.gray500,
  },
  section: {
    marginBottom: THEME.spacing[6],
  },
  sectionTitle: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  datesContainer: {
    flexDirection: 'row',
  },
  dateItem: {
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    marginRight: THEME.spacing[2],
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
    alignItems: 'center',
    minWidth: 80,
  },
  selectedDateItem: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  dateText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.gray600,
  },
  selectedDateText: {
    color: THEME.colors.white,
  },
  todayLabel: {
    fontSize: THEME.typography.xs,
    color: THEME.colors.primary,
    marginTop: 2,
  },
  timeSlotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing[2],
  },
  timeSlot: {
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
    minWidth: 70,
    alignItems: 'center',
  },
  selectedTimeSlot: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  unavailableTimeSlot: {
    backgroundColor: THEME.colors.gray100,
    borderColor: THEME.colors.gray200,
  },
  timeText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.gray600,
  },
  selectedTimeText: {
    color: THEME.colors.white,
  },
  unavailableTimeText: {
    color: THEME.colors.gray400,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: THEME.spacing[4],
    marginBottom: THEME.spacing[2],
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
  },
  selectedServiceItem: {
    backgroundColor: THEME.colors.primary + '10',
    borderColor: THEME.colors.primary,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[1],
  },
  selectedServiceName: {
    color: THEME.colors.primary,
  },
  serviceDetails: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
  },
  selectedServiceDetails: {
    color: THEME.colors.primary,
  },
  notesContainer: {
    padding: THEME.spacing[4],
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
    minHeight: 80,
    justifyContent: 'center',
  },
  notesPlaceholder: {
    fontSize: THEME.typography.base,
    color: THEME.colors.gray400,
    textAlign: 'center',
  },
  summaryContainer: {
    backgroundColor: THEME.colors.gray50,
    padding: THEME.spacing[4],
    borderRadius: THEME.radius.md,
    marginBottom: THEME.spacing[6],
  },
  summaryTitle: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: THEME.spacing[1],
  },
  summaryLabel: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray600,
  },
  summaryValue: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.gray800,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
    borderTopWidth: 1,
    borderTopColor: THEME.colors.gray100,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: THEME.spacing[4],
    marginRight: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.gray300,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray600,
  },
  submitButton: {
    flex: 1,
    marginLeft: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
  },
  submitButtonGradient: {
    paddingVertical: THEME.spacing[4],
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.white,
  },
});

export default BookingModal;
