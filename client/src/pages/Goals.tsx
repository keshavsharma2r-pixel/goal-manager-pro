import { useGoals } from "@/hooks/use-goals";
import { Navigation } from "@/components/Navigation";
import { GoalCard } from "@/components/GoalCard";
import { CreateGoalDialog } from "@/components/CreateGoalDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Goals() {
  const { data: goals, isLoading } = useGoals();

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      <Navigation />
      
      <main className="flex-1 lg:ml-72 p-4 sm:p-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">My Goals</h1>
              <p className="text-muted-foreground mt-1">Track your progress and achieve your targets.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
              <CreateGoalDialog />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}
            </div>
          ) : goals?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl border border-border border-dashed">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Filter className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">No goals yet</h3>
              <p className="text-muted-foreground max-w-sm text-center mb-6">
                Create your first goal to start tracking your progress and managing your time effectively.
              </p>
              <CreateGoalDialog />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goals?.map(goal => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
