import { NavLink, Outlet, redirect, useFetcher } from "react-router";
import type { Route } from "./+types/AuthLayout";
import { destroySession, getSession } from "~/session";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  if (!session.has("user")) {
    return redirect("/auth/login", {
      headers: {
        "Set-Cookie": await destroySession(session),
      },
    });
  }
  const user = session.get("user");
  return {
    user,
  };
}

const AuthLayout = ({ loaderData }: Route.ComponentProps) => {
  const { user } = loaderData;
  return (
    <>
      <div className="relative min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <NavLink
                to={"/"}
                className="text-3xl font-semibold tracking-tight text-gray-900 drop-shadow-sm dark:text-gray-50 sm:text-4xl"
              >
                My App
              </NavLink>
            </div>
            <div className="flex items-center gap-3">
              <p>Hello, {user}</p>
              <NavLink
                to={"/auth/logout"}
                type="submit"
                className="inline-flex items-center rounded-full bg-linear-to-r from-orange-600 to-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-orange-500 hover:to-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 hover:cursor-pointer"
              >
                Logout
              </NavLink>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;
