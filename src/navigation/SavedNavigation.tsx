import React from 'react';

import { CustomIcon } from 'src/components';
import { PlaceDetailScreen } from 'src/screens/Place';
import SavedScreen from 'src/screens/Saved/SavedScreen';
import { SavedStack } from 'src/types/navigation/saved';

const SavedNavigation = () => {
  return (
    <SavedStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: 'transparent' },
      }}
    >
      <SavedStack.Screen name="MainSavedScreen" component={SavedScreen} />
      <SavedStack.Screen
        name="SavedDetailScreen"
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
    </SavedStack.Navigator>
  );
};

export default SavedNavigation;
