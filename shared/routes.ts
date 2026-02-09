import { z } from 'zod';
import { insertGoalSchema, insertRoutineSchema, insertGoalLogSchema, goals, dailyRoutineItems, goalLogs } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  goals: {
    list: {
      method: 'GET' as const,
      path: '/api/goals' as const,
      responses: {
        200: z.array(z.custom<typeof goals.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/goals' as const,
      input: insertGoalSchema,
      responses: {
        201: z.custom<typeof goals.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/goals/:id' as const,
      input: insertGoalSchema.partial().extend({ status: z.string().optional() }),
      responses: {
        200: z.custom<typeof goals.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/goals/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  routines: {
    list: {
      method: 'GET' as const,
      path: '/api/routines' as const,
      responses: {
        200: z.array(z.custom<typeof dailyRoutineItems.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/routines' as const,
      input: insertRoutineSchema,
      responses: {
        201: z.custom<typeof dailyRoutineItems.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/routines/:id' as const,
      input: insertRoutineSchema.partial(),
      responses: {
        200: z.custom<typeof dailyRoutineItems.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/routines/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  logs: {
    create: {
      method: 'POST' as const,
      path: '/api/logs' as const,
      input: insertGoalLogSchema,
      responses: {
        201: z.custom<typeof goalLogs.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
