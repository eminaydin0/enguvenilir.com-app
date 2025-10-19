import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Modern Color Palette
export const COLORS = {
  // Primary Colors - Modern Blue Gradient
  primary: '#2563EB',
  primaryLight: '#3B82F6',
  primaryDark: '#1D4ED8',
  
  // Secondary Colors - Elegant Purple
  secondary: '#7C3AED',
  secondaryLight: '#8B5CF6',
  secondaryDark: '#6D28D9',
  
  // Accent Colors
  accent: '#F59E0B',
  accentLight: '#FBBF24',
  accentDark: '#D97706',
  
  // Success, Warning, Error
  success: '#10B981',
  successLight: '#34D399',
  successDark: '#059669',
  
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningDark: '#D97706',
  
  error: '#EF4444',
  errorLight: '#F87171',
  errorDark: '#DC2626',
  
  // Neutral Colors - Modern Grays
  white: '#FFFFFF',
  black: '#000000',
  
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Background Colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceVariant: '#F8FAFC',
  
  // Text Colors
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textInverse: '#FFFFFF',
  
  // Border Colors
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  borderDark: '#D1D5DB',
  
  // Overlay Colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',
};

// Modern Gradient System
export const GRADIENTS = {
  primary: ['#2563EB', '#3B82F6', '#60A5FA'],
  secondary: ['#7C3AED', '#8B5CF6', '#A78BFA'],
  accent: ['#F59E0B', '#FBBF24', '#FCD34D'],
  success: ['#10B981', '#34D399', '#6EE7B7'],
  warning: ['#F59E0B', '#FBBF24', '#FCD34D'],
  error: ['#EF4444', '#F87171', '#FCA5A5'],
  
  // Special Gradients
  sunset: ['#FF6B6B', '#FF8E8E', '#FFB3B3'],
  ocean: ['#0EA5E9', '#38BDF8', '#7DD3FC'],
  forest: ['#059669', '#10B981', '#34D399'],
  lavender: ['#8B5CF6', '#A78BFA', '#C4B5FD'],
  rose: ['#F43F5E', '#FB7185', '#FDA4AF'],
  
  // Neutral Gradients
  gray: ['#6B7280', '#9CA3AF', '#D1D5DB'],
  dark: ['#374151', '#4B5563', '#6B7280'],
  light: ['#F9FAFB', '#F3F4F6', '#E5E7EB'],
};

// Professional Typography System
export const TYPOGRAPHY = {
  // Font Sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  
  // Font Weights
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
  
  // Line Heights
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
  
  // Letter Spacing
  tighter: -0.05,
  tight: -0.025,
  normal: 0,
  wide: 0.025,
  wider: 0.05,
  widest: 0.1,
};

// Modern Spacing System
export const SPACING = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
  40: 160,
  48: 192,
  56: 224,
  64: 256,
};

// Border Radius System
export const RADIUS = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
};

// Modern Shadow System
export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 8,
  },
  '2xl': {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.25,
    shadowRadius: 50,
    elevation: 12,
  },
};

// Service Category Colors
export const SERVICE_COLORS = {
  cilingir: '#EF4444',
  elektrikci: '#3B82F6',
  suTesisatci: '#06B6D4',
  temizlik: '#10B981',
  nakliye: '#8B5CF6',
  boyaBadana: '#F59E0B',
  klima: '#EC4899',
  asansor: '#6B7280',
  guvenlik: '#1F2937',
  it: '#7C3AED',
  marangoz: '#8B4513',
  seramikci: '#FF6B6B',
  camci: '#87CEEB',
  beyazEsya: '#DDA0DD',
};

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 750,
  slowest: 1000,
};

// Screen Dimensions
export const DIMENSIONS = {
  width,
  height,
  isSmallDevice: width < 375,
  isMediumDevice: width >= 375 && width < 414,
  isLargeDevice: width >= 414,
};

// Z-Index System
export const Z_INDEX = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
};

// Modern Theme Object
export const THEME = {
  colors: COLORS,
  gradients: GRADIENTS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  radius: RADIUS,
  shadows: SHADOWS,
  serviceColors: SERVICE_COLORS,
  animation: ANIMATION,
  dimensions: DIMENSIONS,
  zIndex: Z_INDEX,
};

export default THEME;