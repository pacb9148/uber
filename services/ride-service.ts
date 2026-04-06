import type { MarkerData } from "@/types/type";

/**
 * Calculate the fare for a ride in dollars based on total time in minutes.
 * Uses a flat rate of $0.50/minute as the base pricing model.
 *
 * This is a client-side estimate only. The server-side Edge Function
 * should always be the source of truth for final pricing.
 */
export const estimateFare = (totalMinutes: number): string => {
  return (totalMinutes * 0.5).toFixed(2);
};

/**
 * Validate that all required booking data is present before payment.
 */
export const validateBookingData = ({
  userId,
  email,
  userAddress,
  destinationAddress,
  userLatitude,
  userLongitude,
  destinationLatitude,
  destinationLongitude,
  amount,
}: {
  userId?: string | null;
  email?: string;
  userAddress?: string | null;
  destinationAddress?: string | null;
  userLatitude?: number | null;
  userLongitude?: number | null;
  destinationLatitude?: number | null;
  destinationLongitude?: number | null;
  amount?: string;
}): { valid: boolean; error?: string } => {
  if (!userId) {
    return { valid: false, error: "You must be signed in to confirm a ride." };
  }

  if (!email) {
    return { valid: false, error: "User email is missing." };
  }

  if (
    !userAddress ||
    !destinationAddress ||
    userLatitude === null ||
    userLatitude === undefined ||
    userLongitude === null ||
    userLongitude === undefined ||
    destinationLatitude === null ||
    destinationLatitude === undefined ||
    destinationLongitude === null ||
    destinationLongitude === undefined
  ) {
    return {
      valid: false,
      error: "Pickup and destination data are incomplete.",
    };
  }

  const amountValue = Number(amount);
  if (!Number.isFinite(amountValue)) {
    return { valid: false, error: "Invalid ride amount." };
  }

  return { valid: true };
};

/**
 * Find a specific driver from the available drivers list.
 */
export const findDriverById = (
  drivers: MarkerData[],
  driverId: string | null,
): MarkerData | undefined => {
  if (!driverId) return undefined;
  return drivers.find((driver) => driver.id === driverId);
};
