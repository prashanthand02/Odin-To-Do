// constructor function to make to-do's
function makeToDo(title, description, dueDate, priority, project) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.project = project;
    this.id = crypto.randomUUID();
}

// object controlling everything about to-do's
const ToDoControl = {
    todoArr: [],

    // method to add to-do's to the array
    addToDo(title, description, dueDate, priority, project) {
        const newToDo = new makeToDo(title, description, dueDate, priority, project);
        this.todoArr.push(newToDo);

        syncTodosToProjects();
    },

    // method to remove to-do
    removeToDo(idx) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.id == idx);
        
        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1);
        };
        syncTodosToProjects();

    },  

    // method to update the to-do
    updateTodo(id, newListing) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.id == id);
        
        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1, newListing);
        };
        syncTodosToProjects();
    },
};

// object controlling everything about projects
const projectControl = {
    projects: [],

    // method to add project
    addProject(name) {
        this.projects.push({
            name: name,
            todos: [],
            id: crypto.randomUUID(),
        });
    },

    // method to remove project1);
    removeProject(idx) {
        if (projectControl.projects[idx].name == `default`) {
            return;
        }; 

        const projectName = projectControl.projects[idx].name;
        ToDoControl.todoArr = ToDoControl.todoArr.filter(
            todo => todo.project !== projectName
        );

        this.projects.splice(idx, 1)
    },
    
};

projectControl.addProject("default");

// function to add todo's in the project 
const syncTodosToProjects = () => {
    projectControl.projects.forEach(project => project.todos = []);
    ToDoControl.todoArr.forEach(todo => {
        const projectIdx = projectControl.projects.findIndex(
            project => project.name === todo.project
        );

        if (projectIdx !== -1) {
            projectControl.projects[projectIdx].todos.push(todo);
        } else {
            projectControl.addProject(todo.project);
        }
    });
};


export {ToDoControl, projectControl, makeToDo};
