const googlePlacesApiKey = process.env.EXPO_PUBLIC_PLACES_API_KEY;

export const reverseGeocode = async (
  latitude: number,
  longitude: number
): Promise<string> => {
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googlePlacesApiKey}`
    );

    const data = await response.json();

    if (data.status === "OK" && data.results.length > 0) {
      return data.results[0].formatted_address;
    } else {
      throw new Error("No address found for the selected location");
    }
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    throw error;
  }
};
