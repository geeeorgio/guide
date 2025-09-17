import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

import {
  CustomButton,
  CustomIcon,
  CustomText,
  GradientContainer,
  MapCard,
} from 'src/components';
import PlaceDetails from 'src/components/ui/PlaceDetails';
import { COLORS } from 'src/constants/colors';
import MaterialTabs from 'src/navigation/MaterialTabs';
import { selectIsMapOpen } from 'src/redux/slices/map/selectors';
import { toggleMap } from 'src/redux/slices/map/slice';
import { selectPlaceById } from 'src/redux/slices/places/selectors';
import type { PlacesStackParamsList } from 'src/types/navigation/places';

type PlaceDetailRouteProp = RouteProp<
  PlacesStackParamsList,
  'PlaceDetailScreen'
>;

const PlaceDetailScreen = () => {
  const dispatch = useDispatch();
  const route = useRoute<PlaceDetailRouteProp>();
  const { id } = route.params;
  const selectedItem = useSelector(selectPlaceById(id));

  const isMapShown = useSelector(selectIsMapOpen);
  const toogleMapOpen = () => {
    dispatch(toggleMap());
  };
  const insets = useSafeAreaInsets();

  if (!selectedItem) {
    return <CustomText>Oups nothing to render</CustomText>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <GradientContainer
        extraStyle={[styles.container, { marginBottom: insets.bottom + 80 }]}
      >
        {isMapShown ? (
          <View style={styles.mapContainer}>
            <MapCard
              place={selectedItem}
              coords={{
                ...selectedItem.coordinates,
                longitudeDelta: 5.5,
                latitudeDelta: 5.5,
              }}
            />
            <CustomButton
              extraStyle={styles.closeMapBtn}
              handlePress={toogleMapOpen}
            >
              <CustomIcon
                name="close"
                width={14}
                height={14}
                fill={COLORS.black}
              />
            </CustomButton>
          </View>
        ) : (
          <View style={styles.wrapper}>
            <PlaceDetails place={selectedItem} />
            <MaterialTabs
              place={selectedItem}
              funFact={selectedItem.funFact}
              interestingFact={selectedItem.interestingFact}
            />
          </View>
        )}
      </GradientContainer>
    </SafeAreaView>
  );
};

export default PlaceDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  wrapper: { flex: 1, padding: 16 },
  mapContainer: { flex: 1 },
  closeMapBtn: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    padding: 21,
  },
});
