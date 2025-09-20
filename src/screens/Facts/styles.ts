import { Platform, StyleSheet } from 'react-native';

import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  contentWrapper: {
    width: '100%',
    marginTop: 34,
  },
  guideText: {
    fontSize: 14,
    fontWeight: 500,
    color: COLORS.white,
  },
  btn: {
    padding: 20,
    marginTop: 140,
  },
  btnText: {
    color: COLORS.primaryDark,
    fontWeight: 600,
    fontSize: 20,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  factCard: {
    padding: 20,
    width: '100%',
    alignItems: 'center',
  },
  factTitle: {
    fontWeight: '600',
    fontSize: 24,
    color: COLORS.white,
    marginBottom: 10,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  factText: {
    fontSize: 16,
    fontWeight: 500,
    color: COLORS.coordinatesTransparent,
    textAlign: 'center',
    marginBottom: 20,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  newFactBtn: {
    padding: 21,
  },
});
