import type { ReactNode } from 'react';
import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';

import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';

import CustomText from './CustomText';
import GradientContainer from './GradientContainer';

interface GuidePannelProps {
  children?: ReactNode;
}

const GuidePannel = ({ children }: GuidePannelProps) => {
  return (
    <View style={styles.container}>
      <GradientContainer extraStyle={styles.gradientBackground}>
        <View style={styles.transparentWrapper}>
          <CustomText extraStyle={styles.guide}>Your guide</CustomText>
          <CustomText extraStyle={[styles.guide, styles.guideTransparent]}>
            Your guide
          </CustomText>
          <CustomText extraStyle={[styles.guide, styles.guideMaxTransparent]}>
            Your guide
          </CustomText>
        </View>
      </GradientContainer>

      <View style={styles.contentRow}>
        <Image
          style={styles.guideImg}
          source={require('../../assets/images/ASSISTANT2.png')}
          resizeMode="cover"
        />

        <View style={styles.content}>
          {children || <CustomText extraStyle={styles.text}>Annete</CustomText>}
          <View style={styles.logoWrapper}>
            <Image
              style={styles.logoImg}
              source={require('../../assets/images/LOGO2.png')}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default GuidePannel;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
  },
  gradientBackground: {
    position: 'absolute',
    top: 84,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  transparentWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 18,
  },
  guide: {
    color: COLORS.semiTransparentWhite,
    fontWeight: 600,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
    fontSize: 48,
    textTransform: 'uppercase',
  },
  guideTransparent: {
    color: COLORS.transparentWhite,
  },
  guideMaxTransparent: {
    color: COLORS.maxTransparentWhite,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingRight: 18,
    paddingTop: 20,
    zIndex: 2,
  },
  guideImg: {
    flex: 1,
    width: '100%',
    aspectRatio: 208 / 288,
    transform: [{ rotateY: '180deg' }],
    borderBottomLeftRadius: 28,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  text: {
    textAlign: 'right',
    fontSize: 24,
    fontWeight: 500,
    fontFamily: Platform.OS === 'android' ? FONTS.mainMedium : FONTS.main,
    color: COLORS.white,
  },
  logoWrapper: {
    alignItems: 'flex-end',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,

    elevation: 6,
    marginTop: 16,
  },
  logoImg: {
    width: 66,
    height: 66,
    borderRadius: 22,
  },
});
