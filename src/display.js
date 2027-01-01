import checkedCircle from "./images/icons/circle-tick.svg";
import uncheckedCircle from "./images/icons/circle.svg";

function createTaskDisplay(task) {

    //create the main container
    let taskDisplay = document.createElement("div");
    taskDisplay.classList.add("task");
    taskDisplay.dataset.id = task.id;
    
    //create the checkbox
    let taskMarkBtn = document.createElement("button");
    taskMarkBtn.classList.add("task-mark-btn");

    taskMarkBtn.addEventListener("click", (event)=> {
        if (task.marked) {
            task.marked = false;
            resetTaskDisplay(event.currentTarget.parentElement);
        }
        else {
            task.marked = true;
            completeTaskDisplay(event.currentTarget.parentElement);
        }
    });
    
    let checkImg = document.createElement("img");
    checkImg.classList.add("task-mark-img");
    checkImg.src = task.marked? checkedCircle : uncheckedCircle;

    taskMarkBtn.appendChild(checkImg);


    //create the task title div
    let taskTitle = document.createElement("div");
    taskTitle.classList.add("task-title");
    taskTitle.textContent = task.title;


    // add checkbox div and task title div
    taskDisplay.appendChild(taskMarkBtn);
    taskDisplay.appendChild(taskTitle);
    

    return taskDisplay;
}

function createListDisplay(project, toDoList) {
    let list = document.createElement("div");
    list.classList.add("list");

    let title = document.createElement("div");
    title.classList.add("list-title");
    title.textContent = project.name;

    list.appendChild(title);

    let listContent = document.createElement("div");
    listContent.classList.add("list-content");

    for (let i = 0; i < project.itemList.length; i++) {
        let task = toDoList.getCard(project.itemList[i]);
        let card = createTaskDisplay(task);

        listContent.appendChild(card);
    }

    list.appendChild(listContent);

    let addTaskBtn = document.createElement("button");
    addTaskBtn.innerText = "+ Add Item";
    addTaskBtn.classList.add("add-task-btn");
    addTaskBtn.dataset.projectId = project.id;

    list.appendChild(addTaskBtn);

    return list;
}

function addListDisplayToPage(listDisplay) {
    let mainContent = document.querySelector(".main-container");
    let addList = mainContent.querySelector(".add-list");
    addList.before(listDisplay);
}

function completeTaskDisplay(task) {
    let checkImg = task.querySelector(".task-mark-img");
    let checkTitle = task.querySelector(".task-title");

    checkTitle.classList.add("task-done");
    checkImg.src = checkedCircle;
}

function resetTaskDisplay(task) {
    let checkImg = task.querySelector(".task-mark-img");
    let checkTitle = task.querySelector(".task-title");

    checkTitle.classList.remove("task-done");
    checkImg.src = uncheckedCircle;
}

export {createTaskDisplay, createListDisplay, addListDisplayToPage};