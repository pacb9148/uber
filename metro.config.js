const { getDefaultConfig } = require("expo/metro-config");

// eslint-disable-next-line no-undef
const config = getDefaultConfig(__dirname);

// Web-specific configuration
config.resolver.sourceExts = process.env.EXPO_USE_WEB_PLATFORM
  ? ["web.tsx", "web.ts", "web.js", "tsx", "ts", "js", "json"]
  : ["native.tsx", "native.ts", "native.js", "tsx", "ts", "js", "json"];

// Resolve react-native imports to react-native-web
config.resolver.extraNodeModules = {
  "react-native": require.resolve("react-native-web"),
  "react-native-maps": require.resolve(
    "./web-polyfills/react-native-maps-web.js",
  ),
};

module.exports = config;
