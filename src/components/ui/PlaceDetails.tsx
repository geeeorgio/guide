import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { COLORS } from 'src/constants/colors';
import type { Place } from 'src/types';

import CustomText from './CustomText';
import PlacesRank from './PlacesRank';

interface PlaceDetailsProps {
  place: Place;
}

const PlaceDetails = ({ place }: PlaceDetailsProps) => {
  return (
    <>
      <View style={styles.imgWrapper}>
        <Image
          style={styles.img}
          resizeMode="cover"
          source={require('../../assets/images/places/ChampagneTaittinger.png')}
        />
      </View>
      <View style={styles.description}>
        <CustomText extraStyle={styles.text}>{place?.name}</CustomText>
        <PlacesRank item={place} />
      </View>
      <CustomText extraStyle={styles.cordsText}>
        {`${place.coordinates.latitude}, ${place.coordinates.longitude}`}
      </CustomText>
    </>
  );
};

export default PlaceDetails;

const styles = StyleSheet.create({
  imgWrapper: { width: '100%', height: 196 },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  description: {
    flexDirection: 'row',
    paddingTop: 17,
    paddingBottom: 12,
    justifyContent: 'space-between',
  },
  text: { fontWeight: 500, fontSize: 16 },
  ranking: { flexDirection: 'row', gap: 5 },
  cordsText: {
    color: COLORS.coordinatesTransparent,
    fontWeight: 700,
    fontSize: 12,
    marginBottom: 25,
  },
});
