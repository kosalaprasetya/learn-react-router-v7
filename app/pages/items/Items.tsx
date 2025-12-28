import ItemCard from "~/components/ItemCard";
import { NavLink } from "react-router";
import type { Route } from "./+types/Items";

export function meta() {
  return [
    { title: "Dashboard - Inventory Management" },
    {
      name: "description",
      content: "Manage your inventory items from the dashboard.",
    },
  ];
}

export async function loader() {
  const response = await fetch("http://localhost:3000/items");
  if (!response.ok) {
    return {
      error: {
        message: response.statusText || " Internal Server Error",
        status: response.status || 500,
      },
    };
  } else {
    const result = await response.json();
    return { data: result };
  }
}

const Items = ({ loaderData }: Route.ComponentProps) => {
  const { data, error } = loaderData;

  return (
    <div className="relative min-h-screen  px-4 py-10 sm:px-6 lg:px-8">
      {/* Ambient gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-8 top-6 h-56 w-56 rounded-full bg-linear-to-br from-violet-500/15 to-fuchsia-500/15 blur-3xl animate-blob" />
        <div className="absolute right-0 top-24 h-56 w-56 rounded-full bg-linear-to-br from-cyan-500/15 to-sky-500/15 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-linear-to-br from-amber-500/15 to-pink-500/15 blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <NavLink
              to="/dashboard"
              className="text-sm text-white hover:underline my-1 inline-block"
            >
              &larr; Back to Dashboard
            </NavLink>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-900/40 dark:text-emerald-200">
              {data ? data.length : 0} items
            </span>
            <NavLink
              to={"/dashboard/items/add"}
              className="inline-flex items-center rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-violet-500 hover:to-fuchsia-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 hover:cursor-pointer"
            >
              Add new item
            </NavLink>
          </div>
        </div>

        {/* Card container */}
        <div className="relative rounded-2xl border border-gray-200/60 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-gray-800/60 dark:bg-gray-900/70 sm:p-8">
          <div
            className="absolute -inset-1 rounded-2xl bg-linear-to-br from-violet-500/10 via-fuchsia-500/10 to-sky-500/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex flex-col gap-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="h-9 w-1.5 rounded-full bg-linear-to-b from-violet-500 to-fuchsia-500"
                  aria-hidden
                />
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Inventory
                  </p>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Product Inventory
                  </h2>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200/60 bg-white/80 px-3 py-2 text-xs font-medium text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-200">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden
                />
                Live sync
              </div>
            </div>

            {/* Error state */}
            {error && (
              <div className="relative overflow-hidden rounded-xl border border-rose-200/80 bg-white/90 p-5 shadow-md dark:border-rose-800/50 dark:bg-gray-900/80">
                <div
                  className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-rose-500 to-amber-500"
                  aria-hidden
                />
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-200">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-rose-900 dark:text-rose-100">
                      Error loading data
                    </h3>
                    <p className="text-sm text-rose-700 dark:text-rose-200/90">
                      {error.message}
                    </p>
                    <p className="text-xs text-rose-600 dark:text-rose-300/80">
                      Status code:{" "}
                      <span className="font-semibold">{error.status}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Items grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data &&
                data.map(
                  (item: {
                    id: number;
                    title: string;
                    description: string;
                    stock: number;
                    price: number;
                  }) => <ItemCard key={item.id} item={item} />
                )}
            </div>

            {/* Empty state */}
            {data && data.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200/80 bg-white/80 px-6 py-14 text-center shadow-sm dark:border-gray-700/60 dark:bg-gray-900/70">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-gray-800/70 dark:text-gray-500">
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                    No items found
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Your inventory is empty. Add some items to get started.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Items;
