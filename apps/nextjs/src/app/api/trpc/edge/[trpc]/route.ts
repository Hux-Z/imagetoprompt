import type { NextRequest } from "next/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { getToken } from "next-auth/jwt";

import { createTRPCContext } from "@saasfly/api";
import { edgeRouter } from "@saasfly/api/edge";

// export const runtime = "edge";
const createContext = async (req: NextRequest) => {
  const token = await getToken({ req });
  const user = token && token.sub
    ? {
        id: token.sub,
        email: typeof token.email === "string" ? token.email : null,
        name: typeof token.name === "string" ? token.name : null,
        image: typeof token.picture === "string" ? token.picture : null,
        isAdmin: typeof token.isAdmin === "boolean" ? token.isAdmin : undefined,
      }
    : null;

  return createTRPCContext({
    headers: req.headers,
    user,
  });
};

const handler = (req: NextRequest) =>
  fetchRequestHandler({
    endpoint: "/api/trpc/edge",
    router: edgeRouter,
    req,
    createContext: () => createContext(req),
    onError: ({ error, path }) => {
      console.log("Error in tRPC handler (edge) on path", path);
      console.error(error);
    },
  });

export {handler as GET, handler as POST};
