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

const ServiceProviderCard = ({ provider, onPress, style }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons
          key={i}
          name="star"
          size={14}
          color={THEME.colors.warning}
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons
          key="half"
          name="star-half"
          size={14}
          color={THEME.colors.warning}
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons
          key={`empty-${i}`}
          name="star-outline"
          size={14}
          color={THEME.colors.gray300}
        />
      );
    }

    return stars;
  };

  const getStatusColor = () => {
    if (provider.isAvailable) {
      return THEME.colors.success;
    }
    return THEME.colors.gray400;
  };

  const getStatusText = () => {
    if (provider.isAvailable) {
      return 'Müsait';
    }
    return 'Meşgul';
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: provider.images?.[0] || 'https://via.placeholder.com/300x200' }}
          style={styles.image}
          resizeMode="cover"
        />
        
        <View style={styles.imageOverlay}>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
          </View>
          
          {provider.isVerified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={20} color={THEME.colors.white} />
            </View>
          )}
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {provider.name}
            </Text>
            <Text style={styles.category} numberOfLines={1}>
              {provider.category}
            </Text>
          </View>
          
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons
              name="heart-outline"
              size={20}
              color={THEME.colors.gray400}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {renderStars(provider.rating)}
          </View>
          <Text style={styles.ratingText}>
            {provider.rating} ({provider.reviewCount})
          </Text>
        </View>

        <View style={styles.locationContainer}>
          <Ionicons
            name="location-outline"
            size={16}
            color={THEME.colors.gray500}
          />
          <Text style={styles.location} numberOfLines={1}>
            {provider.district}, {provider.city}
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Başlangıç</Text>
            <Text style={styles.price}>{provider.priceRange}</Text>
          </View>
          
          <View style={styles.distanceContainer}>
            <Ionicons
              name="navigate-outline"
              size={16}
              color={THEME.colors.primary}
            />
            <Text style={styles.distance}>{provider.distance} km</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.radius.xl,
    marginBottom: THEME.spacing[4],
    overflow: 'hidden',
    ...THEME.shadows.lg,
  },
  imageContainer: {
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    padding: THEME.spacing[4],
    justifyContent: 'space-between',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: THEME.spacing[3],
    paddingVertical: THEME.spacing[2],
    borderRadius: THEME.radius.full,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: THEME.radius.full,
    marginRight: THEME.spacing[2],
  },
  statusText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.semibold,
  },
  verifiedBadge: {
    alignSelf: 'flex-end',
    backgroundColor: THEME.colors.success,
    borderRadius: THEME.radius.full,
    padding: THEME.spacing[2],
    ...THEME.shadows.sm,
  },
  content: {
    padding: THEME.spacing[4],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing[3],
  },
  titleContainer: {
    flex: 1,
    marginRight: THEME.spacing[3],
  },
  title: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.textPrimary,
    marginBottom: THEME.spacing[1],
  },
  category: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.textSecondary,
  },
  favoriteButton: {
    padding: THEME.spacing[2],
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing[3],
  },
  stars: {
    flexDirection: 'row',
    marginRight: THEME.spacing[2],
  },
  ratingText: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.textSecondary,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing[4],
  },
  location: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
    marginLeft: THEME.spacing[2],
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: THEME.typography.xs,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.textTertiary,
    marginBottom: THEME.spacing[1],
  },
  price: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.primary,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.gray50,
    paddingHorizontal: THEME.spacing[3],
    paddingVertical: THEME.spacing[2],
    borderRadius: THEME.radius.full,
  },
  distance: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.primary,
    marginLeft: THEME.spacing[1],
  },
});

export default ServiceProviderCard;