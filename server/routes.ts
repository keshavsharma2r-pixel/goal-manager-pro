import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Protect all API routes
  const protectedApi = app.use("/api", isAuthenticated);

  // Goals
  app.get(api.goals.list.path, async (req: any, res) => {
    const goals = await storage.getGoals(req.user.claims.sub);
    res.json(goals);
  });

  app.post(api.goals.create.path, async (req: any, res) => {
    try {
      const input = api.goals.create.input.parse(req.body);
      const goal = await storage.createGoal(req.user.claims.sub, input);
      res.status(201).json(goal);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        throw err;
      }
    }
  });

  app.put(api.goals.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.goals.update.input.parse(req.body);
      const goal = await storage.updateGoal(id, input);
      res.json(goal);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(404).json({ message: "Goal not found" });
      }
    }
  });

  app.delete(api.goals.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteGoal(id);
    res.status(204).send();
  });

  // Routines
  app.get(api.routines.list.path, async (req: any, res) => {
    const routines = await storage.getRoutines(req.user.claims.sub);
    res.json(routines);
  });

  app.post(api.routines.create.path, async (req: any, res) => {
    try {
      const input = api.routines.create.input.parse(req.body);
      const routine = await storage.createRoutine(req.user.claims.sub, input);
      res.status(201).json(routine);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        throw err;
      }
    }
  });

  app.put(api.routines.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.routines.update.input.parse(req.body);
      const routine = await storage.updateRoutine(id, input);
      res.json(routine);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(404).json({ message: "Routine not found" });
      }
    }
  });

  app.delete(api.routines.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteRoutine(id);
    res.status(204).send();
  });

  // Logs
  app.post(api.logs.create.path, async (req, res) => {
    try {
      const input = api.logs.create.input.parse(req.body);
      const log = await storage.createGoalLog(input);
      res.status(201).json(log);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        throw err;
      }
    }
  });

  return httpServer;
}
