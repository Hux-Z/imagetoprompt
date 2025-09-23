import type { User as NextAuthUser } from "next-auth";

export type User = NextAuthUser & {
  id: string;
  isAdmin?: boolean;
};

export { authOptions, auth, getCurrentUser } from "./nextauth";
