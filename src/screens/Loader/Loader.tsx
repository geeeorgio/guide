import React from 'react';
import { View } from 'react-native';

import { LogoImg } from 'src/components';

import { styles } from './styles';

const Loader = () => {
  return (
    <View style={styles.container}>
      <LogoImg />
    </View>
  );
};

export default Loader;
