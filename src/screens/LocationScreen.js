import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  TextInput,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { TURKISH_CITIES } from '../constants/cities';
import { THEME } from '../constants/theme';
import { useApp } from '../context/AppContext';

const LocationScreen = ({ navigation, route }) => {
  const { selectedLocation, setLocation } = useApp();
  const [searchText, setSearchText] = useState('');
  const [filteredCities, setFilteredCities] = useState(TURKISH_CITIES);
  const [selectedRegion, setSelectedRegion] = useState(null);

  const regions = [
    'Marmara',
    'Ege',
    'Akdeniz',
    'İç Anadolu',
    'Karadeniz',
    'Doğu Anadolu',
    'Güneydoğu Anadolu'
  ];

  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === '') {
      setFilteredCities(TURKISH_CITIES);
    } else {
      const filtered = TURKISH_CITIES.filter(city =>
        city.name.toLowerCase().includes(text.toLowerCase()) ||
        city.region.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  };

  const handleCitySelect = (city) => {
    setLocation({
      city: city.name,
      cityId: city.id,
      district: city.districts[0] || 'Merkez'
    });
    navigation.goBack();
  };

  const handleRegionFilter = (region) => {
    if (selectedRegion === region) {
      setSelectedRegion(null);
      setFilteredCities(TURKISH_CITIES);
    } else {
      setSelectedRegion(region);
      const filtered = TURKISH_CITIES.filter(city => city.region === region);
      setFilteredCities(filtered);
    }
  };

  const renderCityItem = ({ item }) => (
    <TouchableOpacity
      style={styles.cityItem}
      onPress={() => handleCitySelect(item)}
    >
      <View style={styles.cityInfo}>
        <Text style={styles.cityName}>{item.name}</Text>
        <Text style={styles.cityRegion}>{item.region}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#7f8c8d" />
    </TouchableOpacity>
  );

  const renderRegionFilter = (region) => (
    <TouchableOpacity
      key={region}
      style={[
        styles.regionFilter,
        selectedRegion === region && styles.selectedRegionFilter
      ]}
      onPress={() => handleRegionFilter(region)}
    >
      <Text style={[
        styles.regionFilterText,
        selectedRegion === region && styles.selectedRegionFilterText
      ]}>
        {region}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.colors.primary} />
      
      {/* Modern Header with Gradient */}
      <LinearGradient
        colors={THEME.colors.gradient1}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={THEME.colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Şehir Seçin</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Modern Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={THEME.colors.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Şehir ara..."
            value={searchText}
            onChangeText={handleSearch}
            placeholderTextColor={THEME.colors.gray400}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color={THEME.colors.gray400} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Popular Cities */}
      <View style={styles.popularCitiesContainer}>
        <Text style={styles.popularCitiesTitle}>Popüler Şehirler</Text>
        <View style={styles.popularCities}>
          {['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Kayseri'].map((cityName) => {
            const city = TURKISH_CITIES.find(c => c.name === cityName);
            if (!city) return null;
            
            return (
              <TouchableOpacity
                key={city.id}
                style={styles.popularCityItem}
                onPress={() => handleCitySelect(city)}
              >
                <LinearGradient
                  colors={THEME.colors.gradient2}
                  style={styles.popularCityGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.popularCityText}>{city.name}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Region Filters */}
      <View style={styles.regionFiltersContainer}>
        <Text style={styles.regionFiltersTitle}>Bölgeye Göre Filtrele</Text>
        <View style={styles.regionFilters}>
          {regions && regions.map(renderRegionFilter)}
        </View>
      </View>

      {/* Cities List */}
      <View style={styles.citiesContainer}>
        <Text style={styles.citiesTitle}>
          {selectedRegion ? `${selectedRegion} Bölgesi` : 'Tüm Şehirler'} 
          ({filteredCities.length})
        </Text>
        <FlatList
          data={filteredCities}
          renderItem={renderCityItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.citiesList}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.gray50,
  },
  headerGradient: {
    paddingTop: StatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
  },
  backButton: {
    padding: THEME.spacing[1],
  },
  headerTitle: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
  },
  placeholder: {
    width: 32,
  },
  searchContainer: {
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
    backgroundColor: THEME.colors.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.gray100,
    borderRadius: THEME.radius.xl,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: THEME.typography.base,
    color: THEME.colors.gray800,
    marginLeft: THEME.spacing[2],
  },
  popularCitiesContainer: {
    paddingHorizontal: THEME.spacing[6],
    paddingBottom: THEME.spacing[4],
    backgroundColor: THEME.colors.white,
    marginBottom: THEME.spacing[2],
  },
  popularCitiesTitle: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  popularCities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  popularCityItem: {
    marginRight: THEME.spacing[2],
    marginBottom: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
    ...THEME.shadows.sm,
  },
  popularCityGradient: {
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
  },
  popularCityText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.white,
    fontWeight: THEME.typography.semibold,
  },
  regionFiltersContainer: {
    paddingHorizontal: THEME.spacing[6],
    paddingBottom: THEME.spacing[4],
    backgroundColor: THEME.colors.white,
    marginBottom: THEME.spacing[2],
  },
  regionFiltersTitle: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  regionFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  regionFilter: {
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    marginRight: THEME.spacing[2],
    marginBottom: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    backgroundColor: THEME.colors.gray100,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
  },
  selectedRegionFilter: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  regionFilterText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray700,
    fontWeight: THEME.typography.medium,
  },
  selectedRegionFilterText: {
    color: THEME.colors.white,
  },
  citiesContainer: {
    flex: 1,
    paddingHorizontal: THEME.spacing[6],
    backgroundColor: THEME.colors.white,
  },
  citiesTitle: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[4],
    paddingTop: THEME.spacing[4],
  },
  citiesList: {
    paddingBottom: THEME.spacing[8],
  },
  cityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing[4],
    paddingHorizontal: THEME.spacing[4],
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.lg,
    marginBottom: THEME.spacing[2],
    ...THEME.shadows.sm,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[1],
  },
  cityRegion: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray500,
  },
});

export default LocationScreen;
