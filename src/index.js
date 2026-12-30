import { ChecklistItem, ToDo, Project, ToDoList } from "./util.js";
import { createTaskDisplay, createListDisplay, addListDisplayToPage } from "./display.js";



//test functions
function testFunction() {
    let list = new ToDoList();
    list.AddItem("go for a walk");
    list.AddItem("Attend CF Contest", "CF contest at 8:05pm on December 24");
    list.AddItem("study 1 hr");
    list.CreateProject("Competetive Programming");
    list.AddTaskToProject(1, 1);
    list.AddTaskToProject(2, 1);
    list.AddTaskToProject(3, 1);
    return list;
}

function printTasks(list, property=null) {
    let tasks = list.allTasks;
    for (const value of tasks.values()) {
        if (property)
            console.log(value[property]);
        else
            console.log(value);
    }

    console.log("done...");
}

let list = testFunction();
let project = list.allProjects.get(1);
console.log(list);
console.log(project);
let listDisplay = createListDisplay(project, list);
addListDisplayToPage(listDisplay);


