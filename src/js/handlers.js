import { nanoid } from 'nanoid';
import localStorageApi from './local-storage-api';
import { renderTasks } from './render-tasks';
import { STORAGE_KEYS } from './constants';

export function onHeaderFormSubmit(event) {
  event.preventDefault();

  const { taskName, taskDescription } = event.target.elements;

  const taskNameValue = taskName.value.trim();
  const taskDescriptionValue = taskDescription.value.trim();

  if (taskDescriptionValue === '' || taskNameValue === '') {
    alert('ok');
  }

  const task = {
    name: taskNameValue,
    description: taskDescriptionValue,
    id: nanoid(),
  };

  localStorageApi.saveTask(task);

  renderTasks();
  event.target.reset();
}

export function onTaskListBtnClick(event) {
  if (!event.target.classList.contains('task-list-item-btn')) {
    return;
  }

  const itemId = event.target.dataset.id;
  const tasksList = localStorageApi.getTasks();

  event.target.closest('.task-list-item').remove();
  const filteredList = tasksList.filter(task => task.id !== itemId);

  localStorageApi.saveTasks(filteredList);
}
