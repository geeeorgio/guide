import React from 'react';
import { View } from 'react-native';

import {
  CustomButton,
  CustomIcon,
  CustomText,
  GradientContainer,
  InfoPannel,
} from 'src/components';
import { COLORS } from 'src/constants/colors';
import { handleShare } from 'src/utils/handleShare';

import { styles } from './styles';

const InfoScreen = () => {
  const onShare = () => handleShare();

  return (
    <View style={styles.container}>
      <InfoPannel>
        <CustomText extraStyle={styles.text}>
          I, Annette, invite you to the world of French wine and unforgettable
          moments. Here you will find the best places, stories and secrets that
          will make your trip special.
        </CustomText>
      </InfoPannel>

      <GradientContainer extraStyle={styles.btnWrapper}>
        <View style={styles.btns}>
          <CustomButton extraStyle={styles.share} handlePress={onShare}>
            <CustomText extraStyle={styles.btnText}>Share app</CustomText>
            <CustomIcon
              name="share"
              height={25}
              width={25}
              fill={COLORS.black}
            />
          </CustomButton>

          <CustomButton
            extraStyle={styles.rate}
            handlePress={() => console.log('first')}
          >
            <CustomText extraStyle={styles.btnText}>Rate app</CustomText>
          </CustomButton>
        </View>
      </GradientContainer>
    </View>
  );
};

export default InfoScreen;
