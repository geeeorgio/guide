import React from 'react';

import { CustomIcon } from 'src/components';
import HomeScreen from 'src/screens/Home/HomeScreen';
import MapScreen from 'src/screens/Map/MapScreen';
import { PlaceDetailScreen } from 'src/screens/Place';
import { HomeStack } from 'src/types/navigation/home';

const HomeNavigation = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: 'transparent' },
      }}
    >
      <HomeStack.Screen name="MainHome" component={HomeScreen} />
      <HomeStack.Screen name="MainMap" component={MapScreen} />
      <HomeStack.Screen
        name="MapDetails"
        component={PlaceDetailScreen}
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: '',
          headerStatusBarHeight: 0,
          headerBackButtonDisplayMode: 'minimal',
          headerBackImage: () => (
            <CustomIcon name="back" width={36} height={36} />
          ),
        }}
      />
    </HomeStack.Navigator>
  );
};

export default HomeNavigation;
