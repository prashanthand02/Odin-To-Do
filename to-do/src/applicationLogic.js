// object controlling everything about to-do's
const ToDoControl = {
    todoArr: [],

    // constructor function to make to-do's
    MakeToDo(title, description, dueDate, priority, project) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.id = crypto.randomUUID();
    },

    // function to add to-do's to the array
    addToDo(title, description, dueDate, priority, project) {
        const newToDo = new this.MakeToDo (title, description, dueDate, priority, project);
        this.todoArr.push(newToDo);
    },

    // function to remove to-do
    removeToDO(name) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.name == name);

        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1);
        };
    }, 

    // function to update the to-do
    updateTodo(name, newListing) {
        const todoIdx = this.todoArr.findIndex((todo) => todo.name == name);

        if (todoIdx !== -1) {
            this.todoArr.splice(todoIdx, 1, newListing);
        };
    },
};