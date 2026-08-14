import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllNews, createNews, updateNews, deleteNews, subscribeToNewsletter } from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  newsletter: router({
    subscribe: publicProcedure
      .input(
        z.object({
          email: z.string().trim().email().max(320),
          source: z.string().trim().max(64).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const result = await subscribeToNewsletter(input.email, input.source ?? "industry_reports");
        const { generateReportToken } = await import("./downloadProxy");
        const token = generateReportToken(input.email);
        return {
          ...result,
          accessToken: token,
        };
      }),
  }),

  news: router({
    list: publicProcedure.query(async () => {
      return await getAllNews();
    }),
    create: protectedProcedure
      .input(
        z.object({
          titleZhTW: z.string(),
          titleZhCN: z.string(),
          titleEn: z.string(),
          descriptionZhTW: z.string(),
          descriptionZhCN: z.string(),
          descriptionEn: z.string(),
          contentZhTW: z.string().optional(),
          contentZhCN: z.string().optional(),
          contentEn: z.string().optional(),
          categoryZhTW: z.string(),
          categoryZhCN: z.string(),
          categoryEn: z.string(),
          imageUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        // Only admin can create news
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can create news" });
        }
        return await createNews(input);
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          titleZhTW: z.string().optional(),
          titleZhCN: z.string().optional(),
          titleEn: z.string().optional(),
          descriptionZhTW: z.string().optional(),
          descriptionZhCN: z.string().optional(),
          descriptionEn: z.string().optional(),
          contentZhTW: z.string().optional(),
          contentZhCN: z.string().optional(),
          contentEn: z.string().optional(),
          categoryZhTW: z.string().optional(),
          categoryZhCN: z.string().optional(),
          categoryEn: z.string().optional(),
          imageUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can update news" });
        }
        const { id, ...data } = input;
        return await updateNews(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can delete news" });
        }
        return await deleteNews(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
