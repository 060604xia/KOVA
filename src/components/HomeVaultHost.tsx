"use client";

import React, { useCallback, useEffect, useState } from "react";
import { VaultDrawer } from "./VaultDrawer";
import type { VaultEntry } from "@/data/wireframeData";

const VAULT_STORAGE_KEY = "kova:vault-looks";

function readStoredLooks(): VaultEntry[] {
  try {
    const raw = window.localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as VaultEntry[]) : [];
  } catch {
    return [];
  }
}

export function HomeVaultHost() {
  const [isOpen, setIsOpen] = useState(false);
  const [entries, setEntries] = useState<VaultEntry[]>([]);

  useEffect(() => {
    const syncEntries = () => {
      const next = readStoredLooks();
      setEntries(next);
      window.dispatchEvent(
        new CustomEvent("kova:vault-count", { detail: { count: next.length } })
      );
    };

    const handleOpen = () => {
      syncEntries();
      setIsOpen(true);
    };

    syncEntries();
    window.addEventListener("kova:open-vault", handleOpen);
    window.addEventListener("storage", syncEntries);
    return () => {
      window.removeEventListener("kova:open-vault", handleOpen);
      window.removeEventListener("storage", syncEntries);
    };
  }, []);

  const handleStartFitting = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent("kova:model-mode", { detail: { mode: "presets" } })
    );
    document
      .getElementById("model-setup")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <VaultDrawer
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      entries={entries}
      onStartFitting={handleStartFitting}
    />
  );
}
