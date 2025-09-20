import { Platform } from 'react-native';

import { CustomIcon } from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import { PlaceDetailScreen, PlaceScreen } from 'src/screens/Place';
import { PlacesStack } from 'src/types';

const PlacesNavigator = () => {
  return (
    <PlacesStack.Navigator
      screenOptions={{
        cardStyle: { backgroundColor: 'transparent' },
      }}
    >
      <PlacesStack.Screen
        name="MainPlaceScreen"
        component={PlaceScreen}
        options={{ headerShown: false }}
      />
      <PlacesStack.Screen
        name="PlaceDetailScreen"
        component={PlaceDetailScreen}
        options={({ route }) => ({
          headerShown: true,
          headerTransparent: true,
          headerTitle: '',
          headerStatusBarHeight: 0,
          headerBackButtonDisplayMode: 'generic',
          headerBackTitleStyle: {
            color: COLORS.white,
            fontWeight: 600,
            fontFamily:
              Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
            fontSize: 20,
            paddingLeft: 12,
          },
          headerBackTruncatedTitle: route.params?.fromScreen,
          headerBackImage: () => (
            <CustomIcon name="back" width={36} height={36} />
          ),
        })}
      />
    </PlacesStack.Navigator>
  );
};

export default PlacesNavigator;
