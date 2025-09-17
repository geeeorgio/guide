import React, { useState } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';

import { GradientContainer, GuidePannel, MapCard } from 'src/components';
import { selectPlaces } from 'src/redux/slices/places/selectors';
import { setSelectedPlace } from 'src/redux/slices/places/slice';
import type { Place } from 'src/types';
import type { MainStackProp } from 'src/types/navigation/bottom';

import { styles } from './styles';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<MainStackProp>();

  const places = useSelector(selectPlaces);

  const [isMapExpanded, setIsMapExpanded] = useState(false);

  const handleMapExpand = () => {
    setIsMapExpanded(true);
  };

  const handleMarkerPress = (place: Place) => {
    dispatch(setSelectedPlace(place));
  };

  const handleDetailsPress = (selected: Place) => {
    if (selected) {
      navigation.navigate('PlaceScreen', {
        screen: 'PlaceDetailScreen',
        params: { id: selected.id },
      });
    }
  };

  return (
    <View style={styles.container}>
      {!isMapExpanded && <GuidePannel />}

      <TouchableWithoutFeedback onPress={handleMapExpand}>
        <GradientContainer
          extraStyle={
            isMapExpanded ? styles.mapExpandedWrapper : styles.mapWrapper
          }
        >
          <MapCard
            data={places}
            onMarkerPress={handleMarkerPress}
            onDetailPress={handleDetailsPress}
          />
        </GradientContainer>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default HomeScreen;
