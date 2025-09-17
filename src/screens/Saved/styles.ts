import { StyleSheet } from 'react-native';

import { COLORS } from 'src/constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  guideText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  contentWrapper: {
    flex: 1,
    marginTop: 80,
  },
  noSavedText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.semiTransparentWhite,
  },
});
