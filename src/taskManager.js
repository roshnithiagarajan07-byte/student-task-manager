
function addTask(tasks, title) {
    if (!title || !title.trim()) {
        throw new Error("Task title cannot be empty");
    }

    const nextId = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;

    return [
        ...tasks,
        {
            id: nextId,
            title: title.trim(),
            completed: false
        }
    ];
}

function completeTask(tasks, id) {
    return tasks.map(task =>
        task.id === id
            ? { ...task, completed: true }
            : task
    );
}

function deleteTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}

function getPendingTasks(tasks) {
    return tasks.filter(task => !task.completed);
}

function getCompletedTasks(tasks) {
    return tasks.filter(task => task.completed);
}

module.exports = {
    addTask,
    completeTask,
    deleteTask,
    getPendingTasks,
    getCompletedTasks
};
