import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const { width } = Dimensions.get('window');

const ServiceCategoryCard = ({ category, onPress, style }) => {
  const getCategoryIcon = (categoryName) => {
    const iconMap = {
      'Çilingir': 'key',
      'Elektrikçi': 'flash',
      'Su Tesisatçısı': 'water',
      'Temizlik': 'sparkles',
      'Nakliye': 'car',
      'Boya Badana': 'brush',
      'Klima': 'snow',
      'Asansör': 'arrow-up-down',
      'Güvenlik': 'shield-checkmark',
      'IT': 'laptop',
    };
    return iconMap[categoryName] || 'construct';
  };

  const getCategoryGradient = (categoryName) => {
    const gradientMap = {
      'Çilingir': THEME.gradients.error,
      'Elektrikçi': THEME.gradients.primary,
      'Su Tesisatçısı': THEME.gradients.ocean,
      'Temizlik': THEME.gradients.success,
      'Nakliye': THEME.gradients.secondary,
      'Boya Badana': THEME.gradients.warning,
      'Klima': THEME.gradients.rose,
      'Asansör': THEME.gradients.gray,
      'Güvenlik': THEME.gradients.dark,
      'IT': THEME.gradients.lavender,
    };
    return gradientMap[categoryName] || THEME.gradients.primary;
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={getCategoryGradient(category.name)}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={getCategoryIcon(category.name)}
              size={32}
              color={THEME.colors.white}
            />
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {category.name}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {category.providerCount || 0} sağlayıcı
            </Text>
          </View>
          
          <View style={styles.arrowContainer}>
            <Ionicons
              name="chevron-forward"
              size={20}
              color="rgba(255, 255, 255, 0.8)"
            />
          </View>
        </View>
        
        {category.image && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: category.image }}
              style={styles.backgroundImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay} />
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 120,
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
    marginBottom: THEME.spacing[4],
    ...THEME.shadows.lg,
  },
  gradient: {
    flex: 1,
    padding: THEME.spacing[4],
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: THEME.radius.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing[3],
  },
  textContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
    marginBottom: THEME.spacing[1],
    lineHeight: 22,
  },
  subtitle: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  arrowContainer: {
    position: 'absolute',
    top: THEME.spacing[4],
    right: THEME.spacing[4],
    width: 32,
    height: 32,
    borderRadius: THEME.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
});

export default ServiceCategoryCard;