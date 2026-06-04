import { ToDoControl, projectControl, makeToDo } from "./applicationLogic.js";
import { storage } from "./storage.js";

const UIsystem = {
    loadProjects() {
        const projectName = document.getElementById(`projectName`);
        projectName.innerHTML = ``;
        for (let i = 0; i < projectControl.projects.length; i++) {
            const project = document.createElement(`div`);
            
            let Name = document.createElement(`p`);
            Name.classList.add(`nameOfTheProject`);
            Name.id = projectControl.projects[i].id;
            Name.textContent = `${projectControl.projects[i].name}`;
            project.appendChild(Name);
            
            const removeProjectBtn = document.createElement(`button`);
            removeProjectBtn.classList.add(`removeProjectBtn`);
            removeProjectBtn.textContent = `X`;
            removeProjectBtn.id = projectControl.projects[i].id;
            project.appendChild(removeProjectBtn);

            removeProjectBtn.onclick = () => {
                const idx = projectControl.projects.findIndex(project => project.id == removeProjectBtn.id);
                projectControl.removeProject(idx);
                storage.saveData();
                const todosContainer = document.getElementById(`todos`);
                todosContainer.innerHTML = ``;
                this.loadProjects();
                this.loadProjectToDos();
            };

            projectName.appendChild(project);
        };
    },

    loadProjectToDos() {
        const todosContainer = document.getElementById(`todos`);
        const nameOfTheProject = document.querySelectorAll(`.nameOfTheProject`);

        nameOfTheProject.forEach(projectTitle => {
            let currentIdx = null;

            projectTitle.onclick = () => {
                document.querySelectorAll(`#projectName > div`).forEach(div => {
                    div.classList.remove(`activeProject`);
                });
                projectTitle.parentElement.classList.add(`activeProject`);

                todosContainer.textContent = ``;
                const idx = projectControl.projects.findIndex(project => project.id == projectTitle.id);
                const todoList = [...projectControl.projects[idx].todos];

                const updateToDoDialog = document.getElementById(`updateToDoDialog`);
                const updateToDoform = document.getElementById(`updateToDoForm`);
                const closeUpdateToDo = document.getElementById(`closeUpdateToDo`);

                closeUpdateToDo.onclick = () => updateToDoDialog.close();

                updateToDoform.onsubmit = (e) => {
                    e.preventDefault();
                    const data = new FormData(updateToDoform);

                    const todoId = todoList[currentIdx].id;
                    const updatedTitle = data.get(`newTitle`) || todoList[currentIdx].title;
                    const updatedDescription = data.get(`newDescription`) || todoList[currentIdx].description;
                    const updatedDueDate = data.get(`NewdueDate`) || todoList[currentIdx].dueDate;
                    const updatedPriority = data.get(`newPriority`) || todoList[currentIdx].priority;
                    const updatedProject = todoList[currentIdx].project;

                    const updatedToDo = new makeToDo(updatedTitle, updatedDescription, updatedDueDate, updatedPriority, updatedProject);
                    updatedToDo.id = todoId;

                    ToDoControl.updateTodo(todoId, updatedToDo);
                    storage.saveData();
                    updateToDoDialog.close();
                    projectTitle.click();
                };

                for (let i = 0; i < todoList.length; i++) {
                    const todoDiv = document.createElement(`div`);
                    todoDiv.classList.add(`todoDiv`);
                    const todoItem = document.createElement(`div`);
                    todoItem.classList.add(`todoItems`);

                    const tickBtn = document.createElement(`button`);
                    tickBtn.classList.add(`taskCompleteBtn`);
                    tickBtn.id = todoList[i].id;
                    todoItem.appendChild(tickBtn);

                    const nameDiv = document.createElement(`div`);
                    nameDiv.className = `nameDiv`;

                    const todoName = document.createElement(`p`);
                    todoName.textContent = `${todoList[i].title}`;
                    nameDiv.appendChild(todoName);

                    tickBtn.onclick = () => {
                        if (tickBtn.classList.contains(`activeTickBtn`)) {
                            tickBtn.className = `taskCompleteBtn`;
                            todoName.className = ``;
                        } else {
                            tickBtn.className = `activeTickBtn`;
                            todoName.className = `activeToDoName`;
                        }
                    };

                    const dueDate = document.createElement(`p`);
                    dueDate.textContent = `${todoList[i].dueDate}`;
                    nameDiv.appendChild(dueDate);

                    todoItem.appendChild(nameDiv);

                    const priorityDisplay = document.createElement(`p`);
                    priorityDisplay.textContent = `${todoList[i].priority}`;
                    todoItem.appendChild(priorityDisplay);

                    const updateBtn = document.createElement(`button`);
                    updateBtn.classList.add(`updateToDoBtn`);
                    updateBtn.id = todoList[i].id;
                    updateBtn.textContent = `updateBtn`;
                    todoItem.appendChild(updateBtn);

                    updateBtn.onclick = () => {
                        currentIdx = i;
                        updateToDoDialog.showModal();

                        document.getElementById(`newTitle`).value = todoList[i].title;
                        document.getElementById(`newDescription`).value = todoList[i].description;
                        document.getElementById(`NewdueDate`).value = todoList[i].dueDate;

                        if (todoList[i].priority == `high`) {
                            document.getElementById(`newHigh`).checked = true;
                        } else if (todoList[i].priority == `medium`) {
                            document.getElementById(`newMedium`).checked = true;
                        } else if (todoList[i].priority == `low`) {
                            document.getElementById(`newLow`).checked = true;
                        };
                    };

                    const removeToDoBtn = document.createElement(`button`);
                    removeToDoBtn.classList.add(`removeToDoBtn`);
                    removeToDoBtn.textContent = `removeBtn`;
                    removeToDoBtn.id = todoList[i].id;
                    todoItem.appendChild(removeToDoBtn);

                    removeToDoBtn.onclick = () => {
                        ToDoControl.removeToDo(removeToDoBtn.id);
                        storage.saveData();
                        projectTitle.click();
                    };

                    todoDiv.appendChild(todoItem);

                    const ToDoDescription = document.createElement(`p`);
                    ToDoDescription.textContent = `${todoList[i].description}`;
                    todoDiv.appendChild(ToDoDescription);

                    todosContainer.appendChild(todoDiv);
                };
            };
        });
    },

    addNewProject() {
        const newProjectBtn = document.getElementById(`addProjectBtn`);
        const newProjectDialog = document.getElementById(`addProject`);
        const closeNewProjectDialog = document.getElementById(`closeAddProject`);

        newProjectBtn.onclick = () => newProjectDialog.showModal();
        closeNewProjectDialog.onclick = () => newProjectDialog.close();

        const addProjectForm = document.getElementById(`addProjectForm`);
        addProjectForm.onsubmit = (e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            projectControl.addProject(data.get(`projectName`));
            storage.saveData();
            newProjectDialog.close();
            addProjectForm.reset();
            this.loadProjects();
            this.loadProjectToDos();
        };
    },

    newToDoform() {
        const newToDodialog = document.getElementById(`newToDodialog`);
        const closeNewToDo = document.getElementById(`closeNewToDo`);
        const newToDoBtn = document.getElementById(`newToDoBtn`);

        newToDoBtn.onclick = () => newToDodialog.showModal();
        closeNewToDo.onclick = () => newToDodialog.close();

        const newToDoForm = document.getElementById(`newToDoForm`);
        newToDoForm.onsubmit = (e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            ToDoControl.addToDo(
                data.get(`title`),
                data.get(`description`),
                data.get(`dueDate`),
                data.get(`priority`),
                data.get(`project`)
            );
            storage.saveData();
            newToDodialog.close();
            newToDoForm.reset();
            this.loadProjects();
            this.loadProjectToDos();
        };
    }
};

export { UIsystem };