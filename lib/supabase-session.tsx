import type { Session, User } from "@supabase/supabase-js";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { signOutFromSupabase } from "@/lib/supabase-auth";
import { getSupabaseClient } from "@/lib/supabase";

interface SupabaseSessionContextValue {
  loading: boolean;
  session: Session | null;
  user: User | null;
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
}

const SupabaseSessionContext = createContext<
  SupabaseSessionContextValue | undefined
>(undefined);

export const SupabaseSessionProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

  const refreshSession = async () => {
    const { data, error } = await getSupabaseClient().auth.getSession();

    if (error) {
      setSession(null);
      setLoading(false);
      throw error;
    }

    setSession(data.session);
    setLoading(false);
  };

  useEffect(() => {
    let mounted = true;

    refreshSession().catch(() => {
      if (mounted) {
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = getSupabaseClient().auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<SupabaseSessionContextValue>(
    () => ({
      loading,
      session,
      user: session?.user ?? null,
      refreshSession,
      signOut: signOutFromSupabase,
    }),
    [loading, session],
  );

  return (
    <SupabaseSessionContext.Provider value={value}>
      {children}
    </SupabaseSessionContext.Provider>
  );
};

export const useSupabaseSession = () => {
  const context = useContext(SupabaseSessionContext);

  if (!context) {
    throw new Error(
      "useSupabaseSession must be used inside SupabaseSessionProvider.",
    );
  }

  return context;
};
