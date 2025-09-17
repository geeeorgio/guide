import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  return (
    <View style={styles.container}>
      <CustomText extraStyle={styles.header}>BONJOUR!</CustomText>
      <CustomText extraStyle={styles.welcome}>
        My name is Annette, and I will be your guide on a journey through the
        wine regions of France. We will visit the most famous wineries,
        picturesque villages and castles, where every drop of wine has its own
        story.
      </CustomText>
      <Image
        source={require('../../assets/images/ASSISTANT2.png')}
        style={styles.assistantImage}
      />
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

    justifyContent: 'space-between',
  },
  header: {
    fontWeight: '700',
    fontSize: 24,
    textTransform: 'uppercase',
  },
  welcome: {
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 20,
  },
  assistantImage: {
    width: '100%',
    height: 'auto',
    aspectRatio: 1,
    resizeMode: 'contain',
  },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    paddingVertical: 15,
    marginBottom: 40,
  },
  niceToMeet: {
    color: COLORS.primaryDark,
    fontWeight: 600,
    fontSize: 20,
  },
});
