import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const Input = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  helperText,
  disabled = false,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoCorrect = true,
  multiline = false,
  numberOfLines = 1,
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
  inputStyle,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getBorderColor = () => {
    if (error) return THEME.colors.error;
    if (isFocused) return THEME.colors.primary;
    return THEME.colors.border;
  };

  const getBackgroundColor = () => {
    if (disabled) return THEME.colors.gray50;
    return THEME.colors.white;
  };

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, error && styles.labelError]}>
          {label}
        </Text>
      )}
      
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
          },
          isFocused && styles.inputContainerFocused,
          error && styles.inputContainerError,
          disabled && styles.inputContainerDisabled,
        ]}
      >
        {leftIcon && (
          <View style={styles.leftIconContainer}>
            <Ionicons
              name={leftIcon}
              size={20}
              color={isFocused ? THEME.colors.primary : THEME.colors.gray400}
            />
          </View>
        )}
        
        <TextInput
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            disabled && styles.inputDisabled,
            inputStyle,
          ]}
          placeholder={placeholder}
          placeholderTextColor={THEME.colors.gray400}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={!disabled}
          {...props}
        />
        
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={togglePasswordVisibility}
          >
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color={THEME.colors.gray400}
            />
          </TouchableOpacity>
        )}
        
        {rightIcon && !secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={onRightIconPress}
          >
            <Ionicons
              name={rightIcon}
              size={20}
              color={isFocused ? THEME.colors.primary : THEME.colors.gray400}
            />
          </TouchableOpacity>
        )}
      </View>
      
      {(error || helperText) && (
        <Text style={[styles.helperText, error && styles.helperTextError]}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing[4],
  },
  label: {
    fontSize: THEME.typography.sm,
    fontWeight: THEME.typography.medium,
    color: THEME.colors.textPrimary,
    marginBottom: THEME.spacing[2],
  },
  labelError: {
    color: THEME.colors.error,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: THEME.radius.lg,
    paddingHorizontal: THEME.spacing[4],
    paddingVertical: THEME.spacing[3],
    minHeight: 48,
  },
  inputContainerFocused: {
    borderWidth: 2,
    ...THEME.shadows.sm,
  },
  inputContainerError: {
    borderColor: THEME.colors.error,
  },
  inputContainerDisabled: {
    backgroundColor: THEME.colors.gray50,
    borderColor: THEME.colors.gray200,
  },
  leftIconContainer: {
    marginRight: THEME.spacing[3],
  },
  rightIconContainer: {
    marginLeft: THEME.spacing[3],
    padding: THEME.spacing[1],
  },
  input: {
    flex: 1,
    fontSize: THEME.typography.base,
    color: THEME.colors.textPrimary,
    padding: 0,
  },
  inputMultiline: {
    textAlignVertical: 'top',
    minHeight: 80,
  },
  inputDisabled: {
    color: THEME.colors.gray400,
  },
  helperText: {
    fontSize: THEME.typography.sm,
    color: THEME.colors.textSecondary,
    marginTop: THEME.spacing[1],
  },
  helperTextError: {
    color: THEME.colors.error,
  },
});

export default Input;
