import { motion } from "framer-motion";
import { Calendar, Clock, MoreVertical, Plus } from "lucide-react";
import { format } from "date-fns";
import { type Goal } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteGoal } from "@/hooks/use-goals";
import { useState } from "react";
import { LogHoursDialog } from "./LogHoursDialog";

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const deleteGoal = useDeleteGoal();
  const [isLogOpen, setIsLogOpen] = useState(false);

  const percentage = Math.min(Math.round((goal.currentHours / goal.targetHours) * 100), 100);
  const isCompleted = percentage >= 100;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="group relative bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mb-2 ${
              isCompleted 
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" 
                : "bg-primary/10 text-primary"
            }`}>
              {isCompleted ? "Completed" : "Active"}
            </span>
            <h3 className="text-xl font-bold font-display tracking-tight text-foreground group-hover:text-primary transition-colors">
              {goal.title}
            </h3>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={() => deleteGoal.mutate(goal.id)}
              >
                Delete Goal
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="text-sm text-muted-foreground mb-6 line-clamp-2 h-10">
          {goal.description || "No description provided."}
        </p>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-foreground">{percentage}% Complete</span>
            <span className="text-muted-foreground">{goal.currentHours} / {goal.targetHours} hrs</span>
          </div>
          
          <Progress value={percentage} className="h-2" indicatorClassName={isCompleted ? "bg-green-500" : ""} />

          <div className="flex items-center justify-between pt-2 border-t border-border/50">
            <div className="flex items-center text-xs text-muted-foreground">
              {goal.deadline && (
                <>
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  {format(new Date(goal.deadline), "MMM d, yyyy")}
                </>
              )}
            </div>
            
            <Button 
              size="sm" 
              variant="secondary" 
              className="h-8 hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => setIsLogOpen(true)}
              disabled={isCompleted}
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Log Time
            </Button>
          </div>
        </div>
      </motion.div>

      <LogHoursDialog 
        goalId={goal.id} 
        goalTitle={goal.title} 
        isOpen={isLogOpen} 
        onOpenChange={setIsLogOpen} 
      />
    </>
  );
}
