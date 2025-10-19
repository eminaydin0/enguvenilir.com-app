import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useApp } from '../context/AppContext';
import { THEME } from '../constants/theme';
import { MOCK_SERVICE_PROVIDERS, filterServiceProviders } from '../data/mockData';

import ServiceProviderCard from '../components/ServiceProviderCard';
import SearchBar from '../components/SearchBar';
import FilterModal from '../components/FilterModal';
import Header from '../components/Header';
import OfflineNotice from '../components/OfflineNotice';

const ServiceListScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedLocation, addRecentSearch } = useApp();

  const [searchQuery, setSearchQuery] = useState(route.params?.searchQuery || '');
  const [categoryId, setCategoryId] = useState(route.params?.categoryId || null);
  const [serviceProviders, setServiceProviders] = useState(MOCK_SERVICE_PROVIDERS);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    cityId: selectedLocation?.id || null,
    categoryId: categoryId,
    searchQuery: searchQuery,
    minRating: 0,
    maxDistance: 50,
    isAvailable: false,
    isVerified: false,
  });

  useEffect(() => {
    applyFilters();
  }, [filters, serviceProviders]);

  useEffect(() => {
    if (route.params?.searchQuery) {
      setSearchQuery(route.params.searchQuery);
      setFilters(prev => ({ ...prev, searchQuery: route.params.searchQuery }));
    }
    if (route.params?.categoryId) {
      setCategoryId(route.params.categoryId);
      setFilters(prev => ({ ...prev, categoryId: route.params.categoryId }));
    }
  }, [route.params]);

  const applyFilters = () => {
    try {
      const filtered = filterServiceProviders(filters);
      setFilteredProviders(filtered);
    } catch (error) {
      console.error('Filter error:', error);
      setFilteredProviders([]);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setFilters(prev => ({ ...prev, searchQuery: query }));
    if (query.trim()) {
      addRecentSearch(query);
    }
  };

  const handleFilterPress = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterApply = (newFilters) => {
    setFilters(newFilters);
    setIsFilterModalVisible(false);
  };

  const handleProviderPress = (provider) => {
    navigation.navigate('ServiceDetail', { provider });
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const handleMapPress = () => {
    navigation.navigate('Map', { 
      providers: filteredProviders,
      filters: filters 
    });
  };

  const renderServiceProvider = ({ item }) => (
    <ServiceProviderCard
      provider={item}
      onPress={() => handleProviderPress(item)}
      style={styles.providerCard}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="search-outline" size={64} color={THEME.colors.text.secondary} />
      <Text style={styles.emptyTitle}>Hizmet bulunamadı</Text>
      <Text style={styles.emptySubtitle}>
        Arama kriterlerinizi değiştirerek tekrar deneyin
      </Text>
      <TouchableOpacity 
        style={styles.clearFiltersButton}
        onPress={() => {
          setFilters({
            cityId: selectedLocation?.id || null,
            categoryId: null,
            searchQuery: '',
            minRating: 0,
            maxDistance: 50,
            isAvailable: false,
            isVerified: false,
          });
          setSearchQuery('');
        }}
      >
        <Text style={styles.clearFiltersText}>Filtreleri Temizle</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <OfflineNotice />
      
      <Header
        title="Hizmet Sağlayıcıları"
        subtitle={`${filteredProviders.length} hizmet bulundu`}
        onBackPress={() => navigation.goBack()}
        showNotifications={false}
      />

      {/* Search and Filter Bar */}
      <View style={styles.searchFilterBar}>
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={handleSearch}
            onSearch={handleSearch}
            placeholder="Hizmet ara..."
            showSuggestions={false}
          />
        </View>
        
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={handleFilterPress}
        >
          <Ionicons name="filter" size={20} color={THEME.colors.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.mapButton}
          onPress={handleMapPress}
        >
          <Ionicons name="map" size={20} color={THEME.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Results */}
      <FlatList
        data={filteredProviders}
        renderItem={renderServiceProvider}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[THEME.colors.primary]}
            tintColor={THEME.colors.primary}
          />
        }
        ListEmptyComponent={renderEmptyState}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        onApply={handleFilterApply}
        initialFilters={filters}
        selectedLocation={selectedLocation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  searchFilterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  searchContainer: {
    flex: 1,
    marginRight: THEME.spacing[3],
  },
  filterButton: {
    padding: THEME.spacing[3],
    marginRight: THEME.spacing[2],
    borderRadius: THEME.radius.md,
    backgroundColor: THEME.colors.background,
  },
  mapButton: {
    padding: THEME.spacing[3],
    borderRadius: THEME.radius.md,
    backgroundColor: THEME.colors.background,
  },
  listContainer: {
    padding: THEME.spacing[4],
  },
  providerCard: {
    marginBottom: THEME.spacing[4],
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: THEME.spacing[12],
  },
  emptyTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text.primary,
    marginTop: THEME.spacing[4],
    marginBottom: THEME.spacing[2],
  },
  emptySubtitle: {
    fontSize: THEME.typography.sizes.md,
    color: THEME.colors.text.secondary,
    textAlign: 'center',
    marginBottom: THEME.spacing[6],
  },
  clearFiltersButton: {
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[3],
    borderRadius: THEME.radius.full,
  },
  clearFiltersText: {
    color: 'white',
    fontSize: THEME.typography.sizes.md,
    fontWeight: THEME.typography.weights.semibold,
  },
});

export default ServiceListScreen;