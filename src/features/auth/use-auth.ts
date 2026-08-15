"use client";

import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { getSupabase } from "@/lib/supabase/client";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    if (!configured) return;

    const supabase = getSupabase();

    void supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [configured]);

  function normalizeLoginIdentifier(identifier: string) {
    const trimmed = identifier.trim();

    if (!trimmed) {
      throw new Error("Enter your email address to sign in.");
    }

    if (!trimmed.includes("@")) {
      throw new Error(
        "Supabase auth uses email addresses for sign-in. Please enter the account email, not a username.",
      );
    }

    return trimmed;
  }

  async function login(identifier: string, password: string) {
    const supabase = getSupabase();
    const email = normalizeLoginIdentifier(identifier);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  }

  async function logout() {
    const supabase = getSupabase();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  return {
    configured,
    isAuthenticated: Boolean(user),
    userEmail: user?.email,
    login,
    logout,
  };
}
