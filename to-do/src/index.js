import { UIsystem } from "./UIcontrol.js";
import { storage } from "./storage.js";
import "./index.css";
import "./forms.css";

storage.loadData();
UIsystem.loadProjects();
UIsystem.loadProjectToDos();
UIsystem.addNewProject();
UIsystem.newToDoform();