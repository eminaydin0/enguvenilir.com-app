import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Text,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const SearchBar = ({
  placeholder = 'Hizmet ara...',
  onSearch,
  onFilterPress,
  suggestions = [],
  onSuggestionPress,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    if (onSearch && searchText.trim()) {
      onSearch(searchText.trim());
    }
  };

  const handleSuggestionPress = (suggestion) => {
    setSearchText(suggestion);
    if (onSuggestionPress) {
      onSuggestionPress(suggestion);
    }
  };

  const popularSearches = [
    'Çilingir',
    'Elektrikçi',
    'Su tesisatçısı',
    'Temizlik',
    'Nakliye',
    'Boya badana',
  ];

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.searchContainer, isFocused && styles.searchContainerFocused]}>
        <View style={styles.searchInputContainer}>
          <Ionicons
            name="search"
            size={20}
            color={isFocused ? THEME.colors.primary : THEME.colors.gray400}
            style={styles.searchIcon}
          />
          
          <TextInput
            style={styles.searchInput}
            placeholder={placeholder}
            placeholderTextColor={THEME.colors.gray400}
            value={searchText}
            onChangeText={setSearchText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            {...props}
          />
          
          {searchText.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchText('')}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={THEME.colors.gray400}
              />
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity
          style={styles.filterButton}
          onPress={onFilterPress}
        >
          <LinearGradient
            colors={THEME.gradients.primary}
            style={styles.filterGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="options" size={20} color={THEME.colors.white} />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {isFocused && (
        <View style={styles.suggestionsContainer}>
          {suggestions.length > 0 ? (
            <ScrollView
              style={styles.suggestionsList}
              showsVerticalScrollIndicator={false}
            >
              {suggestions && suggestions.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionItem}
                  onPress={() => handleSuggestionPress(suggestion)}
                >
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={THEME.colors.gray400}
                    style={styles.suggestionIcon}
                  />
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <View style={styles.popularSearches}>
              <Text style={styles.popularTitle}>Popüler Aramalar</Text>
              <View style={styles.popularTags}>
                {popularSearches && popularSearches.map((search, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.popularTag}
                    onPress={() => handleSuggestionPress(search)}
                  >
                    <Text style={styles.popularTagText}>{search}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing[4],
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.xl,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    ...THEME.shadows.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  searchContainerFocused: {
    borderColor: THEME.colors.primary,
    ...THEME.shadows.md,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: THEME.spacing[3],
  },
  searchInput: {
    flex: 1,
    fontSize: THEME.typography.base,
    color: THEME.colors.textPrimary,
    padding: 0,
  },
  clearButton: {
    padding: THEME.spacing[1],
    marginLeft: THEME.spacing[2],
  },
  filterButton: {
    marginLeft: THEME.spacing[3],
    borderRadius: THEME.radius.lg,
    overflow: 'hidden',
  },
  filterGradient: {
    padding: THEME.spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.lg,
    marginTop: THEME.spacing[2],
    maxHeight: 200,
    ...THEME.shadows.lg,
    zIndex: 1000,
  },
  suggestionsList: {
    maxHeight: 200,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  suggestionIcon: {
    marginRight: THEME.spacing[3],
  },
  suggestionText: {
    fontSize: THEME.typography.base,
    color: THEME.colors.textPrimary,
  },
  popularSearches: {
    padding: THEME.spacing[4],
  },
  popularTitle: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.textSecondary,
    marginBottom: THEME.spacing[3],
  },
  popularTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  popularTag: {
    backgroundColor: THEME.colors.gray100,
    paddingHorizontal: THEME.spacing[3],
    paddingVertical: THEME.spacing[2],
    borderRadius: THEME.radius.full,
    marginRight: THEME.spacing[2],
    marginBottom: THEME.spacing[2],
  },
  popularTagText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
  },
});

export default SearchBar;