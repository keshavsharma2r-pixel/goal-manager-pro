import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGoalLogSchema } from "@shared/schema";
import { type CreateGoalLogRequest } from "@shared/routes";
import { useCreateLog } from "@/hooks/use-logs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface LogHoursDialogProps {
  goalId: number;
  goalTitle: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LogHoursDialog({ goalId, goalTitle, isOpen, onOpenChange }: LogHoursDialogProps) {
  const createLog = useCreateLog();

  const form = useForm<CreateGoalLogRequest>({
    resolver: zodResolver(insertGoalLogSchema),
    defaultValues: {
      goalId,
      hours: 0,
      note: "",
    },
  });

  const onSubmit = (data: CreateGoalLogRequest) => {
    createLog.mutate(data, {
      onSuccess: () => {
        form.reset();
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log Progress for "{goalTitle}"</DialogTitle>
          <DialogDescription>
            Record the time you spent working on this goal today.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="hours"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hours Spent</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      step="0.5" 
                      placeholder="e.g., 1.5" 
                      {...field} 
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="What did you accomplish?" 
                      className="resize-none"
                      {...field}
                      value={field.value || ""} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createLog.isPending}>
                {createLog.isPending ? "Logging..." : "Save Log"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
