export interface BookingDraftPayload {
  driver_id: string;
  pickup_address: string;
  pickup_latitude: number;
  pickup_longitude: number;
  dropoff_address: string;
  dropoff_latitude: number;
  dropoff_longitude: number;
  quoted_minutes: number;
  quoted_fare_cents: number;
}

export interface CreatePaymentSheetRequest {
  name: string;
  email: string;
  booking: BookingDraftPayload;
}

export interface CreatePaymentSheetResponse {
  customer_id: string;
  ephemeral_key_secret: string;
  payment_intent_id: string;
  payment_intent_client_secret: string;
}

export interface FinalizeBookingRequest {
  payment_intent_id: string;
}

export interface FinalizeBookingResponse {
  success: boolean;
  ride: {
    id: string;
    rider_id: string;
    driver_id: string | null;
    ride_status: string;
    payment_status: string;
    stripe_payment_intent_id: string | null;
    pickup_address: string;
    dropoff_address: string;
    quoted_minutes: number;
    quoted_fare_cents: number;
    created_at: string;
  };
  payment: {
    id: string;
    status: string;
    amount_cents: number;
    provider_payment_intent_id: string | null;
  } | null;
  payment_intent: {
    id: string;
    client_secret: string | null;
    status: string;
  };
}
