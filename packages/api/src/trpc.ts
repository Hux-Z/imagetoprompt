import { initTRPC, TRPCError } from "@trpc/server";
import { ZodError } from "zod";

import type { User } from "@saasfly/auth";

import { transformer } from "./transformer";

interface CreateContextOptions {
  headers: Headers;
  user?: Pick<User, "id" | "email" | "name" | "image" | "isAdmin"> | null;
}

export const createTRPCContext = async (opts: CreateContextOptions) => {
  return {
    headers: opts.headers,
    user: opts.user ?? null,
    userId: opts.user?.id ?? null,
  };
};

export type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;

export const t = initTRPC.context<TRPCContext>().create({
  transformer,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createTRPCRouter = t.router;
export const procedure = t.procedure;
export const mergeRouters = t.mergeRouters;

const isAuthed = t.middleware(({ next, ctx }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  // Make ctx.userId non-nullable in protected procedures
  return next({ ctx: { userId: ctx.userId } });
});


export const protectedProcedure = procedure.use(isAuthed);
