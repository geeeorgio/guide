import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

import { CustomText, GuidePannel, PlacesList } from 'src/components';
import { selectFavouritePlaces } from 'src/redux/slices/places/selectors';

import { styles } from './styles';

const SavedScreen = () => {
  const favouritePlaces = useSelector(selectFavouritePlaces);

  return (
    <View style={styles.container}>
      <GuidePannel>
        <CustomText extraStyle={styles.guideText}>
          Your favorite places will always be at your fingertips.
        </CustomText>
      </GuidePannel>

      <View style={styles.contentWrapper}>
        {favouritePlaces.length === 0 ? (
          <CustomText extraStyle={styles.noSavedText}>NO SAVED</CustomText>
        ) : (
          <PlacesList places={favouritePlaces} />
        )}
      </View>
    </View>
  );
};

export default SavedScreen;
