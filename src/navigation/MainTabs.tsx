import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { House, FileText, Users, SquareCheck } from 'lucide-react-native';
import { storeTheme } from '../themes/colors';
import HomeScreen from '../screens/home';
import PostsScreen from '../screens/posts';
import UsersScreen from '../screens/users';
import TodosScreen from '../screens/todos';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_INACTIVE = '#94A7A4';

const renderTabIcon = (
  routeName: string,
  color: string,
  size: number,
  focused: boolean,
) => {
  const strokeWidth = focused ? 2.2 : 1.8;
  if (routeName === 'Home') return <House color={color} size={size} strokeWidth={strokeWidth} />;
  if (routeName === 'Posts') return <FileText color={color} size={size} strokeWidth={strokeWidth} />;
  if (routeName === 'Users') return <Users color={color} size={size} strokeWidth={strokeWidth} />;
  return <SquareCheck color={color} size={size} strokeWidth={strokeWidth} />;
};

export default function MainTabs() {
  const insets = useSafeAreaInsets();
  // Pad for the home indicator (iOS) / gesture or 3-button nav bar (Android
  // edge-to-edge) instead of hardcoding per-platform values.
  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: storeTheme.tabActiveTint,
        tabBarInactiveTintColor: TAB_INACTIVE,
        tabBarShowLabel: true,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: storeTheme.border,
          backgroundColor: storeTheme.cardLight,
          height: 58 + bottomPadding,
          paddingTop: 8,
          paddingBottom: bottomPadding,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, size }) =>
          renderTabIcon(route.name, focused ? storeTheme.tabActiveTint : TAB_INACTIVE, size, focused),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Posts" component={PostsScreen} />
      <Tab.Screen name="Users" component={UsersScreen} />
      <Tab.Screen name="Todos" component={TodosScreen} />
    </Tab.Navigator>
  );
}
