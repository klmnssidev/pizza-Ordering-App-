import { type Session } from "@supabase/supabase-js";
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { supabase } from "../app/lib/supaBase";

type AuthProps = {
  email: string;
  session: Session | null;
  loading: boolean;
};

const AuthContext = createContext<AuthProps>({
  session: null, loading: true,
  email: ""
});

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fatchSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setLoading(false);
    };
    fatchSession();
  }, []);
  return (
    <AuthContext.Provider value={{ session, loading, email: session?.user.email || "" }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
