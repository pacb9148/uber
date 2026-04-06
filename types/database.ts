export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AppRole = "rider" | "driver" | "admin";
export type DriverStatus = "offline" | "available" | "on_trip" | "suspended";
export type RideStatus =
  | "draft"
  | "quoted"
  | "requested"
  | "accepted"
  | "en_route"
  | "in_progress"
  | "completed"
  | "cancelled";
export type PaymentStatus =
  | "pending"
  | "requires_action"
  | "authorized"
  | "paid"
  | "failed"
  | "refunded"
  | "cancelled";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          first_name: string | null;
          last_name: string | null;
          full_name: string;
          email: string;
          phone: string | null;
          avatar_url: string | null;
          role: AppRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          first_name?: string | null;
          last_name?: string | null;
          full_name?: string;
          email: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: AppRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string | null;
          last_name?: string | null;
          full_name?: string;
          email?: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: AppRole;
          created_at?: string;
          updated_at?: string;
        };
      };
      drivers: {
        Row: {
          id: string;
          car_image_url: string | null;
          vehicle_make: string | null;
          vehicle_model: string | null;
          vehicle_color: string | null;
          vehicle_plate: string | null;
          car_seats: number;
          rating: number;
          status: DriverStatus;
          is_active: boolean;
          current_latitude: number | null;
          current_longitude: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          car_image_url?: string | null;
          vehicle_make?: string | null;
          vehicle_model?: string | null;
          vehicle_color?: string | null;
          vehicle_plate?: string | null;
          car_seats?: number;
          rating?: number;
          status?: DriverStatus;
          is_active?: boolean;
          current_latitude?: number | null;
          current_longitude?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          car_image_url?: string | null;
          vehicle_make?: string | null;
          vehicle_model?: string | null;
          vehicle_color?: string | null;
          vehicle_plate?: string | null;
          car_seats?: number;
          rating?: number;
          status?: DriverStatus;
          is_active?: boolean;
          current_latitude?: number | null;
          current_longitude?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      ride_quotes: {
        Row: {
          id: string;
          rider_id: string;
          pickup_address: string;
          pickup_latitude: number;
          pickup_longitude: number;
          dropoff_address: string;
          dropoff_latitude: number;
          dropoff_longitude: number;
          quoted_minutes: number;
          quoted_distance_meters: number | null;
          quoted_fare_cents: number;
          pricing_version: string;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          rider_id: string;
          pickup_address: string;
          pickup_latitude: number;
          pickup_longitude: number;
          dropoff_address: string;
          dropoff_latitude: number;
          dropoff_longitude: number;
          quoted_minutes: number;
          quoted_distance_meters?: number | null;
          quoted_fare_cents: number;
          pricing_version?: string;
          expires_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          rider_id?: string;
          pickup_address?: string;
          pickup_latitude?: number;
          pickup_longitude?: number;
          dropoff_address?: string;
          dropoff_latitude?: number;
          dropoff_longitude?: number;
          quoted_minutes?: number;
          quoted_distance_meters?: number | null;
          quoted_fare_cents?: number;
          pricing_version?: string;
          expires_at?: string;
          created_at?: string;
        };
      };
      rides: {
        Row: {
          id: string;
          rider_id: string;
          driver_id: string | null;
          quote_id: string | null;
          pickup_address: string;
          pickup_latitude: number;
          pickup_longitude: number;
          dropoff_address: string;
          dropoff_latitude: number;
          dropoff_longitude: number;
          quoted_minutes: number;
          quoted_distance_meters: number | null;
          quoted_fare_cents: number;
          ride_status: RideStatus;
          payment_status: PaymentStatus;
          stripe_payment_intent_id: string | null;
          requested_at: string;
          accepted_at: string | null;
          started_at: string | null;
          completed_at: string | null;
          cancelled_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          rider_id: string;
          driver_id?: string | null;
          quote_id?: string | null;
          pickup_address: string;
          pickup_latitude: number;
          pickup_longitude: number;
          dropoff_address: string;
          dropoff_latitude: number;
          dropoff_longitude: number;
          quoted_minutes: number;
          quoted_distance_meters?: number | null;
          quoted_fare_cents: number;
          ride_status?: RideStatus;
          payment_status?: PaymentStatus;
          stripe_payment_intent_id?: string | null;
          requested_at?: string;
          accepted_at?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          rider_id?: string;
          driver_id?: string | null;
          quote_id?: string | null;
          pickup_address?: string;
          pickup_latitude?: number;
          pickup_longitude?: number;
          dropoff_address?: string;
          dropoff_latitude?: number;
          dropoff_longitude?: number;
          quoted_minutes?: number;
          quoted_distance_meters?: number | null;
          quoted_fare_cents?: number;
          ride_status?: RideStatus;
          payment_status?: PaymentStatus;
          stripe_payment_intent_id?: string | null;
          requested_at?: string;
          accepted_at?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          ride_id: string;
          rider_id: string;
          provider: string;
          provider_payment_intent_id: string | null;
          amount_cents: number;
          currency: string;
          status: PaymentStatus;
          failure_reason: string | null;
          raw_event: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          ride_id: string;
          rider_id: string;
          provider?: string;
          provider_payment_intent_id?: string | null;
          amount_cents: number;
          currency?: string;
          status?: PaymentStatus;
          failure_reason?: string | null;
          raw_event?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          ride_id?: string;
          rider_id?: string;
          provider?: string;
          provider_payment_intent_id?: string | null;
          amount_cents?: number;
          currency?: string;
          status?: PaymentStatus;
          failure_reason?: string | null;
          raw_event?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      payment_events: {
        Row: {
          id: string;
          provider: string;
          provider_event_id: string;
          event_type: string;
          payload: Json;
          processed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          provider: string;
          provider_event_id: string;
          event_type: string;
          payload: Json;
          processed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          provider?: string;
          provider_event_id?: string;
          event_type?: string;
          payload?: Json;
          processed_at?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {
      available_drivers: {
        Row: {
          id: string;
          first_name: string | null;
          last_name: string | null;
          full_name: string;
          profile_image_url: string | null;
          car_image_url: string | null;
          car_seats: number;
          rating: number;
          current_latitude: number | null;
          current_longitude: number | null;
        };
      };
      ride_history: {
        Row: {
          rider_id: string;
          ride_id: string;
          pickup_address: string;
          pickup_latitude: number;
          pickup_longitude: number;
          dropoff_address: string;
          dropoff_latitude: number;
          dropoff_longitude: number;
          quoted_minutes: number;
          quoted_fare_cents: number;
          payment_status: PaymentStatus;
          ride_status: RideStatus;
          created_at: string;
          driver: Json;
        };
      };
    };
    Functions: Record<string, never>;
    Enums: {
      app_role: AppRole;
      driver_status: DriverStatus;
      ride_status: RideStatus;
      payment_status: PaymentStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
