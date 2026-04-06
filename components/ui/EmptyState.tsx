import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

import { images } from "@/constants";

interface EmptyStateProps {
  title?: string;
  description?: string;
  image?: ImageSourcePropType;
}

const EmptyState = ({
  title = "Nada por aqui",
  description = "Nenhum resultado encontrado.",
  image,
}: EmptyStateProps) => {
  const source = image ?? images.noResult;

  return (
    <View className="flex flex-col items-center justify-center py-10 px-6">
      <Image
        source={source}
        className="w-40 h-40 mb-4"
        resizeMode="contain"
      />

      <Text className="text-base font-JakartaSemiBold text-center text-gray-800 mb-1">
        {title}
      </Text>

      <Text className="text-sm font-JakartaRegular text-center text-general-200">
        {description}
      </Text>
    </View>
  );
};

export default EmptyState;
