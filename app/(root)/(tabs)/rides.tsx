import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import RideCard from "@/components/RideCard";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useRideHistory } from "@/lib/supabase-queries";
import { useSupabaseSession } from "@/lib/supabase-session";

const Rides = () => {
  const { user } = useSupabaseSession();
  const { data: recentRides, loading, error } = useRideHistory(user?.id);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <LoadingState message="Carregando histórico..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={recentRides}
        renderItem={({ item }) => <RideCard ride={item} />}
        keyExtractor={(item, index) => item.ride_id ?? index.toString()}
        className="px-5"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListEmptyComponent={() => (
          <View className="flex flex-col items-center justify-center">
            {error ? (
              <ErrorState message={error} />
            ) : (
              <EmptyState
                title="Nenhuma corrida"
                description="Seu histórico de corridas aparecerá aqui."
              />
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Rides;
