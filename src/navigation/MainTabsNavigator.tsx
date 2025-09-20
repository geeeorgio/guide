import React from 'react';

import { CustomTabBar } from 'src/components';
import FactsScreen from 'src/screens/Facts/FactsScreen';
import InfoScreen from 'src/screens/Info/InfoScreen';
import { MainTabs } from 'src/types';

import HomeNavigation from './HomeNavigation';
import PlacesNavigator from './PlacesNavigator';
import SavedNavigation from './SavedNavigation';

const MainTabsNavigator = () => {
  return (
    <MainTabs.Navigator
      screenOptions={{
        sceneStyle: { backgroundColor: 'transparent' },
        headerShown: false,
        tabBarShowLabel: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <MainTabs.Screen name="HomeScreen" component={HomeNavigation} />
      <MainTabs.Screen name="PlaceScreen" component={PlacesNavigator} />
      <MainTabs.Screen name="FactsScreen" component={FactsScreen} />
      <MainTabs.Screen name="SavedScreen" component={SavedNavigation} />
      <MainTabs.Screen name="InfoScreen" component={InfoScreen} />
    </MainTabs.Navigator>
  );
};

export default MainTabsNavigator;
