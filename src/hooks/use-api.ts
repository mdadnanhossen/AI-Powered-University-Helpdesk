"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, toApiError } from "@/lib/api";

export interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  /** Re-run the request (e.g. after a mutation or on retry). */
  reload: () => void;
  /** Replace the current data locally (e.g. after deleting an item). */
  setData: (next: T | ((prev: T | null) => T)) => void;
}

interface UseApiOptions {
  /** Keep showing the previous result while a new request is in flight. */
  keepPreviousData?: boolean;
}

/**
 * Minimal data-fetching hook keyed by a request "key" (like a query key).
 *
 * - `key === null` disables the request (e.g. waiting for a session).
 * - Changing `key` refetches automatically; `reload()` forces a refetch.
 * - Responses that arrive after the key changed are discarded (no stale updates).
 * - Duplicate requests for the same key are avoided: a new effect run always
 *   cancels the previous one via the `cancelled` flag.
 */
export function useApi<T>(
  key: string | null,
  fetcher: () => Promise<T>,
  options: UseApiOptions = {},
): UseApiResult<T> {
  const { keepPreviousData = false } = options;

  const [data, setDataState] = useState<T | null>(null);
  const [loading, setLoading] = useState(key !== null);
  const [error, setError] = useState<ApiError | null>(null);
  const [nonce, setNonce] = useState(0);

  const fetcherRef = useRef(fetcher);

  // Sync the fetcher ref before the fetch effect runs.
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  // Reset/prime state when the key changes during render (React's recommended
  // alternative to calling setState synchronously inside an effect).
  const [prevKey, setPrevKey] = useState<string | null>(key);
  if (key !== prevKey) {
    setPrevKey(key);
    if (key === null) {
      setDataState(null);
      setLoading(false);
      setError(null);
    } else {
      if (!keepPreviousData) setDataState(null);
      setLoading(true);
      setError(null);
    }
  }

  useEffect(() => {
    if (key === null) return;

    let cancelled = false;

    fetcherRef.current()
      .then((result) => {
        if (cancelled) return;
        setDataState(result);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(toApiError(err));
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [key, nonce]);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    setNonce((value) => value + 1);
  }, []);

  const setData = useCallback((next: T | ((prev: T | null) => T)) => {
    setDataState((prev) =>
      typeof next === "function" ? (next as (previous: T | null) => T)(prev) : next,
    );
  }, []);

  return { data, loading, error, reload, setData };
}
