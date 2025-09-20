import {
  createStackNavigator,
  type StackNavigationProp,
} from '@react-navigation/stack';

export type HomeNavParamsList = {
  MainHome: undefined;
  MainMap: undefined;
  MapDetails: { id: string; fromScreen?: string };
};

export type HomeStackNavigationProp = StackNavigationProp<
  HomeNavParamsList,
  'MainHome'
>;

export const HomeStack = createStackNavigator<HomeNavParamsList>();
