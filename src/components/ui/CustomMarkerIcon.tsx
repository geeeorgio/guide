import React from 'react';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface CustomMarkerIconProps {
  width?: number;
  height?: number;
  fill?: string;
}

const CustomMarkerIcon = ({
  width = 36,
  height = 61,
  fill = 'url(#a)',
}: CustomMarkerIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 36 61" fill="none">
    <Path
      fill={fill}
      d="M.9 17.156c0-4.55 1.802-8.914 5.008-12.131A17.072 17.072 0 0 1 18 0c4.535 0 8.885 1.808 12.091 5.025A17.185 17.185 0 0 1 35.1 17.156c0 4.55-1.802 8.914-5.009 12.132A17.071 17.071 0 0 1 18 34.312a17.072 17.072 0 0 1-12.091-5.024A17.185 17.185 0 0 1 .9 17.156ZM18 9.531c1.045 0 1.9-.858 1.9-1.906A1.909 1.909 0 0 0 18 5.719c-6.294 0-11.4 5.123-11.4 11.437 0 1.049.855 1.907 1.9 1.907s1.9-.858 1.9-1.907c0-4.205 3.408-7.625 7.6-7.625Zm-3.8 47.657V37.779c2.513.461 5.088.461 7.6 0v19.408A3.802 3.802 0 0 1 18 61a3.802 3.802 0 0 1-3.8-3.813Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1="-45.531"
        x2="18.84"
        y1="-146.52"
        y2="60.739"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#020B65" />
        <Stop offset="1" stopColor="#fff" />
      </LinearGradient>
    </Defs>
  </Svg>
);

export default CustomMarkerIcon;
