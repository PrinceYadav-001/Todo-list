console.log("hello world");

class todo {
    constructor(
        id,
        title = "No Title",
        desc = "No description",
        duedate = null,
        priority = null)
    {
        this.title = title;
        this.desc = desc;
        this.duedate = duedate;
        this.priority = priority;
        this.checklist = [];
        this.id = id;
    }

    changeTitle(newTitle) {
        this.title = newTitle;
    }

    changeDesc(newDesc) {
        this.desc = newDesc;
    }

    changeDueDate(newDueDate) {
        this.duedate = newDueDate;
    }

    changePriority(newPriority) {
        this.priority = newPriority;
    }

    //To Do
    addToChecklist(item) {}
    removeFromChecklist(item) {}
    markChecklistItem(item) {}

}


class project {
    constructor(id, name = "No Name") {
        this.id = id;
        this.name = "no-name";
        this.itemList = [];
    }

    addItem(itemId) {
        this.itemList.push(itemId);
    }

    removeItem(itemId) {
        for (let i = 0; i < this.itemList.length; i++) {
            if (itemList[i] == itemId) {
                itemList.splice(i, 1);
            }
        }
    }
}


class ToDoList {
    constructor() {
        this.projectIdCount = 0;
        this.taskIdCount = 0;
        this.allTasks = new Map();
        this.allProjects = new Map();
    }

    AddItem(
        title = "No Title",
        desc = "No description",
        duedate = null,
        priority = null
    ) {
        this.taskIdCount++;
        let item = new todo(this.taskIdCount, title, desc, duedate, priority);

        this.allTasks.set(item.id, item);
    }

    RemoveItem(itemId) {
        this.allTasks.delete(itemId);
    }

    CreateProject(name = "No Name") {
        this.projectIdCount++;
        let newProject = new project(this.projectIdCount, name);

        this.allProjects.set(newProject.id, newProject);
    }

    DeleteProject(projectId) {
        this.allProjects.delete(projectId);
    }

    AddTaskToProject(taskId, projectId) {
        (this.allProjects.get(projectId)).addItem(taskId);
    }

    RemoveTaskFromProject(taskId, projectId) {
        (this.allProjects.get(projectId)).removeItem(taskId);
    }

    getCard(cardId) {
        return this.allTasks.get(cardId);
    }
}


//test functions
function testFunction() {
    let list = new ToDoList();
    list.AddItem("go for a walk");
    list.AddItem("Attend CF Contest", "CF contest at 8:05pm on December 24");
    list.CreateProject("Competetive Programming");
    list.AddTaskToProject(2, 1);

    return list;
}

function printTasks(list) {
    let tasks = list.allTasks;
    for (const value of tasks.values()) {
        console.log(value);
    }

    console.log("done...");
}

let list = testFunction();
printTasks(list);
list.RemoveItem(2);
printTasks(list);

