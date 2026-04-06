import { useStripe } from "@stripe/stripe-react-native";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Text, View } from "react-native";
import { ReactNativeModal } from "react-native-modal";

import CustomButton from "@/components/CustomButton";
import { images } from "@/constants";
import {
  confirmBooking,
  preparePaymentSheet,
} from "@/services/payment-service";
import { validateBookingData } from "@/services/ride-service";
import { useSupabaseSession } from "@/lib/supabase-session";
import { useLocationStore } from "@/store";
import { PaymentProps } from "@/types/type";

const Payment = ({
  fullName,
  email,
  amount,
  driverId,
  rideTime,
}: PaymentProps) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const { user } = useSupabaseSession();
  const {
    userAddress,
    userLongitude,
    userLatitude,
    destinationLatitude,
    destinationAddress,
    destinationLongitude,
  } = useLocationStore();
  const userId = user?.id;
  const [success, setSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  const openPaymentSheet = async () => {
    const validation = validateBookingData({
      userId,
      email,
      userAddress,
      destinationAddress,
      userLatitude,
      userLongitude,
      destinationLatitude,
      destinationLongitude,
      amount,
    });

    if (!validation.valid) {
      Alert.alert("Erro", validation.error!);
      return;
    }

    setProcessing(true);

    try {
      const quotedFareCents = Math.round(Number(amount) * 100);

      const { paymentSheet, initConfig } = await preparePaymentSheet({
        fullName: fullName || email.split("@")[0],
        email,
        driverId,
        userAddress: userAddress!,
        userLatitude: userLatitude!,
        userLongitude: userLongitude!,
        destinationAddress: destinationAddress!,
        destinationLatitude: destinationLatitude!,
        destinationLongitude: destinationLongitude!,
        rideTimeMinutes: Math.round(rideTime),
        quotedFareCents,
      });

      const { error: initError } = await initPaymentSheet(initConfig);

      if (initError) {
        throw new Error(initError.message);
      }

      const { error } = await presentPaymentSheet();

      if (error) {
        Alert.alert(`Código: ${error.code}`, error.message);
        return;
      }

      await confirmBooking(paymentSheet.payment_intent_id);

      setSuccess(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro no pagamento.";
      Alert.alert("Erro", message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <CustomButton
        title="Confirmar corrida"
        className="my-10"
        disabled={processing}
        onPress={openPaymentSheet}
      />

      <ReactNativeModal
        isVisible={success}
        onBackdropPress={() => setSuccess(false)}
      >
        <View className="flex flex-col items-center justify-center bg-white p-7 rounded-2xl">
          <Image source={images.check} className="w-28 h-28 mt-5" />

          <Text className="text-2xl text-center font-JakartaBold mt-5">
            Corrida reservada com sucesso
          </Text>

          <Text className="text-md text-general-200 font-JakartaRegular text-center mt-3">
            Obrigado pela sua reserva. Sua corrida foi confirmada. Tenha uma boa
            viagem!
          </Text>

          <CustomButton
            title="Voltar ao início"
            onPress={() => {
              setSuccess(false);
              router.push("/(root)/(tabs)/home");
            }}
            className="mt-5"
          />
        </View>
      </ReactNativeModal>
    </>
  );
};

export default Payment;
