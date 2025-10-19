import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import CustomMapView from '../components/MapView';
import { getServiceProvidersByCity } from '../data/mockData';
import { THEME } from '../constants/theme';
import { useApp } from '../context/AppContext';

const MapScreen = ({ navigation, route }) => {
  const { selectedLocation } = useApp();
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [mapView, setMapView] = useState(true);

  useEffect(() => {
    loadProviders();
  }, [selectedLocation]);

  const loadProviders = () => {
    const cityProviders = getServiceProvidersByCity(selectedLocation.cityId);
    setProviders(cityProviders);
  };

  const handleProviderSelect = (provider) => {
    setSelectedProvider(provider);
  };

  const handleProviderPress = (provider) => {
    navigation.navigate('ServiceDetail', { providerId: provider.id });
  };

  const handleLocationPress = (location) => {
    // Konum seçildiğinde yapılacak işlemler
    console.log('Location selected:', location);
  };

  const handleMapError = (error) => {
    console.log('Map error:', error);
  };

  const toggleView = () => {
    setMapView(!mapView);
  };

  const renderProviderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.providerItem,
        selectedProvider?.id === item.id && styles.selectedProviderItem
      ]}
      onPress={() => handleProviderSelect(item)}
    >
      <View style={styles.providerInfo}>
        <Text style={styles.providerName}>{item.name}</Text>
        <Text style={styles.providerCategory}>{item.category}</Text>
        <View style={styles.providerDetails}>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={THEME.colors.warning} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          <Text style={styles.distanceText}>{item.distance} km</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.detailButton}
        onPress={() => handleProviderPress(item)}
      >
        <Ionicons name="chevron-forward" size={20} color={THEME.colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.colors.primary} />
      
      {/* Header */}
      <LinearGradient
        colors={THEME.colors.gradient1}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={THEME.colors.white} />
          </TouchableOpacity>
          
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>Harita</Text>
            <Text style={styles.headerSubtitle}>
              {selectedLocation.city} • {providers.length} hizmet sağlayıcısı
            </Text>
          </View>

          <TouchableOpacity style={styles.toggleButton} onPress={toggleView}>
            <Ionicons 
              name={mapView ? 'list' : 'map'} 
              size={24} 
              color={THEME.colors.white} 
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Content */}
      {mapView ? (
        <CustomMapView
          providers={providers}
          selectedProvider={selectedProvider}
          onProviderSelect={handleProviderSelect}
          onLocationPress={handleLocationPress}
          onError={handleMapError}
          style={styles.mapContainer}
        />
      ) : (
        <View style={styles.listContainer}>
          <FlatList
            data={providers}
            renderItem={renderProviderItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      )}

      {/* Selected Provider Actions */}
      {selectedProvider && (
        <View style={styles.actionBar}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleProviderPress(selectedProvider)}
          >
            <Ionicons name="information-circle" size={20} color={THEME.colors.white} />
            <Text style={styles.actionButtonText}>Detaylar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              // Arama işlevi
              const phoneNumber = selectedProvider.phone;
              // Linking.openURL(`tel:${phoneNumber}`);
            }}
          >
            <Ionicons name="call" size={20} color={THEME.colors.white} />
            <Text style={styles.actionButtonText}>Ara</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.gray50,
  },
  header: {
    paddingTop: StatusBar.currentHeight || 0,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[4],
  },
  backButton: {
    padding: THEME.spacing[2],
    marginRight: THEME.spacing[2],
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
  },
  headerSubtitle: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.white + 'CC',
    marginTop: THEME.spacing[1],
  },
  toggleButton: {
    padding: THEME.spacing[2],
  },
  mapContainer: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: THEME.spacing[4],
  },
  providerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    padding: THEME.spacing[4],
    marginBottom: THEME.spacing[2],
    borderRadius: THEME.radius.lg,
    ...THEME.shadows.sm,
  },
  selectedProviderItem: {
    borderWidth: 2,
    borderColor: THEME.colors.primary,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[1],
  },
  providerCategory: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
    marginBottom: THEME.spacing[1],
  },
  providerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: THEME.spacing[4],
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
  detailButton: {
    padding: THEME.spacing[2],
  },
  actionBar: {
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    backgroundColor: THEME.colors.white,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.gray200,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: THEME.spacing[4],
    marginHorizontal: THEME.spacing[1],
    borderRadius: THEME.radius.lg,
    backgroundColor: THEME.colors.primary,
  },
  actionButtonText: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.white,
    marginLeft: THEME.spacing[1],
  },
});

export default MapScreen;
