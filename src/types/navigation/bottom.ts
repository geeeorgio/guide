import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import type { PlacesStackParamsList } from './places';

export type MainTabsStackParamsList = {
  HomeScreen: undefined;
  FactsScreen: undefined;
  PlaceScreen: NavigatorScreenParams<PlacesStackParamsList>;
  SavedScreen: undefined;
  InfoScreen: undefined;
};

export type MainStackProp = StackNavigationProp<
  MainTabsStackParamsList,
  'HomeScreen'
>;

export const MainTabs = createBottomTabNavigator<MainTabsStackParamsList>();
