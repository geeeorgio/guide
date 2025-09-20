import { useSelector } from 'react-redux';

import Layout from 'src/components/layout/Layout';
import { selectOnbpardingDone } from 'src/redux/slices/onboarding/selectors';
import { RootStack } from 'src/types';

import MainTabsNavigator from './MainTabsNavigator';
import OnboardingNavigator from './OnboardingNavigator';

const RootNavigator = () => {
  const isOnboardingDone = useSelector(selectOnbpardingDone);

  return (
    <Layout>
      <RootStack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: 'transparent' },
        }}
      >
        {isOnboardingDone ? (
          <RootStack.Screen name="MainTabs" component={MainTabsNavigator} />
        ) : (
          <RootStack.Screen
            name="OnboardingStack"
            component={OnboardingNavigator}
          />
        )}
      </RootStack.Navigator>
    </Layout>
  );
};

export default RootNavigator;
