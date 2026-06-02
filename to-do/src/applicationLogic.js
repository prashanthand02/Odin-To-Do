// constructor function to make to-do's
function MakeToDo(title, description, dueDate, priority, project) {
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
        const newToDo = new MakeToDo(title, description, dueDate, priority, project);
        this.todoArr.push(newToDo);

        syncTodosToProjects();
    },

    // method to remove to-do
    removeToDO(name) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.title == name);

        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1);
        };
    }, 

    // method to update the to-do
    updateTodo(name, newListing) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.title == name);

        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1, newListing);
        };
    },
};

// object controlling everything about projects
const projectControl = {
    projects: [],

    // method to add project
    addProject(name) {
        this.projects.push({
            name: name,
            todos: []
        });
    },

    // method to remove project
    removeProject(name) {
        if (name == "default") {
            return;
        };

        const projectIdx = this.projects.findIndex((project) => project.name == name);

        if (projectIdx !== -1) {
            this.projects.splice(projectIdx, 1);
        };
    },
    
};

projectControl.addProject("default");

// function to add todo's in the project 
const syncTodosToProjects = () => {
    // clear all project todo arrays first
    projectControl.projects.forEach(project => project.todos = []);
    
    // then rebuild from scratch
    ToDoControl.todoArr.forEach(todo => {
        const projectIdx = projectControl.projects.findIndex(
            project => project.name === todo.project
        );

        if (projectIdx !== -1) {
            projectControl.projects[projectIdx].todos.push(todo);
        } else {
            projectControl.projects[0].todos.push(todo); // fallback to default
        }
    });
};


export {ToDoControl, projectControl, syncTodosToProjects};
