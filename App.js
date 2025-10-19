import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import OfflineNotice from './src/components/OfflineNotice';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import ServiceListScreen from './src/screens/ServiceListScreen';
import ServiceDetailScreen from './src/screens/ServiceDetailScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LocationScreen from './src/screens/LocationScreen';
import MapScreen from './src/screens/MapScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false, // Custom headers kullanıyoruz
            }}
          >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'En Güvenilir' }}
          />
          <Stack.Screen 
            name="ServiceList" 
            component={ServiceListScreen} 
            options={{ title: 'Hizmet Sağlayıcıları' }}
          />
          <Stack.Screen 
            name="ServiceDetail" 
            component={ServiceDetailScreen} 
            options={{ title: 'Detaylar' }}
          />
          <Stack.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ title: 'Profil' }}
          />
          <Stack.Screen 
            name="Location" 
            component={LocationScreen} 
            options={{ title: 'Konum Seç' }}
          />
          <Stack.Screen 
            name="Map" 
            component={MapScreen} 
            options={{ title: 'Harita' }}
          />
          </Stack.Navigator>
        </NavigationContainer>
        <OfflineNotice />
      </AppProvider>
    </SafeAreaProvider>
  );
}