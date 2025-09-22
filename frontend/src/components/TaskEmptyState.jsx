import React from "react";
import { Card } from "./ui/card";
import { ListCheck } from "lucide-react";

const messages = {
  active: {
    title: "No active tasks",
    description: 'Switch to "All" to see your active tasks',
  },
  completed: {
    title: "No completed tasks yet",
    description: 'Switch to "All" to see your completed tasks',
  },
  all: {
    title: "No tasks available",
    description: "Add your first task",
  },
};

const TaskEmptyState = ({ filter }) => {
  const { title, description } = messages[filter] || messages.all;

  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3">
        <ListCheck className="size-12 mx-auto text-muted-foreground" />

        <div>
          <h3 className="font-medium text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  );
};

export default TaskEmptyState;
