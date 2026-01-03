// Central polyfill for native modules
// These will be conditionally loaded on web platform

if (typeof window !== "undefined" && process.env.EXPO_USE_WEB_PLATFORM) {
  // Mock expo-location
  global.expo_location = {
    getCurrentPositionAsync: async () => ({
      coords: {
        latitude: 37.7749,
        longitude: -122.4194,
        accuracy: 1,
      },
    }),
    requestForegroundPermissionsAsync: async () => ({ status: "granted" }),
  };

  // Mock stripe payment sheet
  global.stripe_payment_sheet = {
    initPaymentSheet: async () => ({ paymentOption: null }),
    presentPaymentSheet: async () => ({ error: null }),
  };

  // Mock expo-local-authentication
  global.expo_auth = {
    authenticateAsync: async () => ({ success: true }),
    isEnrolledAsync: async () => true,
  };

  console.log("Web polyfills loaded successfully");
}
