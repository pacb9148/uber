import { StripeProvider } from "@stripe/stripe-react-native";
import { Image, Text, View } from "react-native";

import Payment from "@/components/Payment";
import RideLayout from "@/components/RideLayout";
import EmptyState from "@/components/ui/EmptyState";
import { icons } from "@/constants";
import { useSupabaseSession } from "@/lib/supabase-session";
import { formatTime } from "@/lib/utils";
import { findDriverById } from "@/services/ride-service";
import { useDriverStore, useLocationStore } from "@/store";

const BookRide = () => {
  const { user } = useSupabaseSession();
  const { userAddress, destinationAddress } = useLocationStore();
  const { drivers, selectedDriver } = useDriverStore();

  const driverDetails = findDriverById(drivers, selectedDriver);

  if (!driverDetails) {
    return (
      <RideLayout title="Reservar corrida">
        <EmptyState
          title="Nenhum motorista selecionado"
          description="Selecione um motorista antes de continuar para o pagamento."
        />
      </RideLayout>
    );
  }

  return (
    <StripeProvider
      publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
      merchantIdentifier="merchant.com.macuxigo"
      urlScheme="macuxigo"
    >
      <RideLayout title="Reservar corrida">
        <>
          <Text className="text-xl font-JakartaSemiBold mb-3">
            Informações da corrida
          </Text>

          <View className="flex flex-col w-full items-center justify-center mt-10">
            <Image
              source={
                driverDetails.profile_image_url
                  ? { uri: driverDetails.profile_image_url }
                  : icons.profile
              }
              className="w-28 h-28 rounded-full"
            />

            <View className="flex flex-row items-center justify-center mt-5 space-x-2">
              <Text className="text-lg font-JakartaSemiBold">
                {driverDetails.title}
              </Text>

              <View className="flex flex-row items-center space-x-0.5">
                <Image
                  source={icons.star}
                  className="w-5 h-5"
                  resizeMode="contain"
                />
                <Text className="text-lg font-JakartaRegular">
                  {driverDetails.rating}
                </Text>
              </View>
            </View>
          </View>

          <View className="flex flex-col w-full items-start justify-center py-3 px-5 rounded-3xl bg-general-600 mt-5">
            <View className="flex flex-row items-center justify-between w-full border-b border-white py-3">
              <Text className="text-lg font-JakartaRegular">
                Valor da corrida
              </Text>
              <Text className="text-lg font-JakartaRegular text-[#0CC25F]">
                ${driverDetails.price}
              </Text>
            </View>

            <View className="flex flex-row items-center justify-between w-full border-b border-white py-3">
              <Text className="text-lg font-JakartaRegular">
                Tempo estimado
              </Text>
              <Text className="text-lg font-JakartaRegular">
                {formatTime(driverDetails.time!)}
              </Text>
            </View>

            <View className="flex flex-row items-center justify-between w-full py-3">
              <Text className="text-lg font-JakartaRegular">Assentos</Text>
              <Text className="text-lg font-JakartaRegular">
                {driverDetails.car_seats}
              </Text>
            </View>
          </View>

          <View className="flex flex-col w-full items-start justify-center mt-5">
            <View className="flex flex-row items-center justify-start mt-3 border-t border-b border-general-700 w-full py-3">
              <Image source={icons.to} className="w-6 h-6" />
              <Text className="text-lg font-JakartaRegular ml-2">
                {userAddress}
              </Text>
            </View>

            <View className="flex flex-row items-center justify-start border-b border-general-700 w-full py-3">
              <Image source={icons.point} className="w-6 h-6" />
              <Text className="text-lg font-JakartaRegular ml-2">
                {destinationAddress}
              </Text>
            </View>
          </View>

          <Payment
            fullName={user?.user_metadata?.full_name || "Passageiro"}
            email={user?.email || ""}
            amount={driverDetails.price!}
            driverId={driverDetails.id}
            rideTime={driverDetails.time!}
          />
        </>
      </RideLayout>
    </StripeProvider>
  );
};

export default BookRide;
