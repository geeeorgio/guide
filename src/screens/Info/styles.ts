import { Platform, StyleSheet } from 'react-native';

import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  text: {
    textAlign: 'right',
    fontSize: 12,
    fontWeight: 600,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  btnWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  btns: {
    flexDirection: 'row',
    gap: 9,
    paddingVertical: 34,
  },
  share: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 33,
  },
  rate: {
    paddingVertical: 16,
    paddingHorizontal: 33,
  },
  btnText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: 600,
    fontFamily: Platform.OS === 'android' ? FONTS.mainBold : FONTS.main,
  },
});
