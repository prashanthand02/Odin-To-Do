import { ToDoControl, projectControl, makeToDo } from "./applicationLogic.js";
import pencilImg from "./imgs/pencil.svg";
import dustBinImg from "./imgs/dustBin.svg";

projectControl.addProject("gym");
projectControl.addProject(`school`)
ToDoControl.addToDo("homework", null, "tom", "high", "school");
ToDoControl.addToDo("do dishes", null, "tom", "high", "gym");
ToDoControl.addToDo("work out", null, "tom", "high", "gym");

const UIsystem = {
    // to add the projects 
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

            removeProjectBtn.addEventListener(`click`, () => {
                const idx = projectControl.projects.findIndex(project => project.id == removeProjectBtn.id);
                projectControl.removeProject(idx);

                projectName.innerHTML = ``;
                this.loadProjects();
                this.loadProjectToDos();
                const todosContainer = document.getElementById(`todos`);
                todosContainer.innerHTML = ``;
            });

            projectName.appendChild(project);
        };
    },

    //to load the todos 
    loadProjectToDos() {
        const todosContainer = document.getElementById(`todos`);
        const nameOfTheProject = document.querySelectorAll(`.nameOfTheProject`);
        nameOfTheProject.forEach(projectTitle => {
            let currentIdx = null;
            projectTitle.addEventListener(`click`, () => {
                todosContainer.textContent = ``;
                const idx = projectControl.projects.findIndex(project => project.id == projectTitle.id);
                const todoList = [...projectControl.projects[idx].todos];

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

                    tickBtn.addEventListener(`click`, () => {
                        if (tickBtn.classList.contains(`activeTickBtn`)) {
                            tickBtn.className = `taskCompleteBtn`;
                            todoName.className = ``;
                        } else {
                            tickBtn.className = `activeTickBtn`;
                            todoName.className = `activeToDoName`;
                        }
                    });

                    const dueDate = document.createElement(`p`);
                    dueDate.textContent = `${todoList[i].dueDate}`
                    nameDiv.appendChild(dueDate);

                    todoItem.appendChild(nameDiv);

                    const priorityDisplay = document.createElement(`p`);
                    priorityDisplay.textContent = `${todoList[i].priority}`;
                    todoItem.appendChild(priorityDisplay);

                    const updateBtn = document.createElement(`button`);
                    updateBtn.classList.add(`updateToDoBtn`);
                    updateBtn.id = todoList[i].id;
                    const updateImg = document.createElement(`img`);
                    updateImg.src = pencilImg;
                    updateBtn.appendChild(updateImg);
                    todoItem.appendChild(updateBtn);

                    // to open update form 
                    const closeUpdateToDo = document.getElementById(`closeUpdateToDo`);
                    closeUpdateToDo.addEventListener(`click`, () => updateToDoDialog.close());

                    const updateToDoForm = document.getElementById(`updateToDoForm`);

                    const updateToDoDialog = document.getElementById(`updateToDoDialog`);
                    updateBtn.addEventListener(`click`, () => {
                        currentIdx = i;
                        const idx = todoList.findIndex(todo => todo.id === updateBtn.id)
                        updateToDoDialog.showModal()

                        const newTitle = document.getElementById(`newTitle`);
                        const newDescription = document.getElementById(`newDescription`);
                        const newDueDate = document.getElementById(`NewdueDate`);
                        const newHighPriority = document.getElementById(`newHigh`);
                        const newMediumPriority = document.getElementById(`newMedium`);
                        const newLowPriority = document.getElementById(`newLow`);

                        //adding exisitg values to the form 
                        newTitle.value = todoList[idx].title;
                        newDescription.value = todoList[idx].description;
                        newDueDate.value = todoList[idx].dueDate;
                        
                        if (todoList[idx].priority == "high") {
                            newHighPriority.checked = true;
                        } else if (todoList[idx].priority == "medium") {
                            newMediumPriority.checked = true;
                        } else if (todoList[idx].priority == "low") {
                            newLowPriority.checked = true;
                        };
                    });
                    const updateToDoform = document.getElementById(`updateToDoForm`);
                    
                    updateToDoform.addEventListener(`submit`, (e) => {
                        e.preventDefault();
                        const data = new FormData(updateToDoform);

                        const todoId = todoList[currentIdx].id

                        const updatedTitle = data.get(`newTitle`) || todoList[currentIdx].title;
                        const updatedDescription = data.get(`newDescription`) || todoList[currentIdx].description;
                        const updatedDueDate = data.get(`newDueDate`) || todoList[currentIdx].dueDate;
                        const updatedPriority = data.get(`newPriority`) || todoList[currentIdx].priority;
                        const updatedProject = todoList[currentIdx].project;

                        const updatedToDo = new makeToDo(updatedTitle, updatedDescription, updatedDueDate, updatedPriority, updatedProject);

                        ToDoControl.updateTodo(todoId , updatedToDo)
                        updateToDoDialog.close()
                        projectTitle.click();
                        this.loadProjects(); 
                        this.loadProjectToDos();
                    });

                    // to remove to-do from the project 
                    const removeToDoBtn = document.createElement(`button`);
                    removeToDoBtn.classList.add(`removeToDoBtn`);
                    const removeBtmImg = document.createElement(`img`);
                    removeBtmImg.src = dustBinImg;
                    removeToDoBtn.appendChild(removeBtmImg);
                    removeToDoBtn.id = todoList[i].id;
                    todoItem.appendChild(removeToDoBtn);

                    removeToDoBtn.addEventListener(`click`, () => {
                        ToDoControl.removeToDo(removeToDoBtn.id);
                        projectTitle.click();
                    });
                    
                    todoDiv.appendChild(todoItem);

                    const ToDoDescription = document.createElement(`p`);
                    ToDoDescription.textContent = `${todoList[i].description}`;
                    todoDiv.appendChild(ToDoDescription)

                    todosContainer.appendChild(todoDiv);
                };
                
            });
        });
    },
    
    // to add new project 
    addNewProject() { 
         const newProjectBtn = document.getElementById(`addProjectBtn`); 
         const newProjectDialog = document.getElementById(`addProject`); 
         const closeNewProjectDialog = document.getElementById(`closeAddProject`); 
         newProjectBtn.addEventListener(`click`, () => { 
             newProjectDialog.showModal(); 
         }); 
         closeNewProjectDialog.addEventListener(`click`, () => { 
             newProjectDialog.close(); 
         }); 
         const addProjectForm = document.getElementById(`addProjectForm`); 
         addProjectForm.addEventListener(`submit`, (e) => { 
             e.preventDefault(); 
             const data = new FormData(e.target); 
             projectControl.addProject(data.get(`projectName`)); 
             newProjectDialog.close(); 
             addProjectForm.reset(); 
             this.loadProjects(); 
             this.loadProjectToDos(); 
         }); 
     }, 

    // to add new to-do
    newToDoform() { 
         const newToDodialog = document.getElementById(`newToDodialog`); 
         const closeNewToDo = document.getElementById(`closeNewToDo`); 
        const newToDoBtn = document.getElementById(`newToDoBtn`); 
        newToDoBtn.addEventListener(`click`, () => { 
            newToDodialog.showModal(); 
        }); 
        closeNewToDo.addEventListener(`click`, () => { 
            newToDodialog.close(); 
        }); 
        const newToDoForm = document.getElementById(`newToDoForm`); 
        newToDoForm.addEventListener(`submit`, (e) => { 
            e.preventDefault(); 
            const data = new FormData(e.target); 
            ToDoControl.addToDo( 
                data.get(`title`), 
                data.get(`description`), 
                data.get(`dueDate`), 
                data.get(`priority`), 
                data.get(`project`) 
            ); 
            newToDodialog.close(); 
            newToDoForm.reset(); 
            this.loadProjects(); 
            this.loadProjectToDos(); 
        });
    }
};
export { UIsystem } ; 