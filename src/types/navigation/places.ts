import type { StackNavigationProp } from '@react-navigation/stack';
import { createStackNavigator } from '@react-navigation/stack';

export type PlacesStackParamsList = {
  MainPlaceScreen: undefined;
  PlaceDetailScreen: { id: string; fromScreen?: string };
};

export type PlacesStackNavigationProp = StackNavigationProp<
  PlacesStackParamsList,
  'MainPlaceScreen'
>;

export const PlacesStack = createStackNavigator<PlacesStackParamsList>();
