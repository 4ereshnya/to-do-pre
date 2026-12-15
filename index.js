const defaultTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "to-do-tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.getElementById("to-do__item-template");

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(savedTasks) && savedTasks.every((item) => typeof item === "string")) {
      return savedTasks;
    }
  } catch (error) {
    console.warn("Не удалось прочитать сохранённые задачи", error);
  }

  return defaultTasks;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  return Array.from(itemsNamesElements, (element) => element.textContent);
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Не удалось сохранить задачи", error);
  }
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  let previousText = item;

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener("click", () => {
    previousText = textElement.textContent;
    textElement.setAttribute("contenteditable", "");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.removeAttribute("contenteditable");
    textElement.textContent = textElement.textContent.trim() || previousText;
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function handleSubmit(event) {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) {
    inputElement.setCustomValidity("Введите текст задачи.");
    inputElement.reportValidity();
    return;
  }

  listElement.prepend(createItem(item));
  saveTasks(getTasksFromDOM());
  formElement.reset();
}

loadTasks().forEach((item) => listElement.append(createItem(item)));
formElement.addEventListener("submit", handleSubmit);
inputElement.addEventListener("input", () => {
  inputElement.setCustomValidity("");
});
