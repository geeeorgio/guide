import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen2 = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  return (
    <View style={styles.container}>
      <View>
        <CustomText extraStyle={styles.header}>Interesting facts</CustomText>
        <CustomText extraStyle={styles.description}>
          And I will also share the stories and secrets of French regions. You
          will learn why wine from one hill can differ from wine from the next,
          and how local traditions affect its taste.
        </CustomText>
      </View>

      <Image
        source={require('../../assets/images/LOGO2.png')}
        style={styles.logoImage}
      />
      <CustomButton
        handlePress={() => navigation.navigate('OnboardingScreen3')}
        extraStyle={styles.button}
      >
        <CustomText extraStyle={styles.next}>Continue</CustomText>
      </CustomButton>
    </View>
  );
};

export default OnboardingScreen2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    justifyContent: 'space-between',
  },
  header: {
    fontWeight: '700',
    fontSize: 24,
    marginBottom: 9,
    textTransform: 'uppercase',
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  description: {
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 70,
  },
  logoImage: {
    width: '100%',
    height: 340,
    borderRadius: 44,
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: 15,
    paddingVertical: 25,
    paddingHorizontal: 81,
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
