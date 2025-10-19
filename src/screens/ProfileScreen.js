import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_USER_PROFILE, getServiceProviderById } from '../data/mockData';
import { THEME } from '../constants/theme';
import { useApp } from '../context/AppContext';

const ProfileScreen = ({ navigation }) => {
  const { favorites: userFavorites, recentSearches, removeFavorite } = useApp();
  const [userProfile, setUserProfile] = useState(MOCK_USER_PROFILE);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (userFavorites && Array.isArray(userFavorites)) {
      const favoriteProviders = userFavorites.map(id => getServiceProviderById(id)).filter(Boolean);
      setFavorites(favoriteProviders);
    }
  }, [userFavorites]);

  const handleFavoritePress = (provider) => {
    navigation.navigate('ServiceDetail', { providerId: provider.id });
  };

  const handleRemoveFavorite = (providerId) => {
    removeFavorite(providerId);
  };

  const handleRecentSearchPress = (search) => {
    navigation.navigate('ServiceList', {
      searchQuery: search,
      cityId: userProfile.cityId,
      cityName: userProfile.city
    });
  };

  const menuItems = [
    {
      id: 'edit',
      title: 'Profili Düzenle',
      icon: 'person-outline',
      onPress: () => Alert.alert('Profil Düzenle', 'Profil düzenleme sayfası'),
    },
    {
      id: 'settings',
      title: 'Ayarlar',
      icon: 'settings-outline',
      onPress: () => Alert.alert('Ayarlar', 'Ayarlar sayfası'),
    },
    {
      id: 'notifications',
      title: 'Bildirimler',
      icon: 'notifications-outline',
      onPress: () => Alert.alert('Bildirimler', 'Bildirim ayarları'),
    },
    {
      id: 'help',
      title: 'Yardım & Destek',
      icon: 'help-circle-outline',
      onPress: () => Alert.alert('Yardım', 'Yardım sayfası'),
    },
    {
      id: 'about',
      title: 'Hakkında',
      icon: 'information-circle-outline',
      onPress: () => Alert.alert('Hakkında', 'Uygulama bilgileri'),
    },
  ];

  const renderProfileHeader = () => (
    <Card variant="gradient" style={styles.profileCard}>
      <View style={styles.profileContent}>
          <View style={styles.avatarContainer}>
          <Image
            source={{ uri: userProfile.avatar }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color={THEME.colors.white} />
          </TouchableOpacity>
          </View>
        
        <View style={styles.profileInfo}>
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userEmail}>{userProfile.email}</Text>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color="rgba(255,255,255,0.8)" />
          <Text style={styles.userLocation}>
              {userProfile.district}, {userProfile.city}
          </Text>
          </View>
        </View>
      </View>
    </Card>
  );

  const renderStats = () => (
        <View style={styles.statsContainer}>
      <Card style={styles.statCard}>
        <View style={styles.statContent}>
          <Ionicons name="heart" size={24} color={THEME.colors.error} />
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favori</Text>
          </View>
      </Card>
      
      <Card style={styles.statCard}>
        <View style={styles.statContent}>
          <Ionicons name="time" size={24} color={THEME.colors.primary} />
          <Text style={styles.statNumber}>{recentSearches.length}</Text>
            <Text style={styles.statLabel}>Arama</Text>
          </View>
      </Card>
      
      <Card style={styles.statCard}>
        <View style={styles.statContent}>
          <Ionicons name="star" size={24} color={THEME.colors.warning} />
          <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Değerlendirme</Text>
        </View>
      </Card>
    </View>
  );

  const renderFavorites = () => (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Favori Hizmetler</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <Text style={styles.seeAllText}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          
          {favorites.length > 0 ? (
            <View style={styles.favoritesList}>
              {favorites && favorites.map((item) => (
            <Card key={item.id} style={styles.favoriteItem}>
              <TouchableOpacity
                style={styles.favoriteContent}
                onPress={() => handleFavoritePress(item)}
              >
                <Image
                  source={{ uri: item.images?.[0] }}
                  style={styles.favoriteImage}
                />
                <View style={styles.favoriteInfo}>
                  <Text style={styles.favoriteName}>{item.name}</Text>
                  <Text style={styles.favoriteCategory}>{item.category}</Text>
                  <Text style={styles.favoriteLocation}>
                    {item.district}, {item.city}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemoveFavorite(item.id)}
                >
                  <Ionicons name="close-circle" size={24} color={THEME.colors.error} />
                </TouchableOpacity>
              </TouchableOpacity>
            </Card>
              ))}
            </View>
          ) : (
        <Card style={styles.emptyState}>
          <Ionicons name="heart-outline" size={48} color={THEME.colors.gray400} />
          <Text style={styles.emptyTitle}>Henüz favori hizmetiniz yok</Text>
          <Text style={styles.emptySubtitle}>
                Beğendiğiniz hizmet sağlayıcılarını favorilere ekleyin
              </Text>
          <Button
            title="Hizmet Ara"
            onPress={() => navigation.navigate('Home')}
            style={styles.emptyButton}
          />
        </Card>
          )}
        </View>
  );

  const renderRecentSearches = () => (
        <View style={styles.section}>
      <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Son Aramalar</Text>
        <TouchableOpacity onPress={() => setFavorites([])}>
          <Text style={styles.seeAllText}>Temizle</Text>
        </TouchableOpacity>
      </View>
      
      {recentSearches && recentSearches.length > 0 ? (
          <View style={styles.recentSearches}>
          {recentSearches && recentSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                style={styles.searchItem}
              onPress={() => handleRecentSearchPress(search)}
              >
              <Ionicons name="time-outline" size={16} color={THEME.colors.gray500} />
                <Text style={styles.searchText}>{search}</Text>
              <Ionicons name="chevron-forward" size={16} color={THEME.colors.gray400} />
              </TouchableOpacity>
            ))}
          </View>
      ) : (
        <Card style={styles.emptyState}>
          <Ionicons name="search-outline" size={48} color={THEME.colors.gray400} />
          <Text style={styles.emptyTitle}>Henüz arama yapılmamış</Text>
          <Text style={styles.emptySubtitle}>
            Hizmet aramaya başlayın
          </Text>
        </Card>
      )}
        </View>
  );

  const renderMenuItems = () => (
        <View style={styles.section}>
      <Text style={styles.sectionTitle}>Hesap</Text>
      <Card style={styles.menuCard}>
        {menuItems && menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
            style={[
              styles.menuItem,
              index === menuItems.length - 1 && styles.lastMenuItem
            ]}
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon} size={20} color={THEME.colors.primary} />
              </View>
              <Text style={styles.menuItemText}>{item.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={THEME.colors.gray400} />
            </TouchableOpacity>
          ))}
      </Card>
        </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <Header
        title="Profil"
        subtitle="Hesap bilgileriniz"
        rightIcon="settings-outline"
        onRightPress={() => Alert.alert('Ayarlar', 'Ayarlar sayfası')}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        {renderProfileHeader()}

        {/* Stats */}
        {renderStats()}

        {/* Favorites */}
        {renderFavorites()}

        {/* Recent Searches */}
        {renderRecentSearches()}

        {/* Menu Items */}
        {renderMenuItems()}

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Button
            title="Çıkış Yap"
            variant="outline"
            onPress={() => Alert.alert('Çıkış', 'Çıkış yapmak istediğinizden emin misiniz?')}
            style={styles.logoutButton}
            textStyle={styles.logoutButtonText}
          />
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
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
  scrollContent: {
    paddingBottom: THEME.spacing[6],
  },
  profileCard: {
    margin: THEME.spacing[4],
    marginTop: THEME.spacing[6],
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: THEME.spacing[4],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: THEME.radius.full,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: THEME.radius.full,
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: THEME.colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
    marginBottom: THEME.spacing[1],
  },
  userEmail: {
    fontSize: THEME.typography.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: THEME.spacing[2],
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userLocation: {
    fontSize: THEME.typography.sm,
    color: 'rgba(255,255,255,0.8)',
    marginLeft: THEME.spacing[1],
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing[4],
    marginBottom: THEME.spacing[6],
  },
  statCard: {
    flex: 1,
    marginHorizontal: THEME.spacing[1],
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: THEME.spacing[4],
  },
  statNumber: {
    fontSize: THEME.typography['2xl'],
    fontWeight: THEME.typography.bold,
    color: THEME.colors.textPrimary,
    marginTop: THEME.spacing[2],
  },
  statLabel: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
    marginTop: THEME.spacing[1],
  },
  section: {
    marginBottom: THEME.spacing[6],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
    marginBottom: THEME.spacing[4],
  },
  sectionTitle: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.textPrimary,
  },
  seeAllText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.primary,
  },
  favoritesList: {
    paddingHorizontal: THEME.spacing[4],
  },
  favoriteItem: {
    marginBottom: THEME.spacing[3],
  },
  favoriteContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteImage: {
    width: 60,
    height: 60,
    borderRadius: THEME.radius.lg,
    marginRight: THEME.spacing[3],
  },
  favoriteInfo: {
    flex: 1,
  },
  favoriteName: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.textPrimary,
    marginBottom: THEME.spacing[1],
  },
  favoriteCategory: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
    marginBottom: THEME.spacing[1],
  },
  favoriteLocation: {
    fontSize: THEME.typography.xs,
    color: THEME.colors.textTertiary,
  },
  removeButton: {
    padding: THEME.spacing[2],
  },
  recentSearches: {
    paddingHorizontal: THEME.spacing[4],
  },
  searchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: THEME.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  searchText: {
    flex: 1,
    fontSize: THEME.typography.base,
    color: THEME.colors.textPrimary,
    marginLeft: THEME.spacing[3],
  },
  menuCard: {
    marginHorizontal: THEME.spacing[4],
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: THEME.radius.lg,
    backgroundColor: THEME.colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing[3],
  },
  menuItemText: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.textPrimary,
  },
  emptyState: {
    marginHorizontal: THEME.spacing[4],
    alignItems: 'center',
    paddingVertical: THEME.spacing[8],
  },
  emptyTitle: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.textPrimary,
    marginTop: THEME.spacing[4],
    marginBottom: THEME.spacing[2],
  },
  emptySubtitle: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    marginBottom: THEME.spacing[4],
  },
  emptyButton: {
    marginTop: THEME.spacing[2],
  },
  logoutSection: {
    paddingHorizontal: THEME.spacing[4],
    marginTop: THEME.spacing[4],
  },
  logoutButton: {
    borderColor: THEME.colors.error,
  },
  logoutButtonText: {
    color: THEME.colors.error,
  },
  bottomSpacing: {
    height: THEME.spacing[8],
  },
});

export default ProfileScreen;