"use client";

import PocketBase from "pocketbase";
import { pocketBaseUrl } from "@/lib/env";

let client: PocketBase | null = null;

export function getPocketBase(): PocketBase {
  if (!pocketBaseUrl) {
    throw new Error("PocketBase URL is not configured.");
  }

  if (!client) {
    client = new PocketBase(pocketBaseUrl);
    client.autoCancellation(false);
  }

  return client;
}
