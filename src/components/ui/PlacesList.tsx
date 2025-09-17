import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { COLORS } from 'src/constants/colors';
import type { Place } from 'src/types';

import PlaceListItem from './PlaceListItem';

interface PlacesListProps {
  places: Place[];
}

const PlacesList = ({ places }: PlacesListProps) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={places}
        renderItem={({ item }) => <PlaceListItem item={item} />}
        keyExtractor={(item) => item.id}
      ></FlatList>

      <LinearGradient
        colors={COLORS.blurGradient}
        style={styles.gradient}
        pointerEvents="none"
      />
    </View>
  );
};

export default PlacesList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
});
