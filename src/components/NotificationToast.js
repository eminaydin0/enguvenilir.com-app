import React, { useRef, useEffect } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../constants/theme';

const { width } = Dimensions.get('window');

const NotificationToast = ({ 
  visible, 
  message, 
  type = 'success', 
  duration = 3000,
  onHide 
}) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Show animation
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto hide
      const timer = setTimeout(() => {
        hideToast();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration]);

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (onHide) onHide();
    });
  };

  const getIconName = () => {
    switch (type) {
      case 'success':
        return 'checkmark-circle';
      case 'error':
        return 'close-circle';
      case 'warning':
        return 'warning';
      case 'info':
        return 'information-circle';
      default:
        return 'checkmark-circle';
    }
  };

  const getColors = () => {
    switch (type) {
      case 'success':
        return ['#28A745', '#20C997'];
      case 'error':
        return ['#DC3545', '#E74C3C'];
      case 'warning':
        return ['#FFC107', '#FF8C00'];
      case 'info':
        return ['#17A2B8', '#20C997'];
      default:
        return ['#28A745', '#20C997'];
    }
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <LinearGradient
        colors={getColors()}
        style={styles.toast}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Ionicons 
          name={getIconName()} 
          size={24} 
          color={THEME.colors.white} 
        />
        <Text style={styles.message}>{message}</Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: THEME.spacing[4],
    right: THEME.spacing[4],
    zIndex: 1000,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    borderRadius: THEME.radius.lg,
    ...THEME.shadows.lg,
  },
  message: {
    flex: 1,
    marginLeft: THEME.spacing[2],
    fontSize: THEME.typography.base,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.white,
  },
});

export default NotificationToast;
