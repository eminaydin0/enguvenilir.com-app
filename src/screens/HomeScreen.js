import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { useApp } from '../context/AppContext';
import { THEME, SERVICE_COLORS } from '../constants/theme';
import { SERVICE_CATEGORIES } from '../constants/services';
import { MOCK_SERVICE_PROVIDERS } from '../data/mockData';

import SearchBar from '../components/SearchBar';
import ServiceCategoryCard from '../components/ServiceCategoryCard';
import ServiceProviderCard from '../components/ServiceProviderCard';
import QuickActions from '../components/QuickActions';
import Header from '../components/Header';
import OfflineNotice from '../components/OfflineNotice';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();
  const { selectedLocation, addRecentSearch } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredProviders, setFeaturedProviders] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    // Featured providers (top rated)
    const featured = MOCK_SERVICE_PROVIDERS
      .filter(provider => provider.rating >= 4.5)
      .slice(0, 6);
    setFeaturedProviders(featured);
  }, []);

  const handleSearch = (query) => {
    if (query.trim()) {
      addRecentSearch(query);
      navigation.navigate('ServiceList', { 
        searchQuery: query,
        categoryId: null 
      });
    }
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('ServiceList', { 
      categoryId: category.id,
      searchQuery: ''
    });
  };

  const handleProviderPress = (provider) => {
    navigation.navigate('ServiceDetail', { provider });
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'emergency':
        Alert.alert('Acil Durum', 'Acil durum hizmetleri için 112 numaralı telefonu arayın.');
        break;
      case 'nearby':
        navigation.navigate('Map');
        break;
      case 'favorites':
        navigation.navigate('Profile');
        break;
      case 'location':
        navigation.navigate('Location');
        break;
    }
  };

  const renderServiceCategory = ({ item }) => (
    <ServiceCategoryCard
      category={item}
      onPress={() => handleCategoryPress(item)}
    />
  );

  const renderFeaturedProvider = ({ item }) => (
    <ServiceProviderCard
      provider={item}
      onPress={() => handleProviderPress(item)}
      style={styles.featuredProviderCard}
    />
  );

  return (
    <View style={styles.container}>
      <OfflineNotice />
      
      <Header
        title="Güvenilir Hizmet"
        subtitle={selectedLocation ? selectedLocation.name : 'Konum seçin'}
        onLocationPress={() => navigation.navigate('Location')}
        showNotifications={true}
      />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Section */}
        <View style={styles.searchSection}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSearch={handleSearch}
            placeholder="Hizmet ara..."
            showSuggestions={true}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
          <QuickActions onActionPress={handleQuickAction} />
        </View>

        {/* Service Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hizmet Kategorileri</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('ServiceList')}
              style={styles.seeAllButton}
            >
              <Text style={styles.seeAllText}>Tümünü Gör</Text>
              <Ionicons name="chevron-forward" size={16} color={THEME.colors.primary} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={SERVICE_CATEGORIES}
            renderItem={renderServiceCategory}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.categoryRow}
            scrollEnabled={false}
            contentContainerStyle={styles.categoriesGrid}
          />
        </View>

        {/* Featured Providers */}
        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Öne Çıkan Hizmetler</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('ServiceList')}
              style={styles.seeAllButton}
            >
              <Text style={styles.seeAllText}>Tümünü Gör</Text>
              <Ionicons name="chevron-forward" size={16} color={THEME.colors.primary} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={featuredProviders}
            renderItem={renderFeaturedProvider}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        {/* Location Info */}
        {!selectedLocation && (
          <View style={styles.locationPrompt}>
            <LinearGradient
              colors={[THEME.colors.primary, THEME.colors.secondary]}
              style={styles.locationGradient}
            >
              <Ionicons name="location-outline" size={24} color="white" />
              <Text style={styles.locationText}>
                Daha iyi hizmet için konumunuzu seçin
              </Text>
              <TouchableOpacity 
                style={styles.locationButton}
                onPress={() => navigation.navigate('Location')}
              >
                <Text style={styles.locationButtonText}>Konum Seç</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  searchSection: {
    paddingHorizontal: THEME.spacing[4],
    paddingTop: THEME.spacing[4],
    paddingBottom: THEME.spacing[2],
  },
  quickActionsSection: {
    paddingHorizontal: THEME.spacing[4],
    paddingBottom: THEME.spacing[6],
  },
  categoriesSection: {
    paddingHorizontal: THEME.spacing[4],
    paddingBottom: THEME.spacing[6],
  },
  featuredSection: {
    paddingHorizontal: THEME.spacing[4],
    paddingBottom: THEME.spacing[6],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[4],
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.xl,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text.primary,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.primary,
    marginRight: THEME.spacing[1],
  },
  categoriesGrid: {
    paddingBottom: THEME.spacing[2],
  },
  categoryRow: {
    justifyContent: 'space-between',
    marginBottom: THEME.spacing[4],
  },
  featuredList: {
    paddingRight: THEME.spacing[4],
  },
  featuredProviderCard: {
    width: width * 0.7,
    marginRight: THEME.spacing[4],
  },
  locationPrompt: {
    margin: THEME.spacing[4],
    borderRadius: THEME.radius.lg,
    overflow: 'hidden',
  },
  locationGradient: {
    padding: THEME.spacing[6],
    alignItems: 'center',
  },
  locationText: {
    color: 'white',
    fontSize: THEME.typography.sizes.md,
    textAlign: 'center',
    marginVertical: THEME.spacing[3],
  },
  locationButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[3],
    borderRadius: THEME.radius.full,
  },
  locationButtonText: {
    color: 'white',
    fontSize: THEME.typography.sizes.md,
    fontWeight: THEME.typography.weights.semibold,
  },
});

export default HomeScreen;