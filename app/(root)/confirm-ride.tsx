import { router } from "expo-router";
import { FlatList, View } from "react-native";

import CustomButton from "@/components/CustomButton";
import DriverCard from "@/components/DriverCard";
import RideLayout from "@/components/RideLayout";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import { useDriverStore } from "@/store";

const ConfirmRide = () => {
  const { drivers, selectedDriver, setSelectedDriver } = useDriverStore();
  const canContinue = Boolean(selectedDriver);
  const hasDrivers = drivers.length > 0;

  return (
    <RideLayout title="Escolha um motorista" snapPoints={["65%", "85%"]}>
      {!hasDrivers ? (
        <View className="flex-1 items-center justify-center py-10">
          <LoadingState message="Buscando motoristas disponíveis..." />
        </View>
      ) : (
        <FlatList
          data={drivers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DriverCard
              item={item}
              selected={selectedDriver}
              setSelected={() => setSelectedDriver(item.id)}
            />
          )}
          ListEmptyComponent={() => (
            <EmptyState
              title="Nenhum motorista encontrado"
              description="Tente novamente em alguns instantes."
            />
          )}
          ListFooterComponent={() => (
            <View className="mx-5 mt-10">
              <CustomButton
                title="Selecionar corrida"
                disabled={!canContinue}
                onPress={() => router.push("/(root)/book-ride")}
              />
            </View>
          )}
        />
      )}
    </RideLayout>
  );
};

export default ConfirmRide;
