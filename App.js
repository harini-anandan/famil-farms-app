import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

import HomeScreen        from './src/screens/HomeScreen';
import LocationsScreen   from './src/screens/LocationsScreen';
import ContactScreen     from './src/screens/ContactScreen';
import CareersScreen     from './src/screens/CareersScreen';

SplashScreen.preventAutoHideAsync();

const Tab = createBottomTabNavigator();

const COLORS = {
  primary:   '#1a5c1a',
  secondary: '#2d8a2d',
  accent:    '#4CAF50',
  white:     '#FFFFFF',
  light:     '#f0f7f0',
  dark:      '#0d3d0d',
};

export default function App() {
  useEffect(() => {
    setTimeout(() => SplashScreen.hideAsync(), 1200);
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor={COLORS.dark} />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: COLORS.primary,
            elevation: 4,
            shadowOpacity: 0.3,
          },
          headerTintColor: COLORS.white,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
            letterSpacing: 0.3,
          },
          tabBarStyle: {
            backgroundColor: COLORS.white,
            borderTopColor: '#d4e8d4',
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 85 : 62,
            paddingBottom: Platform.OS === 'ios' ? 20 : 8,
            paddingTop: 8,
            elevation: 12,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
          },
          tabBarActiveTintColor:   COLORS.primary,
          tabBarInactiveTintColor: '#888',
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              Home:      focused ? 'home'         : 'home-outline',
              Locations: focused ? 'location'     : 'location-outline',
              Contact:   focused ? 'call'         : 'call-outline',
              Careers:   focused ? 'briefcase'    : 'briefcase-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Family Farms', tabBarLabel: 'Home' }}
        />
        <Tab.Screen
          name="Locations"
          component={LocationsScreen}
          options={{ title: 'Our Locations' }}
        />
        <Tab.Screen
          name="Contact"
          component={ContactScreen}
          options={{ title: 'Contact Us' }}
        />
        <Tab.Screen
          name="Careers"
          component={CareersScreen}
          options={{ title: 'Careers' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
