import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import type Place from '../api/api';

export type MaterialParamsList = {
  Details: {
    place: Place;
    fromScreen?: string;
  };
  Fact: {
    funFact?: string;
    interestingFact?: string;
  };
};

export type MaterialNavigationProp = MaterialTopTabNavigationProp<
  MaterialParamsList,
  'Details'
>;

export const MaterialTab = createMaterialTopTabNavigator<MaterialParamsList>();
