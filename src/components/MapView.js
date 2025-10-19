import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const CustomMapView = ({ 
  providers = [], 
  selectedProvider = null,
  onProviderSelect = () => {},
  onLocationPress = () => {},
  showUserLocation = true,
  style = {},
  onError = () => {}
}) => {
  const [mapType, setMapType] = useState('standard');
  const [mapReady, setMapReady] = useState(true);

  useEffect(() => {
    // Simulate map ready
    setTimeout(() => setMapReady(true), 1000);
  }, []);

  const toggleMapType = () => {
    setMapType(mapType === 'standard' ? 'satellite' : 'standard');
  };

  const renderProviderMarker = (provider) => {
    const isSelected = selectedProvider?.id === provider.id;
    
    return (
      <TouchableOpacity
        key={provider.id}
        style={[
          styles.markerContainer,
          isSelected && styles.selectedMarkerContainer
        ]}
        onPress={() => onProviderSelect(provider)}
      >
        <View style={[
          styles.markerIcon,
          { backgroundColor: provider.color || THEME.colors.primary },
          isSelected && styles.selectedMarkerIcon
        ]}>
          <Ionicons 
            name={provider.icon || 'business'} 
            size={16} 
            color={THEME.colors.white} 
          />
        </View>
        {isSelected && (
          <View style={styles.markerPulse} />
        )}
      </TouchableOpacity>
    );
  };

  const renderMapPlaceholder = () => (
    <View style={styles.mapPlaceholder}>
      <View style={styles.mapHeader}>
        <Text style={styles.mapTitle}>Harita Görünümü</Text>
        <Text style={styles.mapSubtitle}>
          {providers.length} hizmet sağlayıcısı bulundu
        </Text>
      </View>
      
      <View style={styles.mapContent}>
        <View style={styles.mapGrid}>
          {providers && providers.map((provider, index) => (
            <View
              key={provider.id}
              style={[
                styles.gridItem,
                { 
                  left: (index % 3) * (width / 3) + 20,
                  top: Math.floor(index / 3) * 80 + 100
                }
              ]}
            >
              {renderProviderMarker(provider)}
            </View>
          ))}
        </View>
        
        <View style={styles.mapLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendIcon, { backgroundColor: THEME.colors.primary }]} />
            <Text style={styles.legendText}>Hizmet Sağlayıcısı</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendIcon, { backgroundColor: THEME.colors.success }]} />
            <Text style={styles.legendText}>Seçili</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, style]}>
      {mapReady ? renderMapPlaceholder() : (
        <View style={styles.loadingContainer}>
          <Ionicons name="map" size={48} color={THEME.colors.primary} />
          <Text style={styles.loadingText}>Harita yükleniyor...</Text>
        </View>
      )}

      {/* Map Controls */}
      <View style={styles.mapControls}>
        <TouchableOpacity style={styles.controlButton} onPress={toggleMapType}>
          <Ionicons 
            name={mapType === 'standard' ? 'map' : 'globe'} 
            size={20} 
            color={THEME.colors.gray700} 
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Ionicons name="locate" size={20} color={THEME.colors.gray700} />
        </TouchableOpacity>
      </View>

      {/* Provider Info */}
      {selectedProvider && (
        <View style={styles.providerInfo}>
          <View style={styles.providerHeader}>
            <Text style={styles.providerName}>{selectedProvider.name}</Text>
            <TouchableOpacity onPress={() => onProviderSelect(null)}>
              <Ionicons name="close" size={20} color={THEME.colors.gray600} />
            </TouchableOpacity>
          </View>
          <Text style={styles.providerCategory}>{selectedProvider.category}</Text>
          <View style={styles.providerDetails}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={THEME.colors.warning} />
              <Text style={styles.ratingText}>{selectedProvider.rating}</Text>
            </View>
            <Text style={styles.distanceText}>
              {selectedProvider.distance} km uzaklıkta
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: THEME.colors.gray50,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.gray50,
  },
  loadingText: {
    marginTop: THEME.spacing[4],
    fontSize: THEME.typography.base,
    color: THEME.colors.gray600,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: THEME.colors.gray100,
    position: 'relative',
  },
  mapHeader: {
    padding: THEME.spacing[6],
    backgroundColor: THEME.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.gray200,
  },
  mapTitle: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.gray800,
  },
  mapSubtitle: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
    marginTop: THEME.spacing[1],
  },
  mapContent: {
    flex: 1,
    position: 'relative',
  },
  mapGrid: {
    flex: 1,
    position: 'relative',
  },
  gridItem: {
    position: 'absolute',
  },
  mapLegend: {
    position: 'absolute',
    bottom: THEME.spacing[6],
    left: THEME.spacing[6],
    backgroundColor: THEME.colors.white,
    padding: THEME.spacing[4],
    borderRadius: THEME.radius.lg,
    ...THEME.shadows.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing[1],
  },
  legendIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: THEME.spacing[2],
  },
  legendText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray600,
  },
  mapControls: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'column',
  },
  controlButton: {
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.full,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing[2],
    ...THEME.shadows.md,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedMarkerContainer: {
    zIndex: 1000,
  },
  markerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: THEME.colors.white,
    ...THEME.shadows.sm,
  },
  selectedMarkerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: THEME.colors.primary,
  },
  markerPulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: THEME.colors.primary + '20',
    borderWidth: 2,
    borderColor: THEME.colors.primary + '40',
  },
  providerInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.lg,
    padding: THEME.spacing[4],
    ...THEME.shadows.lg,
  },
  providerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[1],
  },
  providerName: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    flex: 1,
  },
  providerCategory: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
    marginBottom: THEME.spacing[2],
  },
  providerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.gray700,
    marginLeft: THEME.spacing[1],
  },
  distanceText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
  },
});

export default CustomMapView;