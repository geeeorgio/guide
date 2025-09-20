import React from 'react';
import { ImageBackground, Platform, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  return (
    <View style={styles.container}>
      <View>
        <CustomText extraStyle={styles.header}>BONJOUR!</CustomText>
        <CustomText extraStyle={styles.welcome}>
          My name is Annette, and I will be your guide on a journey through the
          wine regions of France. We will visit the most famous wineries,
          picturesque villages and castles, where every drop of wine has its own
          story.
        </CustomText>
      </View>

      <ImageBackground
        source={require('../../assets/images/ASSISTANT2.png')}
        style={styles.assistantImage}
      ></ImageBackground>
      <CustomButton
        handlePress={() => navigation.navigate('OnboardingScreen1')}
        extraStyle={styles.button}
      >
        <CustomText extraStyle={styles.niceToMeet}>
          Nice to meet you!
        </CustomText>
      </CustomButton>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    position: 'relative',
    justifyContent: 'space-between',
  },
  header: {
    fontWeight: '700',
    fontSize: 24,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
    textTransform: 'uppercase',
    marginBottom: 9,
  },
  welcome: {
    fontWeight: 400,
    fontSize: 16,
  },
  assistantImage: {
    width: '100%',
    height: 545,
    position: 'absolute',
    bottom: 0,
  },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: 15,
    paddingVertical: 25,
    paddingHorizontal: 38,
    marginBottom: 24,
    alignSelf: 'center',
  },
  niceToMeet: {
    color: COLORS.primaryDark,
    fontWeight: 600,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
    fontSize: 20,
  },
});
