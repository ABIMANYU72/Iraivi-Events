"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";

const noop = () => () => {};

/** False on the server and during hydration, so the server's page keeps the browser's own control. */
export function useEnhanced(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/**
 * The value of a native control, which stays the form's real field. It follows "change" events and
 * form resets, and `commit` writes a choice back and announces it.
 */
export function useNativeValue<T extends HTMLSelectElement | HTMLInputElement>(
  ref: RefObject<T | null>,
): [string, (value: string) => void] {
  const subscribe = useCallback(
    (notify: () => void) => {
      const element = ref.current;
      if (!element) return noop();
      const form = element.form;
      // A reset changes the value only after the event has run
      const later = () => window.setTimeout(notify, 0);
      element.addEventListener("change", notify);
      form?.addEventListener("reset", later);
      return () => {
        element.removeEventListener("change", notify);
        form?.removeEventListener("reset", later);
      };
    },
    [ref],
  );
  const value = useSyncExternalStore(
    subscribe,
    () => ref.current?.value ?? "",
    () => "",
  );
  const commit = useCallback(
    (next: string) => {
      const element = ref.current;
      if (!element) return;
      element.value = next;
      element.dispatchEvent(new Event("change", { bubbles: true }));
    },
    [ref],
  );
  return [value, commit];
}

/** Open state of a popover that closes on a press or a focus move outside its wrapper. */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return { open, setOpen, wrapRef };
}
