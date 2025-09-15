import type { StackNavigationProp } from '@react-navigation/stack';
import { createStackNavigator } from '@react-navigation/stack';

export type OnboardingParamsList = {
  OnboardingScreen: undefined;
  OnboardingScreen1: undefined;
  OnboardingScreen2: undefined;
  OnboardingScreen3: undefined;
};

export type OnboardingNavigationProp = StackNavigationProp<
  OnboardingParamsList,
  'OnboardingScreen'
>;

export const OnboardingStack = createStackNavigator<OnboardingParamsList>();
