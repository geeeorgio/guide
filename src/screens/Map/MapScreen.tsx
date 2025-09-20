import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { GradientContainer, MapCard, PlaceListItem } from 'src/components';
import {
  selectPlaces,
  selectSelectedPlace,
} from 'src/redux/slices/places/selectors';
import type { HomeNavParamsList } from 'src/types/navigation/home';

import { styles } from './styles';

const MapScreen = () => {
  const navigation = useNavigation<StackNavigationProp<HomeNavParamsList>>();
  const handleNavigateToDetails = (id: string) => {
    navigation.navigate('MapDetails', {
      id: id,
      fromScreen: 'MapScreen',
    });
  };
  const selectedPlace = useSelector(selectSelectedPlace);
  const places = useSelector(selectPlaces);

  return (
    <View style={styles.container}>
      <GradientContainer extraStyle={styles.mapContainer}>
        <MapCard data={places} />
      </GradientContainer>
      {selectedPlace && (
        <View style={styles.selectedPlaceWrapper}>
          <PlaceListItem
            item={selectedPlace}
            onNavigate={handleNavigateToDetails}
          />
        </View>
      )}
    </View>
  );
};

export default MapScreen;
