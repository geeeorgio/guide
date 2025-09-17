import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { Region } from 'src/constants/initialCoordinates';
import type { Place } from 'src/types';
import type { Coordinates } from 'src/types/map/coordinates';

interface MapCardProps {
  data?: Place[];
  coords?: Coordinates;
  place?: Place;
  onMarkerPress?: (place: Place) => void;
  onDetailPress?: (place: Place) => void;
}

const MapCard = ({
  data,
  coords,
  place,
  onMarkerPress,
  onDetailPress,
}: MapCardProps) => {
  const coordinates = coords ?? Region;

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={coordinates}>
        {place ? (
          <Marker
            key={place.id}
            coordinate={place.coordinates}
            title={place.name}
            description={place.description}
            onPress={() => onMarkerPress?.(place)}
          />
        ) : (
          data?.map((item) => (
            <Marker
              key={item.id}
              coordinate={item.coordinates}
              title={item.name}
              description={item.description}
              onPress={() => onDetailPress?.(item)}
            />
          ))
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 22,
    overflow: 'hidden',
    margin: 5,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default MapCard;
