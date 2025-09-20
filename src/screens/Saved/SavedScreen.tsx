import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { CustomText, GuidePannel, PlacesList } from 'src/components';
import { selectFavouritePlaces } from 'src/redux/slices/places/selectors';
import type { SavedNavParamsList } from 'src/types/navigation/saved';

import { styles } from './styles';

const SavedScreen = () => {
  const navigation = useNavigation<StackNavigationProp<SavedNavParamsList>>();

  const favouritePlaces = useSelector(selectFavouritePlaces);

  const handleNavigate = (id: string) => {
    navigation.navigate('SavedDetailScreen', {
      id: id,
      fromScreen: 'SavedScreen',
    });
  };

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
          <PlacesList places={favouritePlaces} onNavigate={handleNavigate} />
        )}
      </View>
    </View>
  );
};

export default SavedScreen;
