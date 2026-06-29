import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./query-client";
import { App } from "./app";

const renderer = await createCliRenderer();

createRoot(renderer).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
);
