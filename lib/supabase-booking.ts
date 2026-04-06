import { getSupabaseClient } from "@/lib/supabase";
import type {
  CreatePaymentSheetRequest,
  CreatePaymentSheetResponse,
  FinalizeBookingRequest,
  FinalizeBookingResponse,
} from "@/types/api";

const getInvokeErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected Edge Function error.";
};

export const createPaymentSheet = async (
  payload: CreatePaymentSheetRequest,
) => {
  const { data, error } = await getSupabaseClient().functions.invoke(
    "create-payment-sheet",
    {
      body: payload,
    },
  );

  if (error) {
    throw new Error(getInvokeErrorMessage(error));
  }

  return data as CreatePaymentSheetResponse;
};

export const finalizeBooking = async (payload: FinalizeBookingRequest) => {
  const { data, error } = await getSupabaseClient().functions.invoke(
    "finalize-booking",
    {
      body: payload,
    },
  );

  if (error) {
    throw new Error(getInvokeErrorMessage(error));
  }

  return data as FinalizeBookingResponse;
};
