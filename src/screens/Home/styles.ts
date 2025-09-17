import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, gap: 24 },
  mapWrapper: { width: '100%', height: 291 },
  mapExpandedWrapper: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 0,
    zIndex: 1,
  },
});
