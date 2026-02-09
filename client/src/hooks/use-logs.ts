import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateGoalLogRequest } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateLog() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: CreateGoalLogRequest) => {
      const res = await fetch(api.logs.create.path, {
        method: api.logs.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to log hours");
      return api.logs.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate goals list to update the progress bars
      queryClient.invalidateQueries({ queryKey: [api.goals.list.path] });
      toast({ title: "Logged", description: "Hours added to goal progress" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });
}
