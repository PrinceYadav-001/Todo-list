import { ChecklistItem, ToDo, Project, ToDoList } from "./util.js";



//test functions
function testFunction() {
    let list = new ToDoList();
    list.AddItem("go for a walk");
    list.AddItem("Attend CF Contest", "CF contest at 8:05pm on December 24");
    list.CreateProject("Competetive Programming");
    list.AddTaskToProject(2, 1);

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
console.log(list);

