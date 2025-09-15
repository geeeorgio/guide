import type { StackNavigationProp } from '@react-navigation/stack';
import { createStackNavigator } from '@react-navigation/stack';

export type RootStackParamsList = {
  OnboardingStack: undefined;
  MainTabs: undefined;
};

export type RootStackNavigationProp = StackNavigationProp<
  RootStackParamsList,
  'OnboardingStack'
>;

export const RootStack = createStackNavigator<RootStackParamsList>();
