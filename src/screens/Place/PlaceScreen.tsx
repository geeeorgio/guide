import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { CustomText, GuidePannel, PlacesList } from 'src/components';
import { FONTS } from 'src/constants/fonts';
import { selectPlaces } from 'src/redux/slices/places/selectors';
import type { PlacesStackParamsList } from 'src/types/navigation/places';

const PlaceScreen = () => {
  const placesList = useSelector(selectPlaces);
  const navigation =
    useNavigation<StackNavigationProp<PlacesStackParamsList>>();

  const handleNavigateToDetails = (id: string) => {
    navigation.navigate('PlaceDetailScreen', {
      id: id,
      fromScreen: 'Recomended place',
    });
  };

  return (
    <View style={styles.container}>
      <GuidePannel>
        <CustomText extraStyle={styles.guide}>
          Here are my favorite locations that you will definitely love.
        </CustomText>
      </GuidePannel>

      <CustomText extraStyle={styles.header}>Recomended place</CustomText>
      <PlacesList places={placesList} onNavigate={handleNavigateToDetails} />
    </View>
  );
};

export default PlaceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  guide: {
    fontSize: 14,
    fontWeight: 500,
  },
  header: {
    fontWeight: 600,
    fontSize: 20,
    marginTop: 35,
    marginBottom: 20,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  list: { flex: 1 },
});
