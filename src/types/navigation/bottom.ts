import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { StackNavigationProp } from '@react-navigation/stack';

export type MainTabsStackParamsList = {
  HomeScreen: undefined;
  FactsScreen: undefined;
  PlaceScreen: undefined;
  SavedScreen: undefined;
  InfoScreen: undefined;
};

export type MainStackProp = StackNavigationProp<
  MainTabsStackParamsList,
  'HomeScreen'
>;

export const MainTabs = createBottomTabNavigator<MainTabsStackParamsList>();
