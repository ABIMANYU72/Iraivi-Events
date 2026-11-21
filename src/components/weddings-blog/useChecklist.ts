"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Tick-box state that is remembered in this browser only (localStorage, no backend, nothing personal).
 * Storage can be unavailable (private mode, blocked cookies), so every access is guarded and the
 * checklist still works for the current visit.
 */
export function useChecklist(storageKey: string, validIds: string[]) {
  const [checked, setChecked] = useState<ReadonlySet<string>>(() => new Set());
  const [loaded, setLoaded] = useState(false);

  // Read once after mount so the server and first client render match.
  useEffect(() => {
    let stored: string[] = [];
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        const valid = new Set(validIds);
        stored = parsed.filter((id): id is string => typeof id === "string" && valid.has(id));
      }
    } catch {
      stored = [];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
    setChecked(new Set(stored));
    setLoaded(true);
  }, [storageKey, validIds]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...checked]));
    } catch {
      // storage unavailable: keep working in memory
    }
  }, [checked, loaded, storageKey]);

  const toggle = useCallback((id: string) => {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const reset = useCallback(() => setChecked(new Set()), []);

  return { checked, toggle, reset };
}
