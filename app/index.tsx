import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import { useSupabaseSession } from "@/lib/supabase-session";

const Page = () => {
  const { loading, user } = useSupabaseSession();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="small" color="#000" />
      </View>
    );
  }

  if (user) return <Redirect href="/(root)/(tabs)/home" />;

  return <Redirect href="/(auth)/welcome" />;
};

export default Page;
