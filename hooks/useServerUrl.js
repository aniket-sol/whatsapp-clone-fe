"use client";

import { useMemo } from "react";
import { env } from "@/lib/config/env";

export function useServerUrl() {
  return useMemo(() => env.getServerUrl(), []);
}
