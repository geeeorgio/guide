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
      <GradientContainer extraStyle={styles.gradientContainer}>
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

      <View style={styles.overlayContainer}>
        <Image
          style={styles.guideImg}
          source={require('../../assets/images/ASSISTANT2.png')}
          resizeMode="cover"
        />

        <View style={styles.content}>
          {children || (
            <CustomText extraStyle={styles.text}>Annette</CustomText>
          )}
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
    width: '100%',
    height: 288,
    position: 'relative',
  },
  gradientContainer: {
    ...StyleSheet.absoluteFillObject,
    marginTop: 84,
  },
  transparentWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
  },
  guide: {
    color: COLORS.semiTransparentWhite,
    fontWeight: '600',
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
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    zIndex: 2,
  },
  guideImg: {
    position: 'absolute',
    left: -5,
    bottom: 0,
    height: '100%',
    width: '65%',
    transform: [{ rotateY: '180deg' }],
  },
  content: {
    flex: 1,
    marginLeft: '55%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 16,
    paddingRight: 18,
  },
  text: {
    textAlign: 'right',
    fontSize: 24,
    fontWeight: '500',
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
