import { create } from "zustand";

const useTask = create((set) => ({
    tasks: [],
    editingTask: null,

    addTask: (task) =>
        set((state) => ({
            tasks: [
                ...state.tasks,
                {
                    id: state.tasks.length + 1,
                    ...task,
                },
            ],
        })),

    deleteTask: (id) =>
        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== id),

        })),

    setEditingTask: (task) =>
        set({
            editingTask: task,
        }),

    updateTask: (updatedTask) =>
        set((state) => ({
            tasks: state.tasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
            ),
            editingTask: null,
        })),

    clearEditingTask: () =>
        set({
            editingTask: null,
        }),
}))

export default useTask;