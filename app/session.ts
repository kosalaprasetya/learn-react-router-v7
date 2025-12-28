import { createCookieSessionStorage } from "react-router";

type SessionData = {
  user?: string;
};

const session = createCookieSessionStorage<SessionData>({
  cookie: {
    name: "__session",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
});
export const { getSession, commitSession, destroySession } = session;
