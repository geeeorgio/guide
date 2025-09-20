import React from 'react';
import { Pressable, View } from 'react-native';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { GradientContainer, GuidePannel, MapCard } from 'src/components';
import { selectPlaces } from 'src/redux/slices/places/selectors';
import type { HomeNavParamsList } from 'src/types/navigation/home';

import { styles } from './styles';

const HomeScreen = () => {
  const navigation = useNavigation<StackNavigationProp<HomeNavParamsList>>();

  const places = useSelector(selectPlaces);

  const handleMapExpand = () => {
    navigation.navigate('MainMap');
  };

  return (
    <View style={styles.container}>
      <GuidePannel />

      <GradientContainer extraStyle={styles.mapWrapper}>
        <Pressable style={{ flex: 1 }} onPress={handleMapExpand}>
          <MapCard data={places} isInteractive={false} />
        </Pressable>
      </GradientContainer>
    </View>
  );
};

export default HomeScreen;
