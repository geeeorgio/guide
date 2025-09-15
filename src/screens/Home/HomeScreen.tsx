import React from 'react';
import { View } from 'react-native';

import { CustomText, GradientContainer, GuidePannel } from 'src/components';

import { styles } from './styles';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <GuidePannel />

      <GradientContainer extraStyle={styles.mapWrapper}>
        <View>
          <CustomText extraStyle={{ color: 'white' }}>Map</CustomText>
        </View>
      </GradientContainer>
    </View>
  );
};

export default HomeScreen;
