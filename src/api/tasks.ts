
export type Task = {
    id: number;
    text: string;
    completed: boolean;
};

const delay = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));

const STORAGE_KEY = "tasks";

function readTasks(): Task[] {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    return storedTasks ? JSON.parse(storedTasks) : [];
}

function writeTasks(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export async function getTasks(): Promise<Task[]> {
    await delay(500);//only for Understanding
    return readTasks();
}

export async function addTask(text: string): Promise<Task> {
    await delay(500);//only for Understanding

    const tasks = readTasks();

    const newTask: Task = {
        id: Date.now(),
        text,
        completed: false,
    };

    writeTasks([...tasks, newTask]);

    return newTask;
}

export async function deleteTask(id: number): Promise<void> {
    await delay(500);//only for Understanding

    if (Math.random() < 0.3) {
        throw new Error("Failed to delete task");
    }

    const tasks = readTasks().filter(task => task.id !== id);
    writeTasks(tasks);

}

export async function toggleTask(id: number): Promise<void> {
    await delay(300);//only for Understanding
    const tasks = readTasks().map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    writeTasks(tasks);
}
