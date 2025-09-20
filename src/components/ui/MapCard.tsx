import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useDispatch } from 'react-redux';

import darkMapStyle from 'src/constants/darkMapStyle.json';
import { Region } from 'src/constants/initialCoordinates';
import {
  resetSelectedPlace,
  setSelectedPlace,
} from 'src/redux/slices/places/slice';
import type { Place } from 'src/types';

import CustomMarkerIcon from './CustomMarkerIcon';

interface MapCardProps {
  data?: Place[];
  place?: Place;
  isInteractive?: boolean;
}
const MapCard = ({ data, place, isInteractive = true }: MapCardProps) => {
  const dispatch = useDispatch();
  const mapRef = useRef<MapView>(null);
  const onDetailPress = (card: Place) => {
    dispatch(setSelectedPlace(card));
  };
  const resetDetails = () => {
    dispatch(resetSelectedPlace());
  };
  useEffect(() => {
    if (!mapRef.current) return;

    if (place) {
      mapRef.current.animateToRegion(
        {
          latitude: place.coordinates.latitude,
          longitude: place.coordinates.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
        500,
      );
    } else if (data?.length) {
      mapRef.current.fitToCoordinates(
        data.map((item) => item.coordinates),
        {
          edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
          animated: true,
        },
      );
    } else {
      mapRef.current.animateToRegion(Region, 500);
    }

    return () => {
      dispatch(resetSelectedPlace());
    };
  }, [data, place, dispatch]);

  return (
    <View
      style={styles.container}
      pointerEvents={isInteractive ? 'auto' : 'none'}
    >
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        customMapStyle={darkMapStyle}
        onPress={(e) => {
          if (e.nativeEvent.action === 'press') {
            resetDetails();
          }
        }}
      >
        {place ? (
          <Marker
            key={place.id}
            coordinate={place.coordinates}
            onPress={() => onDetailPress(place)}
          >
            <CustomMarkerIcon />
          </Marker>
        ) : (
          data?.map((item) => (
            <Marker
              key={item.id}
              coordinate={item.coordinates}
              onPress={() => onDetailPress(item)}
            >
              <CustomMarkerIcon width={24} height={38} />
            </Marker>
          ))
        )}
      </MapView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, borderRadius: 22, overflow: 'hidden', margin: 5 },
  map: { flex: 1 },
});
export default MapCard;
