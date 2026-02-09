import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateRoutineRequest, type UpdateRoutineRequest } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useRoutines() {
  return useQuery({
    queryKey: [api.routines.list.path],
    queryFn: async () => {
      const res = await fetch(api.routines.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch routine");
      return api.routines.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateRoutine() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: CreateRoutineRequest) => {
      const res = await fetch(api.routines.create.path, {
        method: api.routines.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create routine item");
      return api.routines.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.routines.list.path] });
      toast({ title: "Success", description: "Added to daily routine" });
    },
  });
}

export function useUpdateRoutine() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & UpdateRoutineRequest) => {
      const url = buildUrl(api.routines.update.path, { id });
      const res = await fetch(url, {
        method: api.routines.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update routine");
      return api.routines.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.routines.list.path] });
    },
  });
}

export function useDeleteRoutine() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.routines.delete.path, { id });
      const res = await fetch(url, { 
        method: api.routines.delete.method,
        credentials: "include" 
      });
      if (!res.ok) throw new Error("Failed to delete routine item");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.routines.list.path] });
      toast({ title: "Deleted", description: "Routine item removed" });
    },
  });
}
