import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

interface LoadingStateProps {
  message?: string;
  size?: "small" | "large";
}

const LoadingState = ({
  message = "Carregando...",
  size = "small",
}: LoadingStateProps) => {
  return (
    <View className="flex flex-col items-center justify-center py-10">
      <ActivityIndicator size={size} color="#0286FF" />
      {message ? (
        <Text className="text-sm text-general-200 font-JakartaRegular mt-3">
          {message}
        </Text>
      ) : null}
    </View>
  );
};

export default LoadingState;
