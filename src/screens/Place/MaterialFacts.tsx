import React from 'react';
import { StyleSheet, View } from 'react-native';

import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

import { CustomButton, CustomIcon, CustomText } from 'src/components';
import { COLORS } from 'src/constants/colors';
import type { MaterialParamsList } from 'src/types';
import { handleShare } from 'src/utils/handleShare';

type MaterialFactsRoteProps = RouteProp<MaterialParamsList, 'Fact'>;

const MaterialFacts = () => {
  const route = useRoute<MaterialFactsRoteProps>();
  const onShare = () => handleShare();

  const { funFact, interestingFact } = route.params;

  return (
    <View style={styles.container}>
      <CustomText extraStyle={styles.text}>
        {funFact || interestingFact}
      </CustomText>
      <CustomButton extraStyle={styles.btn} handlePress={onShare}>
        <CustomIcon
          name="share"
          width={25}
          height={25}
          fill={COLORS.primaryDark}
        />
      </CustomButton>
    </View>
  );
};

export default MaterialFacts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 18,
  },
  text: { fontWeight: 500, fontSize: 12 },
  btn: { padding: 15, alignSelf: 'flex-start' },
});
