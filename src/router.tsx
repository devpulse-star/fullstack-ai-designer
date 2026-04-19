import { QueryClient } from "@tanstack/react-query";
import { createRouter as createTanStackRouter, useRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const queryClient = new QueryClient();

  const router = createTanStackRouter({
    routeTree,
    context: { queryClient },
    defaultPreload: "intent",
    defaultErrorComponent: ({ error, reset }) => {
      const router = useRouter();
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-6">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-semibold mb-3 text-foreground">Something went wrong</h1>
            <p className="text-muted-foreground mb-4">{error.message}</p>
            <button
              onClick={() => {
                router.invalidate();
                reset();
              }}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground"
            >
              Retry
            </button>
          </div>
        </div>
      );
    },
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

// touch 1776539864
