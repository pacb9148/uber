// Web polyfill for react-native-maps
// Maps native functionality to browser Google Maps API

import React from "react";
import { View, Text } from "react-native";

// Mock MapView for web
export const MapView = ({ children, style, ...props }) => {
  return (
    <View style={style}>
      <Text>Map functionality requires Google Maps API setup</Text>
      {children}
    </View>
  );
};

// Mock Marker
export const Marker = ({ children }) => {
  return <View>{children}</View>;
};

export const PROVIDER_GOOGLE = "google";

// Mock region change handler
export const onRegionChange = () => {};

export default {
  MapView,
  Marker,
  PROVIDER_GOOGLE,
  onRegionChange,
};
