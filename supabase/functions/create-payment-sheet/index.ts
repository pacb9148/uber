import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { requireUser } from "../_shared/supabase.ts";
import { stripe } from "../_shared/stripe.ts";

interface BookingDraftPayload {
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

interface CreatePaymentSheetRequest {
  name: string;
  email: string;
  booking: BookingDraftPayload;
}

const parseNumberString = (value: number) => value.toFixed(6);

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const user = await requireUser(request.headers.get("Authorization"));
    const { name, email, booking } =
      (await request.json()) as CreatePaymentSheetRequest;

    if (
      !name ||
      !email ||
      !booking?.driver_id ||
      !booking.pickup_address ||
      !booking.dropoff_address ||
      !Number.isFinite(booking.pickup_latitude) ||
      !Number.isFinite(booking.pickup_longitude) ||
      !Number.isFinite(booking.dropoff_latitude) ||
      !Number.isFinite(booking.dropoff_longitude) ||
      !Number.isFinite(booking.quoted_minutes) ||
      !Number.isFinite(booking.quoted_fare_cents) ||
      booking.quoted_fare_cents <= 0
    ) {
      return jsonResponse(
        { error: "Missing or invalid payment sheet payload." },
        400,
      );
    }

    const customerEmail = user.email ?? email;
    const existingCustomers = await stripe.customers.list({
      email: customerEmail,
      limit: 1,
    });

    const customer =
      existingCustomers.data[0] ??
      (await stripe.customers.create({
        name,
        email: customerEmail,
      }));

    const ephemeralKey = await stripe.ephemeralKeys.create(
      { customer: customer.id },
      { apiVersion: "2024-06-20" },
    );

    const paymentIntent = await stripe.paymentIntents.create({
      amount: booking.quoted_fare_cents,
      currency: "usd",
      customer: customer.id,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: "never",
      },
      metadata: {
        rider_id: user.id,
        driver_id: booking.driver_id,
        pickup_address: booking.pickup_address,
        pickup_latitude: parseNumberString(booking.pickup_latitude),
        pickup_longitude: parseNumberString(booking.pickup_longitude),
        dropoff_address: booking.dropoff_address,
        dropoff_latitude: parseNumberString(booking.dropoff_latitude),
        dropoff_longitude: parseNumberString(booking.dropoff_longitude),
        quoted_minutes: String(Math.round(booking.quoted_minutes)),
        quoted_fare_cents: String(booking.quoted_fare_cents),
      },
    });

    return jsonResponse({
      customer_id: customer.id,
      ephemeral_key_secret: ephemeralKey.secret,
      payment_intent_id: paymentIntent.id,
      payment_intent_client_secret: paymentIntent.client_secret,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create payment sheet.";
    return jsonResponse({ error: message }, 500);
  }
});
