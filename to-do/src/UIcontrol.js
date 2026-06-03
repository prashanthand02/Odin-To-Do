import { ToDoControl, projectControl } from "./applicationLogic.js";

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
                UIsystem.loadProjects();
            });

            projectName.appendChild(project);
        };
    },

    //to load the todos 
    loadProjectToDos() {
        const todosContainer = document.getElementById(`todos`);
        const nameOfTheProject = document.querySelectorAll(`.nameOfTheProject`);
        
        nameOfTheProject.forEach(projectTitle => {
            projectTitle.addEventListener(`click`, () => {
                todosContainer.textContent = ``;
                const idx = projectControl.projects.findIndex(project => project.id == projectTitle.id);
                const todoList = [...projectControl.projects[idx].todos];

                for (let i = 0; i < todoList.length; i++) {
                    const todoItem = document.createElement(`div`);

                    const tickBtn = document.createElement(`button`);
                    tickBtn.classList.add(`taskCompleteBtn`);
                    todoItem.appendChild(tickBtn);

                    const nameDiv = document.createElement(`div`);

                    const todoName = document.createElement(`p`);
                    todoName.textContent = `${todoList[i].title}`;
                    nameDiv.appendChild(todoName);

                    const dueDate = document.createElement(`p`);
                    dueDate.textContent = `${todoList[i].dueDate}`
                    nameDiv.appendChild(dueDate);

                    todoItem.appendChild(nameDiv);

                    const priorityDisplay = document.createElement(`p`);
                    priorityDisplay.textContent = `${todoList[i].priority}`;
                    todoItem.appendChild(priorityDisplay);

                    const updateBtn = document.createElement(`button`);
                    updateBtn.classList.add(`updateToDoBtn`);
                    updateBtn.textContent = `updateBtn`;
                    todoItem.appendChild(updateBtn);

                    const removeToDoBtn = document.createElement(`button`);
                    removeToDoBtn.classList.add(`removeToDoBtn`);
                    removeToDoBtn.textContent = `removeBtn`;
                    removeToDoBtn.id = todoList[i].id;
                    todoItem.appendChild(removeToDoBtn);

                    removeToDoBtn.addEventListener(`click`, () => {
                        ToDoControl.removeToDo(removeToDoBtn.id);
                        projectTitle.click();
                    })

                    todosContainer.appendChild(todoItem);
                };
                
            });
        });
    },
    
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
     },
};
export { UIsystem } ; 