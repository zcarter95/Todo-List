import "./styles.css"
import ToDoItem from "./modules/Item";
import ToDoProject from "./modules/Project";
import ToDoList from "./modules/List";
import UI from "./modules/UI";

function saveToDoList() {
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}

function loadToDoList() {
    try {
        const raw = localStorage.getItem("toDoList");
        if (!raw) return null;
        return ToDoList.fromData(JSON.parse(raw));
    }
     catch (error) {
        console.error("Error loading to-do list from localStorage:", error);
        return null;
     }
}

let toDoList = loadToDoList();
if (!toDoList) {
    toDoList = new ToDoList();
    toDoList.addProject(new ToDoProject("Default"));
    saveToDoList();
}

console.log("loaded list:", toDoList);

let currentProject = toDoList.projects[0];
UI.currentProject = currentProject;
let currentTaskId = "";


document.addEventListener('DOMContentLoaded', ready);
function ready() {
    UI.createProjectModal();
    UI.createTaskModal();
    toDoList.projects.forEach(project => {
        UI.displayProjects(project);
    });
    UI.getNewProjectData();
    UI.getTaskData("new-task");
    UI.getTaskData("update-task");
    UI.displayCurrentProject(currentProject);
    UI.displayTasks(currentProject);
    UI.getCurrentProject();
}

export function addToDoItemToProject(item) {
    let task = new ToDoItem(item.title, item.description, item.dueDate, item.priority);
    currentProject.addItem(task);
    UI.displayTasks(currentProject);
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}

export function updateTask(item) {
    let currentTask = currentProject.items.find(task => task.id === currentTaskId);
    currentTask.title = item.title;
    currentTask.description = item.description;
    currentTask.dueDate = item.dueDate;
    currentTask.priority = item.priority;
    UI.displayTasks(currentProject);
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}

export function addToDoProjectToList(item) {
    let project = new ToDoProject(item.title);
    toDoList.addProject(project);
    UI.displayProjects(project);
    UI.getCurrentProject();
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}

export function setCurrentProject(project) {
    const projectId = project.id;
    const selectedProject = toDoList.projects.find(p => p.id === projectId);
    currentProject = selectedProject;
    UI.currentProject = currentProject;
    UI.displayCurrentProject(currentProject);
    UI.displayTasks(currentProject);
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}

export function currentUpdateTask(taskId) {
    currentTaskId = taskId
}

export function removeTaskFromProject(taskId) {
    currentProject.removeItem(taskId);
    UI.displayTasks(currentProject);
    if (currentProject.items.length === 0) {
        UI.displayCurrentProject(currentProject);
    }
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
}