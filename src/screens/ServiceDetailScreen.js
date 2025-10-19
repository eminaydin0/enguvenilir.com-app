import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Linking,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useApp } from '../context/AppContext';
import { THEME } from '../constants/theme';

import Header from '../components/Header';
import Button from '../components/Button';
import Card from '../components/Card';
import RatingModal from '../components/RatingModal';
import BookingModal from '../components/BookingModal';
import NotificationToast from '../components/NotificationToast';
import OfflineNotice from '../components/OfflineNotice';

const ServiceDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { addFavorite, removeFavorite, favorites } = useApp();
  
  const { provider } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);
  const [isRatingModalVisible, setIsRatingModalVisible] = useState(false);
  const [isBookingModalVisible, setIsBookingModalVisible] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  useEffect(() => {
    if (favorites && Array.isArray(favorites)) {
      setIsFavorite(favorites.some(fav => fav.id === provider.id));
    }
  }, [favorites, provider.id]);

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      removeFavorite(provider.id);
      setIsFavorite(false);
      showToast('Favorilerden kaldırıldı');
    } else {
      addFavorite(provider);
      setIsFavorite(true);
      showToast('Favorilere eklendi');
    }
  };

  const handleCall = () => {
    Linking.openURL(`tel:${provider.phone}`);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${provider.name} - ${provider.category} hizmeti. ${provider.address}`,
        title: provider.name,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleBookService = () => {
    setIsBookingModalVisible(true);
  };

  const handleRateService = () => {
    setIsRatingModalVisible(true);
  };

  const showToast = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={16} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#FFD700" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={16} color="#FFD700" />
      );
    }

    return stars;
  };

  const renderServices = () => {
    if (!provider.services || !Array.isArray(provider.services)) {
      return null;
    }

    return provider.services.map((service, index) => (
      <View key={index} style={styles.serviceItem}>
        <Ionicons name="checkmark-circle" size={16} color={THEME.colors.success} />
        <Text style={styles.serviceText}>{service}</Text>
      </View>
    ));
  };

  const renderReviews = () => {
    if (!provider.reviews || !Array.isArray(provider.reviews)) {
      return null;
    }

    return provider.reviews.slice(0, 3).map((review, index) => (
      <View key={index} style={styles.reviewItem}>
        <View style={styles.reviewHeader}>
          <Text style={styles.reviewerName}>{review.name}</Text>
          <View style={styles.reviewRating}>
            {renderStars(review.rating)}
          </View>
        </View>
        <Text style={styles.reviewText}>{review.comment}</Text>
        <Text style={styles.reviewDate}>{review.date}</Text>
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <OfflineNotice />
      
      <Header
        title={provider.name}
        subtitle={provider.category}
        onBackPress={() => navigation.goBack()}
        showNotifications={false}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Provider Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: provider.image }} style={styles.providerImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.imageGradient}
          />
          
          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleFavoriteToggle}
            >
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={24} 
                color={isFavorite ? "#FF6B6B" : "white"} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleShare}
            >
              <Ionicons name="share-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Provider Info */}
        <View style={styles.contentContainer}>
          <Card style={styles.infoCard}>
            <View style={styles.ratingContainer}>
              <View style={styles.rating}>
                {renderStars(provider.rating)}
                <Text style={styles.ratingText}>{provider.rating}</Text>
                <Text style={styles.ratingCount}>({provider.reviewCount} değerlendirme)</Text>
              </View>
              
              <View style={styles.statusContainer}>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: provider.isAvailable ? THEME.colors.success : THEME.colors.error }
                ]}>
                  <Text style={styles.statusText}>
                    {provider.isAvailable ? 'Müsait' : 'Meşgul'}
                  </Text>
                </View>
                
                {provider.isVerified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="checkmark-circle" size={16} color={THEME.colors.success} />
                    <Text style={styles.verifiedText}>Doğrulanmış</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Ionicons name="location-outline" size={20} color={THEME.colors.text.secondary} />
                <Text style={styles.contactText}>{provider.address}</Text>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="call-outline" size={20} color={THEME.colors.text.secondary} />
                <Text style={styles.contactText}>{provider.phone}</Text>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="time-outline" size={20} color={THEME.colors.text.secondary} />
                <Text style={styles.contactText}>{provider.workingHours}</Text>
              </View>
            </View>
          </Card>

          {/* Services */}
          <Card style={styles.servicesCard}>
            <Text style={styles.cardTitle}>Sunulan Hizmetler</Text>
            {renderServices()}
          </Card>

          {/* Reviews */}
          <Card style={styles.reviewsCard}>
            <View style={styles.reviewsHeader}>
              <Text style={styles.cardTitle}>Değerlendirmeler</Text>
              <TouchableOpacity onPress={handleRateService}>
                <Text style={styles.rateButton}>Değerlendir</Text>
              </TouchableOpacity>
            </View>
            {renderReviews()}
          </Card>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <Button
          title="Ara"
          onPress={handleCall}
          style={[styles.actionButton, styles.callButton]}
          icon="call"
        />
        <Button
          title="Randevu Al"
          onPress={handleBookService}
          style={[styles.actionButton, styles.bookButton]}
          icon="calendar"
        />
      </View>

      {/* Modals */}
      <RatingModal
        visible={isRatingModalVisible}
        onClose={() => setIsRatingModalVisible(false)}
        provider={provider}
        onRatingSubmit={(rating) => {
          setIsRatingModalVisible(false);
          showToast('Değerlendirmeniz kaydedildi');
        }}
      />

      <BookingModal
        visible={isBookingModalVisible}
        onClose={() => setIsBookingModalVisible(false)}
        provider={provider}
        onBookingSubmit={(booking) => {
          setIsBookingModalVisible(false);
          showToast('Randevunuz alındı');
        }}
      />

      {/* Notification Toast */}
      <NotificationToast
        visible={showNotification}
        message={notificationMessage}
        type="success"
      />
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
  imageContainer: {
    height: 250,
    position: 'relative',
  },
  providerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  actionButtons: {
    position: 'absolute',
    top: THEME.spacing[4],
    right: THEME.spacing[4],
    flexDirection: 'row',
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: THEME.spacing[2],
  },
  contentContainer: {
    padding: THEME.spacing[4],
    marginTop: -THEME.spacing[6],
  },
  infoCard: {
    marginBottom: THEME.spacing[4],
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[4],
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.bold,
    color: THEME.colors.text.primary,
    marginLeft: THEME.spacing[2],
  },
  ratingCount: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.text.secondary,
    marginLeft: THEME.spacing[2],
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: THEME.spacing[3],
    paddingVertical: THEME.spacing[1],
    borderRadius: THEME.radius.full,
    marginBottom: THEME.spacing[1],
  },
  statusText: {
    color: 'white',
    fontSize: THEME.typography.sizes.sm,
    fontWeight: THEME.typography.weights.semibold,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.success,
    marginLeft: THEME.spacing[1],
  },
  contactInfo: {
    gap: THEME.spacing[3],
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactText: {
    fontSize: THEME.typography.sizes.md,
    color: THEME.colors.text.primary,
    marginLeft: THEME.spacing[3],
    flex: 1,
  },
  servicesCard: {
    marginBottom: THEME.spacing[4],
  },
  reviewsCard: {
    marginBottom: THEME.spacing[4],
  },
  cardTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing[4],
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing[2],
  },
  serviceText: {
    fontSize: THEME.typography.sizes.md,
    color: THEME.colors.text.primary,
    marginLeft: THEME.spacing[2],
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[4],
  },
  rateButton: {
    fontSize: THEME.typography.sizes.md,
    color: THEME.colors.primary,
    fontWeight: THEME.typography.weights.semibold,
  },
  reviewItem: {
    marginBottom: THEME.spacing[4],
    paddingBottom: THEME.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[2],
  },
  reviewerName: {
    fontSize: THEME.typography.sizes.md,
    fontWeight: THEME.typography.weights.semibold,
    color: THEME.colors.text.primary,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewText: {
    fontSize: THEME.typography.sizes.md,
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing[1],
  },
  reviewDate: {
    fontSize: THEME.typography.sizes.sm,
    color: THEME.colors.text.secondary,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: THEME.spacing[4],
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    gap: THEME.spacing[3],
  },
  callButton: {
    flex: 1,
    backgroundColor: THEME.colors.success,
  },
  bookButton: {
    flex: 2,
    backgroundColor: THEME.colors.primary,
  },
});

export default ServiceDetailScreen;