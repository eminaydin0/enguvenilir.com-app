import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../constants/theme';

const RatingModal = ({ visible, onClose, onSubmit, providerName }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert('Hata', 'Lütfen bir puan verin.');
      return;
    }

    onSubmit({
      rating,
      comment: comment.trim(),
      date: new Date().toISOString(),
    });

    // Reset form
    setRating(0);
    setComment('');
    onClose();
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starNumber = index + 1;
      const isActive = starNumber <= (hoveredStar || rating);
      
      return (
        <TouchableOpacity
          key={index}
          onPress={() => setRating(starNumber)}
          onPressIn={() => setHoveredStar(starNumber)}
          onPressOut={() => setHoveredStar(0)}
          style={styles.starButton}
        >
          <Ionicons
            name={isActive ? 'star' : 'star-outline'}
            size={32}
            color={isActive ? THEME.colors.warning : THEME.colors.gray300}
          />
        </TouchableOpacity>
      );
    });
  };

  const getRatingText = () => {
    switch (rating) {
      case 1:
        return 'Çok Kötü';
      case 2:
        return 'Kötü';
      case 3:
        return 'Orta';
      case 4:
        return 'İyi';
      case 5:
        return 'Mükemmel';
      default:
        return 'Puan verin';
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Değerlendirme Yap</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={THEME.colors.gray600} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Provider Info */}
            <View style={styles.providerInfo}>
              <Text style={styles.providerName}>{providerName}</Text>
              <Text style={styles.providerSubtitle}>Hizmetinizi nasıl değerlendiriyorsunuz?</Text>
            </View>

            {/* Rating Stars */}
            <View style={styles.ratingSection}>
              <View style={styles.starsContainer}>
                {renderStars()}
              </View>
              <Text style={styles.ratingText}>{getRatingText()}</Text>
            </View>

            {/* Comment Section */}
            <View style={styles.commentSection}>
              <Text style={styles.commentTitle}>Yorumunuz (İsteğe bağlı)</Text>
              <TextInput
                style={styles.commentInput}
                placeholder="Hizmet hakkında düşüncelerinizi paylaşın..."
                value={comment}
                onChangeText={setComment}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholderTextColor={THEME.colors.gray400}
              />
            </View>

            {/* Rating Guidelines */}
            <View style={styles.guidelinesSection}>
              <Text style={styles.guidelinesTitle}>Değerlendirme Kriterleri</Text>
              <View style={styles.guidelineItem}>
                <Ionicons name="star" size={16} color={THEME.colors.warning} />
                <Text style={styles.guidelineText}>Hizmet kalitesi</Text>
              </View>
              <View style={styles.guidelineItem}>
                <Ionicons name="time" size={16} color={THEME.colors.warning} />
                <Text style={styles.guidelineText}>Zamanında gelme</Text>
              </View>
              <View style={styles.guidelineItem}>
                <Ionicons name="person" size={16} color={THEME.colors.warning} />
                <Text style={styles.guidelineText}>İletişim</Text>
              </View>
              <View style={styles.guidelineItem}>
                <Ionicons name="card" size={16} color={THEME.colors.warning} />
                <Text style={styles.guidelineText}>Fiyat uygunluğu</Text>
              </View>
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>İptal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <LinearGradient
                colors={THEME.colors.gradient1}
                style={styles.submitButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.submitButtonText}>Gönder</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: THEME.colors.white,
    borderTopLeftRadius: THEME.radius.xl,
    borderTopRightRadius: THEME.radius.xl,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.gray100,
  },
  title: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.gray800,
  },
  closeButton: {
    padding: THEME.spacing[1],
  },
  content: {
    flex: 1,
    paddingHorizontal: THEME.spacing[6],
  },
  providerInfo: {
    alignItems: 'center',
    paddingVertical: THEME.spacing[6],
  },
  providerName: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[1],
  },
  providerSubtitle: {
    fontSize: THEME.typography.base,
    color: THEME.colors.gray500,
  },
  ratingSection: {
    alignItems: 'center',
    paddingVertical: THEME.spacing[6],
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: THEME.spacing[2],
  },
  starButton: {
    padding: THEME.spacing[1],
  },
  ratingText: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.gray600,
  },
  commentSection: {
    paddingVertical: THEME.spacing[6],
  },
  commentTitle: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  commentInput: {
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
    borderRadius: THEME.radius.md,
    padding: THEME.spacing[4],
    fontSize: THEME.typography.base,
    color: THEME.colors.gray800,
    minHeight: 100,
  },
  guidelinesSection: {
    paddingVertical: THEME.spacing[6],
  },
  guidelinesTitle: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray800,
    marginBottom: THEME.spacing[2],
  },
  guidelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing[1],
  },
  guidelineText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.gray600,
    marginLeft: THEME.spacing[2],
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing[6],
    paddingVertical: THEME.spacing[4],
    borderTopWidth: 1,
    borderTopColor: THEME.colors.gray100,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: THEME.spacing[4],
    marginRight: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    borderWidth: 1,
    borderColor: THEME.colors.gray300,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.gray600,
  },
  submitButton: {
    flex: 1,
    marginLeft: THEME.spacing[2],
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
  },
  submitButtonGradient: {
    paddingVertical: THEME.spacing[4],
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: THEME.typography.lg,
    fontWeight: THEME.typography.semibold,
    color: THEME.colors.white,
  },
});

export default RatingModal;
