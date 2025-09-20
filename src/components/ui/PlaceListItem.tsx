import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { useDispatch } from 'react-redux';

import { useRoute } from '@react-navigation/native';

import images from 'src/assets/images/places/images';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import { toggleFavourite } from 'src/redux/slices/places/slice';
import type { NavigationFunction, Place } from 'src/types';

import CustomButton from './CustomButton';
import CustomIcon from './CustomIcon';
import CustomText from './CustomText';
import GradientContainer from './GradientContainer';
import PlacesRank from './PlacesRank';

interface PlaceListItemProps {
  item: Place;
  onNavigate: NavigationFunction;
}

const PlaceListItem = ({ item, onNavigate }: PlaceListItemProps) => {
  const dispatch = useDispatch();
  const route = useRoute();
  const { name } = route;

  const imageName = item.imageUrl;
  const source = images[imageName];
  console.log('Image Name:', imageName);
  console.log('Source:', source);

  const handleOpen = (id: string) => {
    onNavigate(id);
  };

  const handleUnlike = (id: string) => {
    dispatch(toggleFavourite(id));
  };

  return (
    <GradientContainer extraStyle={styles.wrapper}>
      <View style={styles.main}>
        <View style={styles.imgWrapper}>
          <Image style={styles.img} source={source} resizeMode="cover" />
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.palceInfo}>
            <CustomText extraStyle={styles.title}>{item.name}</CustomText>
            <PlacesRank item={item} />
          </View>

          <View style={styles.btnContainer}>
            {name === 'MainSavedScreen' && (
              <CustomButton
                extraStyle={styles.btnUnlike}
                variant="secondary"
                handlePress={() => handleUnlike(item.id)}
              >
                <CustomIcon
                  name="SavedScreen"
                  width={24}
                  height={24}
                  stroke={COLORS.primary}
                />
              </CustomButton>
            )}
            <CustomButton
              extraStyle={styles.btn}
              handlePress={() => handleOpen(item.id)}
            >
              <CustomText extraStyle={styles.btnText}>Open</CustomText>
            </CustomButton>
          </View>
        </View>
      </View>
    </GradientContainer>
  );
};

export default PlaceListItem;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    marginBottom: 10,
  },
  main: {
    padding: 16,
    alignItems: 'flex-start',
    gap: 17,
  },
  imgWrapper: {
    width: '100%',
    height: 107,
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  descriptionContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  palceInfo: {
    flex: 1,
    flexShrink: 1,
    gap: 10,
  },
  title: {
    fontWeight: 500,
    fontSize: 16,
  },
  ranking: {
    flexDirection: 'row',
    gap: 5,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    paddingHorizontal: 27,
  },
  btnUnlike: { paddingHorizontal: 11 },
  btnText: {
    color: COLORS.primaryDark,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
    fontWeight: 600,
    fontSize: 15,
  },
});
