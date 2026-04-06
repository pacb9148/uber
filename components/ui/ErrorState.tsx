import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({
  message = "Algo deu errado. Tente novamente.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <View className="flex flex-col items-center justify-center py-10 px-6">
      <View className="w-16 h-16 rounded-full bg-red-50 items-center justify-center mb-4">
        <Text className="text-3xl">⚠️</Text>
      </View>

      <Text className="text-base font-JakartaSemiBold text-center text-gray-800 mb-2">
        Erro
      </Text>

      <Text className="text-sm font-JakartaRegular text-center text-general-200 mb-4">
        {message}
      </Text>

      {onRetry ? (
        <TouchableOpacity
          onPress={onRetry}
          className="bg-primary-500 px-6 py-3 rounded-full"
          activeOpacity={0.7}
        >
          <Text className="text-white font-JakartaSemiBold text-sm">
            Tentar novamente
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default ErrorState;
