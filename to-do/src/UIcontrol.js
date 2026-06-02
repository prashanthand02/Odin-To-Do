import { ToDoControl, projectControl } from "./applicationLogic.js";

projectControl.addProject("gym");
function UIsystem() {
    // to add the projects 
    const projectName = document.getElementById(`projectName`);
    for (let i = 0; i < projectControl.projects.length; i++) {
        const project = document.createElement(`div`);
        
        let Name = document.createElement(`p`);
        Name.textContent = `${projectControl.projects[i].name}`;
        project.appendChild(Name);
        
        const removeProjectBtn = document.createElement(`button`);
        removeProjectBtn.textContent = `X`;
        removeProjectBtn.id = projectControl.projects[i].id;
        project.appendChild(removeProjectBtn);

        removeProjectBtn.addEventListener(`click`, () => {
            const idx = projectControl.projects.findIndex(project => project.id == removeProjectBtn.id);
            projectControl.removeProject(idx);

            projectName.innerHTML = ``;
            UIsystem();
        })

        projectName.appendChild(project);

    };
};
export { UIsystem } ;
