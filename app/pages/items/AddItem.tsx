import { useEffect, useState } from "react";
import {
  NavLink,
  useFetcher,
  useNavigate,
  type ActionFunctionArgs,
} from "react-router";

interface FormData {
  id?: string;
  title: string;
  stock: number;
  description: string;
  price: number;
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const newData: FormData = {
    id: crypto.randomUUID(),
    title: formData.get("title") as string,
    stock: Number(formData.get("stock")),
    description: formData.get("description") as string,
    price: Number(formData.get("price")),
  };
  const response = await fetch("http://localhost:3000/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newData),
  });
  if (!response.ok) {
    return {
      error: {
        message: response.statusText || " Internal Server Error",
        status: response.status || 500,
      },
    };
  } else {
    return { data: newData, message: "Item added successfully!" };
  }
}

const AddItem = () => {
  const navigate = useNavigate();
  const fetcher = useFetcher<typeof action>();
  const [submitting, setSubmitting] = useState(false);
  const message = fetcher.data?.message;
  const error = fetcher.data?.error;

  useEffect(() => {
    if (fetcher.state === "submitting") {
      setSubmitting(true);
    }
    if (fetcher.state === "idle") {
      setSubmitting(false);
    }
    if (
      fetcher.state === "idle" &&
      fetcher.data?.message &&
      !fetcher.data?.error
    ) {
      const timeoutId = setTimeout(() => {
        navigate("/dashboard");
      }, 300);

      return () => clearTimeout(timeoutId);
    }
  }, [fetcher.state, fetcher.data, navigate]);

  return (
    <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <NavLink
        to="/dashboard"
        className="text-sm text-white hover:underline my-4 inline-block"
      >
        &larr; Back to Dashboard
      </NavLink>

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-10 top-0 h-64 w-64 rounded-full bg-linear-to-br from-violet-500/20 to-fuchsia-500/20 blur-3xl animate-blob" />
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-linear-to-br from-cyan-500/20 to-sky-500/20 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-linear-to-br from-amber-500/20 to-pink-500/20 blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative grid gap-8 rounded-2xl border border-gray-200/50 bg-white/70 p-6 shadow-xl backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-900/60 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50 sm:text-4xl">
              Add Item
            </h1>
            {message && (
              <p className="text-sm text-green-300 dark:text-gray-300">
                {message}
              </p>
            )}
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
          </div>

          <fetcher.Form className="flex flex-col gap-5" method="post">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-gray-800 dark:text-gray-200"
                >
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
                  placeholder="e.g., Wireless Mouse"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="stock"
                  className="text-sm font-medium text-gray-800 dark:text-gray-200"
                >
                  Stock
                </label>
                <input
                  id="stock"
                  name="stock"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  required
                  className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
                  placeholder="e.g., 25"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="description"
                className="text-sm font-medium text-gray-800 dark:text-gray-200"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                required
                className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
                placeholder="Short details about the item"
              />
            </div>

            <div className="flex flex-col gap-2 sm:max-w-sm">
              <label
                htmlFor="price"
                className="text-sm font-medium text-gray-800 dark:text-gray-200"
              >
                Price
              </label>
              <input
                id="price"
                name="price"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                required
                className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
                placeholder="e.g., 19.99"
              />
            </div>

            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-violet-500 hover:to-fuchsia-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Save"
                disabled={submitting}
              >
                {submitting ? "Saving..." : "Save"}
              </button>

              <button
                type="reset"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200/70 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-200"
                aria-label="Reset"
                disabled={submitting}
              >
                Reset
              </button>
            </div>
          </fetcher.Form>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-2xl bg-linear-to-br from-violet-500/20 via-fuchsia-500/20 to-sky-500/20 blur-xl" />
          <div className="relative flex h-full items-center justify-center overflow-hidden rounded-xl border border-gray-200/60 bg-white/80 p-6 dark:border-gray-800/60 dark:bg-gray-900/70">
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="aspect-square rounded-lg bg-linear-to-br from-violet-500/30 to-fuchsia-500/30" />
              <div className="aspect-square rounded-lg bg-linear-to-br from-cyan-500/30 to-sky-500/30" />
              <div className="aspect-square rounded-lg bg-linear-to-br from-amber-500/30 to-pink-500/30" />
              <div className="aspect-square rounded-lg bg-linear-to-br from-emerald-500/30 to-lime-500/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddItem;
