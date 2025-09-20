import type { StackNavigationProp } from '@react-navigation/stack';
import { createStackNavigator } from '@react-navigation/stack';

export type SavedNavParamsList = {
  MainSavedScreen: undefined;
  SavedDetailScreen: { id: string; fromScreen?: string };
};

export type SavedStackNavigationProp = StackNavigationProp<
  SavedNavParamsList,
  'MainSavedScreen'
>;

export const SavedStack = createStackNavigator<SavedNavParamsList>();
