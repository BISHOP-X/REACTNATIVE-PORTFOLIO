import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import ExperienceScreen from './screens/ExperienceScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import ContactScreen from './screens/ContactScreen';
import FAQScreen from './screens/FAQScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ emoji }: { emoji: string }) => (
  <Text style={{ fontSize: 24 }}>{emoji}</Text>
);

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 0,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#667eea',
          tabBarInactiveTintColor: '#94a3b8',
          tabBarLabelStyle: {
            fontSize: 11,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: () => <TabIcon emoji="🏠" />,
          }}
        />
        <Tab.Screen
          name="Experience"
          component={ExperienceScreen}
          options={{
            tabBarIcon: () => <TabIcon emoji="💼" />,
          }}
        />
        <Tab.Screen
          name="Projects"
          component={ProjectsScreen}
          options={{
            tabBarIcon: () => <TabIcon emoji="🚀" />,
          }}
        />
        <Tab.Screen
          name="Contact"
          component={ContactScreen}
          options={{
            tabBarIcon: () => <TabIcon emoji="📧" />,
          }}
        />
        <Tab.Screen
          name="FAQ"
          component={FAQScreen}
          options={{
            tabBarIcon: () => <TabIcon emoji="❓" />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
