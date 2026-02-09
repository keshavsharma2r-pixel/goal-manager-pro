import { useRoutines, useCreateRoutine, useDeleteRoutine } from "@/hooks/use-routines";
import { Navigation } from "@/components/Navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRoutineSchema } from "@shared/schema";
import { type CreateRoutineRequest } from "@shared/routes";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Routine() {
  const { data: routines, isLoading } = useRoutines();
  const deleteRoutine = useDeleteRoutine();

  // Sort routines by start time
  const sortedRoutines = routines?.slice().sort((a, b) => 
    a.startTime.localeCompare(b.startTime)
  );

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      <Navigation />
      
      <main className="flex-1 lg:ml-72 p-4 sm:p-8 pt-20 lg:pt-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Daily Routine</h1>
              <p className="text-muted-foreground mt-1">Optimize your day with a structured schedule.</p>
            </div>
            <CreateRoutineDialog />
          </div>

          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
              </div>
            ) : sortedRoutines?.length === 0 ? (
              <div className="text-center py-20">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">No routine set</h3>
                <p className="text-muted-foreground mb-6">Add items to structure your daily flow.</p>
                <CreateRoutineDialog />
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {sortedRoutines?.map((item) => (
                  <div key={item.id} className="p-6 flex items-center gap-6 group hover:bg-secondary/30 transition-colors">
                    <div className="flex flex-col items-center min-w-[80px]">
                      <span className="text-sm font-semibold text-foreground">{item.startTime}</span>
                      <div className="w-px h-4 bg-border my-1" />
                      <span className="text-xs text-muted-foreground">{item.endTime}</span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-foreground">{item.activity}</h3>
                      <p className="text-sm text-muted-foreground">{item.dayOfWeek || "Daily"}</p>
                    </div>

                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 text-destructive hover:bg-destructive/10 hover:text-destructive transition-all"
                      onClick={() => deleteRoutine.mutate(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

function CreateRoutineDialog() {
  const [open, setOpen] = useState(false);
  const createRoutine = useCreateRoutine();

  const form = useForm<CreateRoutineRequest>({
    resolver: zodResolver(insertRoutineSchema),
    defaultValues: {
      activity: "",
      startTime: "09:00",
      endTime: "10:00",
      dayOfWeek: "Daily",
    },
  });

  const onSubmit = (data: CreateRoutineRequest) => {
    createRoutine.mutate(data, {
      onSuccess: () => {
        form.reset();
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Routine Item</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="activity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Activity</FormLabel>
                  <FormControl>
                    <Input placeholder="Morning Workout" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="dayOfWeek"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Frequency</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Daily, Mondays" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createRoutine.isPending}>
                Add Item
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
