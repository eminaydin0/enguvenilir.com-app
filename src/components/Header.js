import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const Header = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  variant = 'primary',
  showBackButton = false,
  onBackPress,
  style,
  titleStyle,
  ...props
}) => {
  const getGradientColors = () => {
    switch (variant) {
      case 'primary':
        return THEME.gradients.primary;
      case 'secondary':
        return THEME.gradients.secondary;
      case 'accent':
        return THEME.gradients.accent;
      case 'success':
        return THEME.gradients.success;
      case 'warning':
        return THEME.gradients.warning;
      case 'error':
        return THEME.gradients.error;
      default:
        return THEME.gradients.primary;
    }
  };

  const renderLeftContent = () => {
    if (showBackButton) {
      return (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBackPress}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={THEME.colors.white} />
        </TouchableOpacity>
      );
    }

    if (leftIcon) {
      return (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onLeftPress}
          activeOpacity={0.7}
        >
          <Ionicons name={leftIcon} size={24} color={THEME.colors.white} />
        </TouchableOpacity>
      );
    }

    return <View style={styles.iconButton} />;
  };

  const renderRightContent = () => {
    if (rightIcon) {
      return (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onRightPress}
          activeOpacity={0.7}
        >
          <Ionicons name={rightIcon} size={24} color={THEME.colors.white} />
        </TouchableOpacity>
      );
    }

    return <View style={styles.iconButton} />;
  };

  return (
    <View style={[styles.container, style]} {...props}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient
        colors={getGradientColors()}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            {renderLeftContent()}
            
            <View style={styles.titleContainer}>
              <Text style={[styles.title, titleStyle]} numberOfLines={1}>
                {title}
              </Text>
              {subtitle && (
                <Text style={styles.subtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              )}
            </View>
            
            {renderRightContent()}
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...THEME.shadows.md,
  },
  gradient: {
    paddingTop: StatusBar.currentHeight || 0,
  },
  safeArea: {
    paddingBottom: THEME.spacing[4],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    minHeight: 56,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: THEME.radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
  },
  title: {
    fontSize: THEME.typography.xl,
    fontWeight: THEME.typography.bold,
    color: THEME.colors.white,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: THEME.spacing[1],
  },
});

export default Header;
