import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen2 = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  return (
    <View style={styles.container}>
      <CustomText extraStyle={styles.header}>Interesting facts</CustomText>
      <CustomText extraStyle={styles.description}>
        And I will also share the stories and secrets of French regions. You
        will learn why wine from one hill can differ from wine from the next,
        and how local traditions affect its taste.
      </CustomText>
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
    marginBottom: 20,
  },
  description: {
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 30,
  },
  logoImage: {
    width: '100%',
    height: 340,
    borderRadius: 44,
    resizeMode: 'cover',
    marginBottom: 20,
  },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    paddingVertical: 15,
    marginBottom: 40,
  },
  next: { color: COLORS.primaryDark, fontWeight: 600, fontSize: 20 },
});
