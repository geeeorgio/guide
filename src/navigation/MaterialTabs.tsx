import { CustomMaterialBar } from 'src/components';
import { MaterialDetails, MaterialFacts } from 'src/screens/Place';
import type { Place } from 'src/types';
import { MaterialTab } from 'src/types';

interface MaterialTabsProps {
  place: Place;
  interestingFact?: string;
  funFact?: string;
  fromScreen?: string;
}

const MaterialTabs = ({
  place,
  interestingFact,
  funFact,
  fromScreen,
}: MaterialTabsProps) => {
  return (
    <MaterialTab.Navigator
      screenOptions={{ sceneStyle: { backgroundColor: 'transparent' } }}
      tabBar={(props) => <CustomMaterialBar {...props} />}
    >
      <MaterialTab.Screen
        name="Details"
        options={{ title: 'Description' }}
        component={MaterialDetails}
        initialParams={{ place, fromScreen }}
      />
      <MaterialTab.Screen
        name="Fact"
        options={{ title: funFact ? 'Fun fact' : 'Interesting fact' }}
        component={MaterialFacts}
        initialParams={{ funFact, interestingFact }}
      />
    </MaterialTab.Navigator>
  );
};

export default MaterialTabs;
