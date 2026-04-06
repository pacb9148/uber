import { useEffect, useState } from "react";

import { getSupabaseClient } from "@/lib/supabase";
import type { Database } from "@/types/database";
import type { Driver, Ride } from "@/types/type";

type AvailableDriverRow = Database["public"]["Views"]["available_drivers"]["Row"];
type RideHistoryRow = Database["public"]["Views"]["ride_history"]["Row"];

interface RideHistoryDriverPayload {
  driver_id?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  profile_image_url?: string | null;
  car_image_url?: string | null;
  car_seats?: number | null;
  rating?: number | null;
}

const toDriver = (row: AvailableDriverRow): Driver => ({
  id: row.id,
  first_name: row.first_name ?? "Driver",
  last_name: row.last_name ?? "",
  profile_image_url: row.profile_image_url,
  car_image_url: row.car_image_url,
  car_seats: row.car_seats,
  rating: row.rating,
  current_latitude: row.current_latitude,
  current_longitude: row.current_longitude,
});

const toRide = (row: RideHistoryRow): Ride => {
  const driver =
    (row.driver as RideHistoryDriverPayload | null) ??
    ({} as RideHistoryDriverPayload);

  return {
    ride_id: row.ride_id,
    origin_address: row.pickup_address,
    destination_address: row.dropoff_address,
    origin_latitude: row.pickup_latitude,
    origin_longitude: row.pickup_longitude,
    destination_latitude: row.dropoff_latitude,
    destination_longitude: row.dropoff_longitude,
    ride_time: row.quoted_minutes,
    fare_price: row.quoted_fare_cents / 100,
    payment_status: row.payment_status,
    ride_status: row.ride_status,
    driver_id: driver.driver_id ?? null,
    user_id: row.rider_id,
    created_at: row.created_at,
    driver: {
      driver_id: driver.driver_id ?? null,
      first_name: driver.first_name ?? "Driver",
      last_name: driver.last_name ?? "",
      profile_image_url: driver.profile_image_url ?? null,
      car_image_url: driver.car_image_url ?? null,
      car_seats: driver.car_seats ?? 0,
      rating: driver.rating ?? undefined,
    },
  };
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown error.";
};

export const fetchAvailableDrivers = async () => {
  const { data, error } = await getSupabaseClient()
    .from("available_drivers")
    .select("*");

  if (error) {
    throw error;
  }

  return (data ?? []).map(toDriver);
};

export const fetchRideHistory = async (riderId: string) => {
  const { data, error } = await getSupabaseClient()
    .from("ride_history")
    .select("*")
    .eq("rider_id", riderId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []).map(toRide);
};

export const useAvailableDrivers = () => {
  const [data, setData] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    fetchAvailableDrivers()
      .then((result) => {
        if (!active) {
          return;
        }

        setData(result);
      })
      .catch((err) => {
        if (!active) {
          return;
        }

        setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!active) {
          return;
        }

        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
};

export const useRideHistory = (riderId?: string | null) => {
  const [data, setData] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(Boolean(riderId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (!riderId) {
      setData([]);
      setLoading(false);
      setError(null);
      return () => {
        active = false;
      };
    }

    setLoading(true);
    setError(null);

    fetchRideHistory(riderId)
      .then((result) => {
        if (!active) {
          return;
        }

        setData(result);
      })
      .catch((err) => {
        if (!active) {
          return;
        }

        setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!active) {
          return;
        }

        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [riderId]);

  return { data, loading, error };
};
