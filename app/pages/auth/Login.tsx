import { NavLink, useFetcher } from "react-router";
import type { Route } from "./+types/Login";
import { redirect } from "react-router";
import { commitSession, getSession } from "~/session";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  if (session.has("user")) {
    return redirect("/dashboard");
  }
}

export async function action({ request }: Route.ActionArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  const formData = await request.formData();
  const loginData = {
    username: formData.get("username"),
    password: formData.get("password"),
  };
  const getUser = await fetch(
    `http://localhost:3000/users?username=${loginData.username}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  ).then((res) => res.json().then((data) => data[0]));
  if (!getUser || getUser.password !== loginData.password) {
    return { success: false, message: "Invalid username or password" };
  }
  session.set("user", getUser.username);
  return redirect("/dashboard", {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}

const Login = () => {
  const fetcher = useFetcher<typeof action>();
  const actionData = fetcher.data;
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      {/* Ambient gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-10 top-0 h-64 w-64 rounded-full bg-linear-to-br from-violet-500/20 to-fuchsia-500/20 blur-3xl animate-blob" />
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-linear-to-br from-cyan-500/20 to-sky-500/20 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-linear-to-br from-amber-500/20 to-pink-500/20 blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-gray-200/50 bg-white/70 p-8 shadow-xl backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-900/60">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Sign in to your account to continue
          </p>
        </div>

        <fetcher.Form className="flex flex-col gap-5" method="post">
          <div className="flex flex-col gap-2">
            {actionData?.success === false && (
              <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/30">
                <p className="flex items-center gap-2 text-sm font-medium text-red-500 dark:text-red-400">
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {actionData?.message}
                </p>
              </div>
            )}
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-800 dark:text-gray-200"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
              placeholder="Enter your username"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-800 dark:text-gray-200"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-lg border border-gray-200/70 bg-white/80 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 dark:border-gray-800/60 dark:bg-gray-900/70 dark:text-gray-50"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-violet-500 hover:to-fuchsia-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 disabled:cursor-not-allowed disabled:opacity-60 hover:cursor-pointer"
            aria-label="Sign In"
          >
            Sign In
          </button>
        </fetcher.Form>

        <div className="mt-6 border-t border-gray-200/50 pt-6 text-center dark:border-gray-800/50">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <NavLink
              to="/auth/register"
              className="font-semibold text-fuchsia-600 hover:text-fuchsia-500 dark:text-fuchsia-400 dark:hover:text-fuchsia-300"
            >
              Register
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
