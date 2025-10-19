import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../constants/theme';

const FilterModal = ({ visible, filters, onApply, onClose }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleApply = () => {
    onApply(localFilters);
  };

  const handleReset = () => {
    setLocalFilters({
      minRating: 0,
      maxDistance: 50,
      isAvailable: false,
      isVerified: false,
    });
  };

  const updateFilter = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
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
            <Text style={styles.title}>Filtreler</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Rating Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.sectionTitle}>Minimum Puan</Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.ratingValue}>{localFilters.minRating.toFixed(1)}</Text>
                <View style={styles.sliderContainer}>
                  <TouchableOpacity
                    style={styles.sliderButton}
                    onPress={() => updateFilter('minRating', Math.max(0, localFilters.minRating - 0.5))}
                  >
                    <Ionicons name="remove" size={20} color="#2E86AB" />
                  </TouchableOpacity>
                  <View style={styles.sliderTrack}>
                    <View style={[styles.sliderProgress, { width: `${(localFilters.minRating / 5) * 100}%` }]} />
                  </View>
                  <TouchableOpacity
                    style={styles.sliderButton}
                    onPress={() => updateFilter('minRating', Math.min(5, localFilters.minRating + 0.5))}
                  >
                    <Ionicons name="add" size={20} color="#2E86AB" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.ratingLabel}>5.0</Text>
              </View>
            </View>

            {/* Distance Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.sectionTitle}>Maksimum Mesafe</Text>
              <View style={styles.distanceContainer}>
                <Text style={styles.distanceValue}>{localFilters.maxDistance} km</Text>
                <View style={styles.sliderContainer}>
                  <TouchableOpacity
                    style={styles.sliderButton}
                    onPress={() => updateFilter('maxDistance', Math.max(1, localFilters.maxDistance - 5))}
                  >
                    <Ionicons name="remove" size={20} color="#2E86AB" />
                  </TouchableOpacity>
                  <View style={styles.sliderTrack}>
                    <View style={[styles.sliderProgress, { width: `${(localFilters.maxDistance / 50) * 100}%` }]} />
                  </View>
                  <TouchableOpacity
                    style={styles.sliderButton}
                    onPress={() => updateFilter('maxDistance', Math.min(50, localFilters.maxDistance + 5))}
                  >
                    <Ionicons name="add" size={20} color="#2E86AB" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.distanceLabel}>50 km</Text>
              </View>
            </View>

            {/* Availability Filter */}
            <View style={styles.filterSection}>
              <View style={styles.switchContainer}>
                <View style={styles.switchInfo}>
                  <Text style={styles.switchTitle}>Sadece Müsait Olanlar</Text>
                  <Text style={styles.switchDescription}>
                    Şu anda hizmet verebilen sağlayıcıları göster
                  </Text>
                </View>
                <Switch
                  value={localFilters.isAvailable}
                  onValueChange={(value) => updateFilter('isAvailable', value)}
                  trackColor={{ false: '#e9ecef', true: '#2E86AB' }}
                  thumbColor={localFilters.isAvailable ? '#fff' : '#f4f3f4'}
                />
              </View>
            </View>

            {/* Verification Filter */}
            <View style={styles.filterSection}>
              <View style={styles.switchContainer}>
                <View style={styles.switchInfo}>
                  <Text style={styles.switchTitle}>Sadece Doğrulanmış</Text>
                  <Text style={styles.switchDescription}>
                    Kimlik doğrulaması yapılmış sağlayıcıları göster
                  </Text>
                </View>
                <Switch
                  value={localFilters.isVerified}
                  onValueChange={(value) => updateFilter('isVerified', value)}
                  trackColor={{ false: '#e9ecef', true: '#2E86AB' }}
                  thumbColor={localFilters.isVerified ? '#fff' : '#f4f3f4'}
                />
              </View>
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetButtonText}>Sıfırla</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <LinearGradient
                colors={THEME.colors.gradient1}
                style={styles.applyButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.applyButtonText}>Uygula</Text>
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
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  filterSection: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 15,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E86AB',
    width: 40,
    textAlign: 'center',
  },
  sliderContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  sliderButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  sliderTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#e9ecef',
    borderRadius: 2,
    marginHorizontal: 10,
  },
  sliderProgress: {
    height: '100%',
    backgroundColor: '#2E86AB',
    borderRadius: 2,
  },
  ratingLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    width: 30,
    textAlign: 'center',
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E86AB',
    width: 50,
    textAlign: 'center',
  },
  distanceLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    width: 30,
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchInfo: {
    flex: 1,
    marginRight: 15,
  },
  switchTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  switchDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  resetButton: {
    flex: 1,
    paddingVertical: 12,
    marginRight: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  applyButton: {
    flex: 1,
    marginLeft: 10,
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
  },
  applyButtonGradient: {
    paddingVertical: THEME.spacing[4],
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.white,
  },
});

export default FilterModal;
