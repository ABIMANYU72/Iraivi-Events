/**
 * Only one navbar overlay (the zone switcher panel, the mobile menu) is open at a time: opening one
 * announces itself and every other one closes. A plain window event, so the two need not know
 * about each other.
 */
const EVENT = "iraivi:overlay-open";

export function announceOverlay(id: string): void {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }));
}

/** Calls `close` when any overlay other than `id` opens. Returns the cleanup. */
export function closeOnOtherOverlay(id: string, close: () => void): () => void {
  const handler = (event: Event) => {
    if ((event as CustomEvent<string>).detail !== id) close();
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
