import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const { width } = Dimensions.get('window');

const OfflineNotice = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [showNotice, setShowNotice] = useState(false);
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const connected = state.isConnected && state.isInternetReachable;
      
      if (connected !== isConnected) {
        setIsConnected(connected);
        
        if (!connected) {
          // Offline
          setShowNotice(true);
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        } else {
          // Online
          Animated.timing(slideAnim, {
            toValue: -100,
            duration: 300,
            useNativeDriver: true,
          }).start(() => {
            setShowNotice(false);
          });
        }
      }
    });

    return () => unsubscribe();
  }, [isConnected, slideAnim]);

  if (!showNotice) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.content}>
        <Ionicons 
          name="cloud-offline" 
          size={20} 
          color={THEME.colors.white} 
        />
        <Text style={styles.text}>
          {isConnected ? 'Bağlantı yeniden kuruldu' : 'İnternet bağlantısı yok'}
        </Text>
        {!isConnected && (
          <Text style={styles.subText}>
            Bazı özellikler sınırlı olabilir
          </Text>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: THEME.colors.error,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[2],
    paddingTop: 50, // Status bar için boşluk
  },
  text: {
    color: THEME.colors.white,
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    marginLeft: THEME.spacing[2],
    textAlign: 'center',
  },
  subText: {
    color: THEME.colors.white + 'CC',
    fontSize: THEME.typography.xs,
    marginLeft: THEME.spacing[2],
  },
});

export default OfflineNotice;
