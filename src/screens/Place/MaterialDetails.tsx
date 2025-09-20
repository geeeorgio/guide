import React, { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

import { CustomButton, CustomIcon, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import { toggleMap } from 'src/redux/slices/map/slice';
import { selectIsFavourite } from 'src/redux/slices/places/selectors';
import { toggleFavourite } from 'src/redux/slices/places/slice';
import type { MaterialParamsList } from 'src/types';
import { handleShare } from 'src/utils/handleShare';

type MaterialDetailsRoteProp = RouteProp<MaterialParamsList, 'Details'>;

const MaterialDetails = () => {
  const dispatch = useDispatch();
  const onShare = () => handleShare();

  const route = useRoute<MaterialDetailsRoteProp>();

  const { place, fromScreen } = route.params;
  const isFavourite = useSelector(selectIsFavourite(place.id));

  useEffect(() => {}, [isFavourite]);

  const toogleMapOpen = () => {
    dispatch(toggleMap());
  };

  return (
    <View style={styles.container}>
      <CustomText extraStyle={styles.title}>{place.description}</CustomText>

      <View style={styles.btnContainer}>
        {fromScreen !== 'MapScreen' && (
          <CustomButton extraStyle={styles.btn} handlePress={toogleMapOpen}>
            <CustomText extraStyle={styles.openBtn}>Open on map</CustomText>
          </CustomButton>
        )}
        <CustomButton
          extraStyle={styles.btn}
          handlePress={() => dispatch(toggleFavourite(place.id))}
          variant={isFavourite ? 'secondary' : 'primary'}
        >
          <CustomIcon
            name="SavedScreen"
            width={25}
            height={25}
            stroke={COLORS.primaryDark}
          />
        </CustomButton>
        <CustomButton extraStyle={styles.btn} handlePress={onShare}>
          <CustomIcon
            name="share"
            width={25}
            height={25}
            fill={COLORS.primaryDark}
          />
        </CustomButton>
      </View>
    </View>
  );
};

export default MaterialDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 16,
  },
  title: {
    fontWeight: 500,
    fontSize: 11,
    color: COLORS.halfTransparent,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 13,
  },
  btn: {
    padding: 15,
  },
  openBtn: {
    color: COLORS.primaryDark,
    fontWeight: 600,
    fontSize: 15,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
});
