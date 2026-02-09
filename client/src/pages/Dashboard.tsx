import { useAuth } from "@/hooks/use-auth";
import { useGoals } from "@/hooks/use-goals";
import { Navigation } from "@/components/Navigation";
import { GoalCard } from "@/components/GoalCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Clock, Target, CalendarDays } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: goals, isLoading } = useGoals();

  const activeGoals = goals?.filter(g => g.status === 'active') || [];
  const totalHoursLogged = goals?.reduce((acc, curr) => acc + (curr.currentHours || 0), 0) || 0;
  const completedGoals = goals?.filter(g => (g.currentHours / g.targetHours) >= 1).length || 0;

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      <Navigation />
      
      <main className="flex-1 lg:ml-72 p-4 sm:p-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">
                Good {new Date().getHours() < 12 ? "morning" : "afternoon"}, {user?.firstName}
              </h1>
              <p className="text-muted-foreground mt-1">
                Here's your productivity overview for {format(new Date(), "EEEE, MMMM d")}.
              </p>
            </div>
            <div className="bg-card px-4 py-2 rounded-lg border border-border shadow-sm flex items-center gap-3">
              <CalendarDays className="w-5 h-5 text-primary" />
              <span className="font-medium text-sm">{format(new Date(), "MMMM yyyy")}</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard 
              label="Active Goals" 
              value={activeGoals.length} 
              icon={Target} 
              color="text-blue-500" 
              bg="bg-blue-500/10"
            />
            <StatCard 
              label="Total Hours" 
              value={totalHoursLogged.toFixed(1)} 
              icon={Clock} 
              color="text-primary" 
              bg="bg-primary/10"
            />
            <StatCard 
              label="Completed" 
              value={completedGoals} 
              icon={Flame} 
              color="text-orange-500" 
              bg="bg-orange-500/10"
            />
          </div>

          {/* Goals Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-display">Active Goals</h2>
            </div>
            
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}
              </div>
            ) : activeGoals.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">No active goals</h3>
                <p className="text-muted-foreground">Start by creating a goal in the Goals tab.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeGoals.map(goal => (
                  <GoalCard key={goal.id} goal={goal} />
                ))}
              </div>
            )}
          </section>

        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-5">
      <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-7 h-7 ${color}`} />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold font-display tracking-tight">{value}</p>
      </div>
    </div>
  );
}
