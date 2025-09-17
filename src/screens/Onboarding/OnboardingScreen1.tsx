import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { CustomButton, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import type { OnboardingNavigationProp } from 'src/types/navigation/onboarding';

const OnboardingScreen1 = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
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
                source={require('../../assets/images/places/ChampagneTaittinger.png')}
                style={styles.image}
              />
            ))}
          </View>
          <View style={styles.one}>
            <Image
              source={require('../../assets/images/places/MaisonVeuveClicquot.png')}
              style={styles.imageOne}
            />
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
    fontWeight: '700',
    fontSize: 24,
    marginBottom: 20,
  },
  description: {
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 30,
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
    borderRadius: 50,
    paddingVertical: 15,
    marginBottom: 40,
  },
  next: { color: COLORS.primaryDark, fontWeight: 600, fontSize: 20 },
});
