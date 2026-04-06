import { getSupabaseClient } from "@/lib/supabase";

interface SignUpWithEmailInput {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

const buildFullName = (firstName?: string, lastName?: string) => {
  return [firstName?.trim(), lastName?.trim()].filter(Boolean).join(" ").trim();
};

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await getSupabaseClient().auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
};

export const signUpWithEmail = async ({
  email,
  password,
  firstName,
  lastName,
  phone,
}: SignUpWithEmailInput) => {
  const fullName = buildFullName(firstName, lastName);

  const { data, error } = await getSupabaseClient().auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName?.trim() || null,
        last_name: lastName?.trim() || null,
        full_name: fullName || email,
        phone: phone?.trim() || null,
      },
    },
  });

  if (error) {
    throw error;
  }

  return data;
};

export const signOutFromSupabase = async () => {
  const { error } = await getSupabaseClient().auth.signOut();

  if (error) {
    throw error;
  }
};

export const getCurrentSupabaseSession = async () => {
  const { data, error } = await getSupabaseClient().auth.getSession();

  if (error) {
    throw error;
  }

  return data.session;
};

export const getCurrentSupabaseUser = async () => {
  const { data, error } = await getSupabaseClient().auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
};
