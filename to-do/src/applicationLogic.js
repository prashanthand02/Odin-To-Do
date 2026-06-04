// no storage import here

function makeToDo(title, description, dueDate, priority, project) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.project = project;
    this.id = crypto.randomUUID();
}

const ToDoControl = {
    todoArr: [],

    addToDo(title, description, dueDate, priority, project) {
        const newToDo = new makeToDo(title, description, dueDate, priority, project);
        this.todoArr.push(newToDo);
        syncTodosToProjects();
    },

    removeToDo(idx) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.id == idx);
        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1);
        };
        syncTodosToProjects();
    },

    updateTodo(id, newListing) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.id == id);
        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1, newListing);
        };
        syncTodosToProjects();
    },
};

const projectControl = {
    projects: [],

    addProject(name) {
        this.projects.push({
            name: name,
            todos: [],
            id: crypto.randomUUID(),
        });
    },

    removeProject(idx) {
        if (projectControl.projects[idx].name == `default`) return;

        const projectName = projectControl.projects[idx].name;
        ToDoControl.todoArr = ToDoControl.todoArr.filter(
            todo => todo.project !== projectName
        );
        this.projects.splice(idx, 1);
    },
};

projectControl.addProject("default");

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

export { ToDoControl, projectControl, makeToDo, syncTodosToProjects };