import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTasks, addTask, deleteTask, toggleTask } from "../api/tasks";
import TaskItem from "./TaskItem";
import { useState } from "react";
import Header from "./Header";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

function TaskComponent() {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: getTasks,
    retry: 1,
  });

  const [taskText, setTaskText] = useState<string>("");
  const [deletingTaskId, setDeletingTaskId] = useState<number | null>(null);

  const queryClient = useQueryClient();

  const addTaskMutation = useMutation({
    mutationFn: addTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: deleteTask,
    onError: (error: Error) => {
      alert(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const toggleTaskMutation = useMutation({
    mutationFn: toggleTask,

    onMutate: async (taskId: number) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

      queryClient.setQueryData<Task[]>(["tasks"], (old) =>
        old
          ? old.map((task) =>
            task.id === taskId
              ? { ...task, completed: !task.completed }
              : task
          )
          : []
      );

      return { previousTasks };
    },

    onError: (_error, _taskId, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  function handleAddTask() {
    if (taskText.trim() === "") return;

    addTaskMutation.mutate(taskText);
    setTaskText("");
  }

  function handleDeleteTask(id: number) {
    setDeletingTaskId(id);
    deleteTaskMutation.mutate(id, {
      onSettled: () => {
        setDeletingTaskId(null);
      }
    });
  }

  function handleToggleTask(id: number) {
    toggleTaskMutation.mutate(id);
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  if (isLoading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Loading tasks...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger text-center">
        <p className="mb-2">Failed to load tasks.</p>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() =>
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
          }
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <Header title="My Task App" description="Manage your daily tasks efficiently using React Query with real-time updates, caching, and optimistic UI handling." />

      <div className="container mt-4 col-7 mx-auto">
        <div className="card shadow border-0">
          
          <div className="card-header bg-primary bg-gradient text-white">
            <h5 className="mb-0">Manage Your Tasks</h5>
          </div>

          <div className="card-body">
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter a task"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                onKeyDown={(e: React.KeyboardEvent) => {
                  if (e.key === "Enter") handleAddTask();
                }}
              />
              <button
                className="btn btn-primary"
                onClick={handleAddTask}
                disabled={
                  addTaskMutation.isPending || taskText.trim().length === 0
                }
              >
                {addTaskMutation.isPending ? "Adding..." : "Add Task"}
              </button>
            </div>

            {completedTasks !== totalTasks ? (
              <p className="text-muted mb-3">
                Completed <strong>{completedTasks}</strong> out of{" "}
                <strong>{totalTasks}</strong>
              </p>
            ) : (
              <div className="alert alert-success">
                🎉 Congratulations! You have completed all tasks.
              </div>
            )}

            <ul className="list-group list-group-flush">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onDelete={handleDeleteTask}
                  onToggle={handleToggleTask}
                  isDeleting={deletingTaskId === task.id}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>

  );
}

export default TaskComponent;
