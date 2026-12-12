import * as React from "react";

/**
 * Hydration-safe "has the client mounted" flag.
 *
 * Uses `useSyncExternalStore` so the server render and the first client render
 * both return `false`, avoiding hydration mismatches — without calling
 * `setState` inside an effect.
 */
export function useMounted() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
