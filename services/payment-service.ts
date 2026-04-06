import { createPaymentSheet, finalizeBooking } from "@/lib/supabase-booking";
import type {
  CreatePaymentSheetRequest,
  CreatePaymentSheetResponse,
} from "@/types/api";

export interface PaymentFlowInput {
  fullName: string;
  email: string;
  driverId: string;
  userAddress: string;
  userLatitude: number;
  userLongitude: number;
  destinationAddress: string;
  destinationLatitude: number;
  destinationLongitude: number;
  rideTimeMinutes: number;
  quotedFareCents: number;
}

export interface PaymentSheetData {
  paymentSheet: CreatePaymentSheetResponse;
  initConfig: {
    merchantDisplayName: string;
    customerId: string;
    customerEphemeralKeySecret: string;
    paymentIntentClientSecret: string;
    defaultBillingDetails: { name: string; email: string };
    returnURL: string;
  };
}

/**
 * Prepare the payment sheet by calling the Edge Function and returning
 * the configuration needed by Stripe's initPaymentSheet.
 */
export const preparePaymentSheet = async (
  input: PaymentFlowInput,
): Promise<PaymentSheetData> => {
  const request: CreatePaymentSheetRequest = {
    name: input.fullName || input.email.split("@")[0],
    email: input.email,
    booking: {
      driver_id: input.driverId,
      pickup_address: input.userAddress,
      pickup_latitude: input.userLatitude,
      pickup_longitude: input.userLongitude,
      dropoff_address: input.destinationAddress,
      dropoff_latitude: input.destinationLatitude,
      dropoff_longitude: input.destinationLongitude,
      quoted_minutes: input.rideTimeMinutes,
      quoted_fare_cents: input.quotedFareCents,
    },
  };

  const paymentSheet = await createPaymentSheet(request);

  return {
    paymentSheet,
    initConfig: {
      merchantDisplayName: "MacuxiGO",
      customerId: paymentSheet.customer_id,
      customerEphemeralKeySecret: paymentSheet.ephemeral_key_secret,
      paymentIntentClientSecret: paymentSheet.payment_intent_client_secret,
      defaultBillingDetails: {
        name: input.fullName || input.email.split("@")[0],
        email: input.email,
      },
      returnURL: "macuxigo://book-ride",
    },
  };
};

/**
 * Finalize the booking after payment has been confirmed client-side.
 */
export const confirmBooking = async (paymentIntentId: string) => {
  return finalizeBooking({ payment_intent_id: paymentIntentId });
};
