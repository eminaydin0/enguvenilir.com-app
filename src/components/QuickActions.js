import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const { width } = Dimensions.get('window');

const QuickActions = ({ onActionPress }) => {
  const actions = [
    {
      id: 'emergency',
      title: 'Acil Durum',
      subtitle: '7/24 Acil Hizmet',
      icon: 'call',
      gradient: THEME.gradients.error,
      iconColor: THEME.colors.white,
    },
    {
      id: 'favorites',
      title: 'Favorilerim',
      subtitle: 'Kayıtlı Hizmetler',
      icon: 'heart',
      gradient: THEME.gradients.rose,
      iconColor: THEME.colors.white,
    },
    {
      id: 'recent',
      title: 'Son Aramalar',
      subtitle: 'Geçmiş Aramalar',
      icon: 'time',
      gradient: THEME.gradients.ocean,
      iconColor: THEME.colors.white,
    },
    {
      id: 'nearby',
      title: 'Yakınımdakiler',
      subtitle: 'Konum Bazlı',
      icon: 'location',
      gradient: THEME.gradients.forest,
      iconColor: THEME.colors.white,
    },
  ];

  const renderAction = (action) => (
    <TouchableOpacity
      key={action.id}
      style={styles.actionContainer}
      onPress={() => onActionPress(action.id)}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={action.gradient}
        style={styles.actionGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.actionContent}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={action.icon}
              size={28}
              color={action.iconColor}
            />
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.actionTitle} numberOfLines={1}>
              {action.title}
            </Text>
            <Text style={styles.actionSubtitle} numberOfLines={1}>
              {action.subtitle}
            </Text>
          </View>
          
          <View style={styles.arrowContainer}>
            <Ionicons
              name="chevron-forward"
              size={16}
              color="rgba(255, 255, 255, 0.8)"
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Tümü</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.actionsGrid}>
        {actions && actions.map(renderAction)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing[6],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing[4],
    paddingHorizontal: THEME.spacing[4],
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
  actionsGrid: {
    flexDirection: 'column',
    paddingHorizontal: THEME.spacing[4],
  },
  actionContainer: {
    width: '100%',
    height: 80,
    marginBottom: THEME.spacing[3],
    borderRadius: THEME.radius.xl,
    overflow: 'hidden',
    ...THEME.shadows.lg,
  },
  actionGradient: {
    flex: 1,
    padding: THEME.spacing[4],
    justifyContent: 'space-between',
  },
  actionContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 48,
    height: 48,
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
  actionTitle: {
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
    marginBottom: THEME.spacing[1],
  },
  actionSubtitle: {
    fontSize: THEME.typography.xs,
    fontWeight: THEME.typography.medium,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  arrowContainer: {
    position: 'absolute',
    top: THEME.spacing[4],
    right: THEME.spacing[4],
    width: 28,
    height: 28,
    borderRadius: THEME.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default QuickActions;