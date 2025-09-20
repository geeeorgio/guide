import type { ReactNode } from 'react';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { COLORS } from 'src/constants/colors';

import GradientContainer from './GradientContainer';

interface InfoPannelProps {
  children: ReactNode;
}

const InfoPannel = ({ children }: InfoPannelProps) => {
  return (
    <GradientContainer extraStyle={styles.main}>
      <View style={styles.container}>
        <View style={styles.imgWrapper}>
          <Image
            style={styles.guideImg}
            source={require('../../assets/images/ASSISTANT2.png')}
            resizeMode="cover"
          />
        </View>

        <View style={styles.textContainer}>
          {children}
          <View style={styles.logoWrapper}>
            <Image
              style={styles.logoImg}
              source={require('../../assets/images/LOGO2.png')}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>
    </GradientContainer>
  );
};

export default InfoPannel;

const styles = StyleSheet.create({
  main: {
    marginVertical: 20,
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'flex-end',
  },
  imgWrapper: {
    flex: 1,
  },
  guideImg: {
    zIndex: 1,
    flex: 1,
    width: '100%',
    aspectRatio: 253 / 353,
    marginLeft: -12,
    transform: [{ rotateY: '180deg' }],
    borderRadius: 22,
  },
  textContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingTop: 27,
    paddingRight: 14,
    paddingBottom: 23,
    marginLeft: 144,
    gap: 56,
  },
  logoWrapper: {
    alignSelf: 'flex-end',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.44,
    shadowRadius: 6.27,

    elevation: 10,
  },
  logoImg: {
    width: 164,
    height: 164,
    borderRadius: 22,
  },
});
