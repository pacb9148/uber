import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { createAdminClient, requireUser } from "../_shared/supabase.ts";
import { stripe } from "../_shared/stripe.ts";

interface FinalizeBookingRequest {
  payment_intent_id: string;
}

const parseMetadataNumber = (value: string | undefined, field: string) => {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${field} in payment metadata.`);
  }

  return parsed;
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const user = await requireUser(request.headers.get("Authorization"));
    const { payment_intent_id } =
      (await request.json()) as FinalizeBookingRequest;

    if (!payment_intent_id) {
      return jsonResponse({ error: "Missing payment_intent_id." }, 400);
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(payment_intent_id);

    if (!paymentIntent || paymentIntent.metadata.rider_id !== user.id) {
      return jsonResponse({ error: "Payment intent does not belong to user." }, 403);
    }

    if (paymentIntent.status !== "succeeded") {
      return jsonResponse(
        {
          error: `Payment intent is not finalized. Current status: ${paymentIntent.status}.`,
        },
        409,
      );
    }

    const admin = createAdminClient();

    const { data: existingRide, error: existingRideError } = await admin
      .from("rides")
      .select(
        "id, rider_id, driver_id, ride_status, payment_status, stripe_payment_intent_id, pickup_address, dropoff_address, quoted_minutes, quoted_fare_cents, created_at",
      )
      .eq("stripe_payment_intent_id", paymentIntent.id)
      .maybeSingle();

    if (existingRideError) {
      throw existingRideError;
    }

    if (existingRide) {
      const { data: existingPayment, error: existingPaymentError } = await admin
        .from("payments")
        .select("id, status, amount_cents, provider_payment_intent_id")
        .eq("provider_payment_intent_id", paymentIntent.id)
        .maybeSingle();

      if (existingPaymentError) {
        throw existingPaymentError;
      }

      return jsonResponse({
        success: true,
        ride: existingRide,
        payment: existingPayment,
        payment_intent: {
          id: paymentIntent.id,
          client_secret: paymentIntent.client_secret,
          status: paymentIntent.status,
        },
      });
    }

    const metadata = paymentIntent.metadata;

    const rideInsert = {
      rider_id: user.id,
      driver_id: metadata.driver_id || null,
      pickup_address: metadata.pickup_address,
      pickup_latitude: parseMetadataNumber(
        metadata.pickup_latitude,
        "pickup_latitude",
      ),
      pickup_longitude: parseMetadataNumber(
        metadata.pickup_longitude,
        "pickup_longitude",
      ),
      dropoff_address: metadata.dropoff_address,
      dropoff_latitude: parseMetadataNumber(
        metadata.dropoff_latitude,
        "dropoff_latitude",
      ),
      dropoff_longitude: parseMetadataNumber(
        metadata.dropoff_longitude,
        "dropoff_longitude",
      ),
      quoted_minutes: parseMetadataNumber(metadata.quoted_minutes, "quoted_minutes"),
      quoted_fare_cents: parseMetadataNumber(
        metadata.quoted_fare_cents,
        "quoted_fare_cents",
      ),
      ride_status: "requested",
      payment_status: "paid",
      stripe_payment_intent_id: paymentIntent.id,
    };

    const { data: ride, error: rideError } = await admin
      .from("rides")
      .insert(rideInsert)
      .select(
        "id, rider_id, driver_id, ride_status, payment_status, stripe_payment_intent_id, pickup_address, dropoff_address, quoted_minutes, quoted_fare_cents, created_at",
      )
      .single();

    if (rideError) {
      throw rideError;
    }

    const paymentInsert = {
      ride_id: ride.id,
      rider_id: user.id,
      provider: "stripe",
      provider_payment_intent_id: paymentIntent.id,
      amount_cents: paymentIntent.amount_received || paymentIntent.amount,
      currency: paymentIntent.currency,
      status: "paid",
      raw_event: paymentIntent,
    };

    const { data: payment, error: paymentError } = await admin
      .from("payments")
      .insert(paymentInsert)
      .select("id, status, amount_cents, provider_payment_intent_id")
      .single();

    if (paymentError) {
      throw paymentError;
    }

    return jsonResponse({
      success: true,
      ride,
      payment,
      payment_intent: {
        id: paymentIntent.id,
        client_secret: paymentIntent.client_secret,
        status: paymentIntent.status,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to finalize booking.";
    return jsonResponse({ error: message }, 500);
  }
});
