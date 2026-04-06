import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.8";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

export const getAuthenticatedUser = async (request: Request) => {
  const authorization = request.headers.get("Authorization");

  if (!authorization) {
    throw new Error("Missing Authorization header.");
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: authorization,
      },
    },
  });

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Unauthorized request.");
  }

  return user;
};

export const getServiceRoleClient = () =>
  createClient(supabaseUrl, supabaseServiceRoleKey);
