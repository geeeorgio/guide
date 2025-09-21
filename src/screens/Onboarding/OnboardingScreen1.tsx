import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import images from 'src/assets/images/places/images';
import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen1 = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();

  const imgs = [
    images['Blanc.png'],
    images['Conti.png'],
    images['Margaux.png'],
    images['Pape.png'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <CustomText extraStyle={styles.header}>Popular places</CustomText>
        <CustomText extraStyle={styles.description}>
          I have prepared for you a selection of places that are worth seeing at
          least once in your life: from the cozy cellars of Bordeaux to the
          sunny hills of Provence. In each of them you will find photos,
          coordinates and interesting details.
        </CustomText>
        <View style={styles.imageGrid}>
          <View style={styles.three}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Image
                key={index + 'aa2'}
                source={imgs[index]}
                style={styles.image}
              />
            ))}
          </View>
          <View style={styles.one}>
            <Image source={imgs[imgs.length - 1]} style={styles.imageOne} />
          </View>
        </View>
      </View>
      <CustomButton
        handlePress={() => navigation.navigate('OnboardingScreen2')}
        extraStyle={styles.button}
      >
        <CustomText extraStyle={styles.next}>Okey, next</CustomText>
      </CustomButton>
    </View>
  );
};

export default OnboardingScreen1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 50,
  },
  content: {
    flex: 1,
  },
  header: {
    fontWeight: 700,
    fontSize: 24,
    marginBottom: 9,
    textTransform: 'uppercase',
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  description: {
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 50,
  },
  imageGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  three: { flex: 1, gap: 9 },
  one: { flex: 1 },
  image: {
    width: '100%',
    height: 111,
    borderRadius: 15,
  },
  imageOne: { flex: 1, width: '100%', borderRadius: 15 },
  button: {
    backgroundColor: COLORS.accent,
    paddingVertical: 25,
    paddingHorizontal: 74,
    marginBottom: 24,
    alignSelf: 'center',
  },
  next: {
    color: COLORS.primaryDark,
    fontWeight: 600,
    fontSize: 20,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
});
