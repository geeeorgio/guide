import React, { useState } from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

import {
  CustomButton,
  CustomText,
  GradientContainer,
  GuidePannel,
} from 'src/components';
import { selectFacts } from 'src/redux/slices/facts/selectors';
import { handleShare } from 'src/utils/handleShare';

import { styles } from './styles';

const FactsScreen = () => {
  const onShare = handleShare;
  const facts = useSelector(selectFacts);

  const [isCardVisible, setIsCardVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [currentFact, setCurrentFact] = useState('');

  const getNewFact = () => {
    if (facts.length === 0) {
      setCurrentFact('No facts available. Please add some!');
      setIsCardVisible(true);
      return;
    }

    const randomIndex = Math.floor(Math.random() * facts.length);
    setCurrentFact(facts[randomIndex]);
    setIsCardVisible(true);
    setCount((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <GuidePannel>
        <CustomText extraStyle={styles.guideText}>
          I have prepared fascinating stories about wine and regions for you.
        </CustomText>
      </GuidePannel>

      <View style={styles.contentWrapper}>
        {!isCardVisible ? (
          <CustomButton extraStyle={styles.btn} handlePress={getNewFact}>
            <CustomText extraStyle={styles.btnText}>Get a new story</CustomText>
          </CustomButton>
        ) : (
          <GradientContainer>
            <View style={styles.factCard}>
              <CustomText extraStyle={styles.factTitle}>
                {`#${count} Fact`}
              </CustomText>
              <CustomText extraStyle={styles.factText}>
                {currentFact}
              </CustomText>

              <View style={styles.btnContainer}>
                <CustomButton
                  extraStyle={styles.newFactBtn}
                  handlePress={getNewFact}
                >
                  <CustomText extraStyle={styles.btnText}>New fact</CustomText>
                </CustomButton>
                <CustomButton
                  extraStyle={styles.newFactBtn}
                  handlePress={onShare}
                >
                  <CustomText extraStyle={styles.btnText}>Share</CustomText>
                </CustomButton>
              </View>
            </View>
          </GradientContainer>
        )}
      </View>
    </View>
  );
};

export default FactsScreen;
