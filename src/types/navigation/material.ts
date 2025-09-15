import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

export type MaterialParamsList = {
  Details: { description: string };
  Fact: { funFact?: string; interestingFact?: string };
};

export type MaterialNavigationProp = MaterialTopTabNavigationProp<
  MaterialParamsList,
  'Details'
>;

export const MaterialTab = createMaterialTopTabNavigator<MaterialParamsList>();
