
const {
    addTask,
    completeTask,
    deleteTask,
    getPendingTasks,
    getCompletedTasks
} = require("../src/taskManager");

const test = require("node:test");
const assert = require("node:assert");

test("Add a new task", () => {
    const tasks = addTask([], "Complete assignment");

    assert.strictEqual(tasks.length, 1);
    assert.strictEqual(tasks[0].title, "Complete assignment");
});

test("Reject an empty task", () => {
    assert.throws(() => addTask([], ""), /cannot be empty/);
});

test("Complete a task", () => {
    const tasks = addTask([], "Study Java");
    const updated = completeTask(tasks, 1);

    assert.strictEqual(updated[0].completed, true);
});

test("Delete a task", () => {
    const tasks = addTask([], "Study Java");
    const updated = deleteTask(tasks, 1);

    assert.strictEqual(updated.length, 0);
});

test("Get pending tasks", () => {
    const tasks = addTask([], "Study Java");
    const pending = getPendingTasks(tasks);

    assert.strictEqual(pending.length, 1);
});

test("Get completed tasks", () => {
    const tasks = addTask([], "Study Java");
    const updated = completeTask(tasks, 1);
    const completed = getCompletedTasks(updated);

    assert.strictEqual(completed.length, 1);
});
