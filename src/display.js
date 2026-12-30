function createTaskDisplay(task) {
    let taskDisplay = document.createElement("div");
    taskDisplay.classList.add("task");

    taskDisplay.textContent = task.title;
    taskDisplay.dataset.id = task.id;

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

export {createTaskDisplay, createListDisplay, addListDisplayToPage};