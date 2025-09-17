import React from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';

import type { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';

import { COLORS } from 'src/constants/colors';

const CustomMaterialBar = ({
  state,
  descriptors,
  navigation,
  position,
}: MaterialTopTabBarProps) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        const inputRange = state.routes.map((_, i) => i);
        const opacity = position.interpolate({
          inputRange,
          outputRange: inputRange.map((i) => (i === index ? 1 : 0.5)),
        });

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
          >
            <Animated.Text
              style={[
                styles.label,
                {
                  opacity,
                },
              ]}
            >
              {label.toString()}
            </Animated.Text>
            {isFocused && <Animated.View style={styles.indicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomMaterialBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingBottom: 18.5,
    gap: 15,
  },
  label: {
    fontWeight: 500,
    fontSize: 12,
    color: COLORS.white,
  },
  indicator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.white,
    marginTop: 7.5,
  },
});
