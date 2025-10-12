import { STORAGE_KEYS } from './constants';

function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
}

function saveTasks(arr) {
  localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(arr));
}

function getTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.tasks)) || [];
}

export default {
  saveTask,
  saveTasks,
  getTasks,
};
