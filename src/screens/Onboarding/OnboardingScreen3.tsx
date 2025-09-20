import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { useDispatch } from 'react-redux';

import images from 'src/assets/images/places/images';
import {
  CustomButton,
  CustomIcon,
  CustomText,
  GradientContainer,
} from 'src/components';
import { COLORS } from 'src/constants/colors';
import { FONTS } from 'src/constants/fonts';
import { completeOnboarding } from 'src/redux/slices/onboarding/slice';

const OnboardingScreen3 = () => {
  const dispatch = useDispatch();

  const img = images['Margaux.png'];

  const handleOnboardingEnd = () => {
    dispatch(completeOnboarding());
  };
  return (
    <View style={styles.container}>
      <View>
        <CustomText extraStyle={styles.header}>Save a favorite</CustomText>
        <CustomText extraStyle={styles.description}>
          To make sure you don't lose anything, you can save your favorite
          places to your personal collection. And my unique selection{' '}
          <CustomText extraStyle={styles.taste}>
            "Taste of the moment"
          </CustomText>{' '}
          will show you a new place every week that will make you fall in love
          with it from the first sip.
        </CustomText>
      </View>
      <GradientContainer>
        <View style={styles.gradiWrapper}>
          <View>
            <Image source={img} style={styles.cardImage} />
          </View>
          <View style={styles.ratingAndLikeContainer}>
            <View style={styles.starsContainer}>
              {Array.from({ length: 5 }).map((_, index) => (
                <CustomIcon
                  key={index}
                  name="star"
                  fill={COLORS.accent}
                  width={29}
                  height={29}
                />
              ))}
            </View>
            <CustomButton
              extraStyle={styles.fakeBtn}
              variant="secondary"
              handlePress={() => {}}
            >
              <CustomIcon
                name="SavedScreen"
                stroke={COLORS.primary}
                width={29}
                height={29}
              />
            </CustomButton>
          </View>
        </View>
      </GradientContainer>
      <CustomButton
        handlePress={handleOnboardingEnd}
        extraStyle={styles.button}
      >
        <CustomText extraStyle={styles.next}>Continue</CustomText>
      </CustomButton>
    </View>
  );
};

export default OnboardingScreen3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    justifyContent: 'space-between',
  },
  header: {
    fontWeight: 700,
    fontSize: 24,
    marginBottom: 9,
    textTransform: 'uppercase',
  },
  description: {
    fontWeight: 400,
    fontSize: 16,
  },
  taste: {
    fontWeight: 600,
    fontFamily: Platform.OS === 'android' ? FONTS.mainSemibold : FONTS.main,
  },
  gradiWrapper: { padding: 20, gap: 20 },
  cardImage: {
    width: '100%',
    height: 223,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  ratingAndLikeContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  fakeBtn: { padding: 15 },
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
