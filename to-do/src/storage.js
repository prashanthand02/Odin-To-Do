import { ToDoControl, projectControl, syncTodosToProjects } from "./applicationLogic.js";

const storage = {
    saveData() {
        localStorage.setItem(`todos`, JSON.stringify(ToDoControl.todoArr));
        localStorage.setItem(`projects`, JSON.stringify(projectControl.projects));
    },

    loadData() {
        const savedProjects = localStorage.getItem(`projects`);
        const savedToDos = localStorage.getItem(`todos`);

        if (savedProjects) {
            projectControl.projects = JSON.parse(savedProjects);
        };

        if (savedToDos) {
            ToDoControl.todoArr = JSON.parse(savedToDos);
            syncTodosToProjects();
        };
    }
};

export { storage };