import type Place from './api/api';
import { MainTabs } from './navigation/bottom';
import type { MaterialParamsList } from './navigation/material';
import { MaterialTab } from './navigation/material';
import { OnboardingStack } from './navigation/onboarding';
import { PlacesStack } from './navigation/places';
import { RootStack } from './navigation/root';

export type NavigationFunction = (id: string) => void;

export {
  MainTabs,
  MaterialParamsList,
  MaterialTab,
  OnboardingStack,
  Place,
  PlacesStack,
  RootStack,
};
