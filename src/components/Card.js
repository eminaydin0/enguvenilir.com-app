import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../constants/theme';

const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  margin = 'none',
  shadow = 'sm',
  borderRadius = 'lg',
  onPress,
  style,
  ...props
}) => {
  const getCardStyle = () => {
    const baseStyle = [styles.card];
    
    // Padding
    if (padding === 'none') baseStyle.push(styles.paddingNone);
    else if (padding === 'sm') baseStyle.push(styles.paddingSm);
    else if (padding === 'md') baseStyle.push(styles.paddingMd);
    else if (padding === 'lg') baseStyle.push(styles.paddingLg);
    else if (padding === 'xl') baseStyle.push(styles.paddingXl);
    
    // Margin
    if (margin === 'sm') baseStyle.push(styles.marginSm);
    else if (margin === 'md') baseStyle.push(styles.marginMd);
    else if (margin === 'lg') baseStyle.push(styles.marginLg);
    else if (margin === 'xl') baseStyle.push(styles.marginXl);
    
    // Border Radius
    if (borderRadius === 'sm') baseStyle.push(styles.radiusSm);
    else if (borderRadius === 'md') baseStyle.push(styles.radiusMd);
    else if (borderRadius === 'lg') baseStyle.push(styles.radiusLg);
    else if (borderRadius === 'xl') baseStyle.push(styles.radiusXl);
    else if (borderRadius === '2xl') baseStyle.push(styles.radius2xl);
    
    // Shadow
    if (shadow === 'none') baseStyle.push(styles.shadowNone);
    else if (shadow === 'sm') baseStyle.push(styles.shadowSm);
    else if (shadow === 'md') baseStyle.push(styles.shadowMd);
    else if (shadow === 'lg') baseStyle.push(styles.shadowLg);
    else if (shadow === 'xl') baseStyle.push(styles.shadowXl);
    
    return [...baseStyle, style];
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'elevated':
        return styles.elevated;
      case 'outlined':
        return styles.outlined;
      case 'filled':
        return styles.filled;
      case 'gradient':
        return styles.gradient;
      default:
        return styles.default;
    }
  };

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={!onPress}
        style={[getCardStyle(), getVariantStyle()]}
        activeOpacity={onPress ? 0.95 : 1}
        {...props}
      >
        <LinearGradient
          colors={THEME.gradients.primary}
          style={styles.gradientContent}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {children}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[getCardStyle(), getVariantStyle()]}
        activeOpacity={0.95}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[getCardStyle(), getVariantStyle()]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.white,
  },
  
  // Variants
  default: {
    backgroundColor: THEME.colors.white,
  },
  elevated: {
    backgroundColor: THEME.colors.white,
    borderWidth: 0,
  },
  outlined: {
    backgroundColor: THEME.colors.white,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  filled: {
    backgroundColor: THEME.colors.gray50,
    borderWidth: 0,
  },
  gradient: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  gradientContent: {
    borderRadius: THEME.radius.lg,
    padding: THEME.spacing[4],
  },
  
  // Padding
  paddingNone: {
    padding: 0,
  },
  paddingSm: {
    padding: THEME.spacing[3],
  },
  paddingMd: {
    padding: THEME.spacing[4],
  },
  paddingLg: {
    padding: THEME.spacing[6],
  },
  paddingXl: {
    padding: THEME.spacing[8],
  },
  
  // Margin
  marginSm: {
    margin: THEME.spacing[2],
  },
  marginMd: {
    margin: THEME.spacing[4],
  },
  marginLg: {
    margin: THEME.spacing[6],
  },
  marginXl: {
    margin: THEME.spacing[8],
  },
  
  // Border Radius
  radiusSm: {
    borderRadius: THEME.radius.sm,
  },
  radiusMd: {
    borderRadius: THEME.radius.md,
  },
  radiusLg: {
    borderRadius: THEME.radius.lg,
  },
  radiusXl: {
    borderRadius: THEME.radius.xl,
  },
  radius2xl: {
    borderRadius: THEME.radius['2xl'],
  },
  
  // Shadows
  shadowNone: {
    ...THEME.shadows.none,
  },
  shadowSm: {
    ...THEME.shadows.sm,
  },
  shadowMd: {
    ...THEME.shadows.md,
  },
  shadowLg: {
    ...THEME.shadows.lg,
  },
  shadowXl: {
    ...THEME.shadows.xl,
  },
});

export default Card;
