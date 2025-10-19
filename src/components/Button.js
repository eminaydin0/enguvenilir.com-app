import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
  ...props
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];
    
    if (fullWidth) baseStyle.push(styles.fullWidth);
    if (disabled) baseStyle.push(styles.disabled);
    
    return [...baseStyle, style];
  };

  const getTextStyle = () => {
    const baseStyle = [styles.text, styles[`${size}Text`]];
    
    if (disabled) baseStyle.push(styles.disabledText);
    
    return [...baseStyle, textStyle];
  };

  const renderContent = () => (
    <View style={styles.content}>
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? THEME.colors.white : THEME.colors.primary}
          style={styles.loader}
        />
      )}
      
      {icon && iconPosition === 'left' && !loading && (
        <Ionicons
          name={icon}
          size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20}
          color={variant === 'primary' ? THEME.colors.white : THEME.colors.primary}
          style={styles.iconLeft}
        />
      )}
      
      {title && (
        <Text style={getTextStyle()}>{title}</Text>
      )}
      
      {icon && iconPosition === 'right' && !loading && (
        <Ionicons
          name={icon}
          size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20}
          color={variant === 'primary' ? THEME.colors.white : THEME.colors.primary}
          style={styles.iconRight}
        />
      )}
    </View>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={getButtonStyle()}
        activeOpacity={0.8}
        {...props}
      >
        <LinearGradient
          colors={disabled ? [THEME.colors.gray300, THEME.colors.gray400] : THEME.gradients.primary}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[getButtonStyle(), styles.secondary]}
        activeOpacity={0.8}
        {...props}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[getButtonStyle(), styles.outline]}
        activeOpacity={0.8}
        {...props}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[getButtonStyle(), styles.ghost]}
        activeOpacity={0.8}
        {...props}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={getButtonStyle()}
      activeOpacity={0.8}
      {...props}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: THEME.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  gradient: {
    borderRadius: THEME.radius.lg,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: THEME.typography.semibold,
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: THEME.spacing[2],
  },
  iconRight: {
    marginLeft: THEME.spacing[2],
  },
  loader: {
    marginRight: THEME.spacing[2],
  },
  
  // Sizes
  sm: {
    minHeight: 36,
  },
  md: {
    minHeight: 48,
  },
  lg: {
    minHeight: 56,
  },
  
  smText: {
    fontSize: THEME.typography.sm,
  },
  mdText: {
    fontSize: THEME.typography.base,
  },
  lgText: {
    fontSize: THEME.typography.lg,
  },
  
  // Variants
  secondary: {
    backgroundColor: THEME.colors.gray100,
    borderWidth: 1,
    borderColor: THEME.colors.gray200,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: THEME.colors.primary,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
  },
  ghost: {
    backgroundColor: 'transparent',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
  },
  
  // States
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    color: THEME.colors.gray400,
  },
  
  // Layout
  fullWidth: {
    width: '100%',
  },
});

export default Button;
