import { QueryClient } from "@tanstack/react-query";

/**
 * A single shared client. Defaults are tuned for a long-running TUI:
 * data stays fresh for a few minutes, retries back off, and we never
 * refetch on "window focus" (there is no window in a terminal).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 min
      gcTime: 30 * 60 * 1000, // 30 min
      retry: 2,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 15_000),
      refetchOnWindowFocus: false,
    },
  },
});
