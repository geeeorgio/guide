import { Platform, StyleSheet } from 'react-native';

import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  guideText: {
    fontSize: 14,
    fontWeight: '500',
  },
  contentWrapper: {
    flex: 1,
    marginTop: 80,
  },
  noSavedText: {
    fontSize: 20,
    fontWeight: 600,
    color: COLORS.white,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
});
