"use client";

import type { RecordModel } from "pocketbase";
import { useEffect, useState } from "react";
import { isPocketBaseConfigured } from "@/lib/env";
import { getPocketBase } from "@/lib/pocketbase/client";

type AuthState = {
  model: RecordModel | null;
  token: string;
};

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({ model: null, token: "" });
  const configured = isPocketBaseConfigured();

  useEffect(() => {
    if (!configured) return;

    const pb = getPocketBase();
    setAuth({
      model: pb.authStore.model,
      token: pb.authStore.token
    });

    return pb.authStore.onChange((token, model) => {
      setAuth({ token, model });
    });
  }, [configured]);

  async function login(email: string, password: string) {
    const pb = getPocketBase();
    await pb.collection("users").authWithPassword(email, password);
    setAuth({ model: pb.authStore.model, token: pb.authStore.token });
  }

  function logout() {
    const pb = getPocketBase();
    pb.authStore.clear();
    setAuth({ model: null, token: "" });
  }

  return {
    configured,
    isAuthenticated: Boolean(auth.token),
    userEmail: readEmail(auth.model),
    login,
    logout
  };
}

function readEmail(model: RecordModel | null): string | undefined {
  const email = model?.email;
  return typeof email === "string" ? email : undefined;
}
