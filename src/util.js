class ChecklistItem {
    constructor(id, title = "No task", marked = false) {
        this.title = title;
        this.marked = marked;
        this.id = id;
    }

    Mark(state) {
        this.marked = state;
    }
}

class ToDo {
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
        this.checklistIdCnt = 0;
        this.marked = false;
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


    getChecklistItem(id) {
        for (let i = 0; i < this.checklist.length; i++) {
            if (this.checklist[i].id == id)
                return this.checklist[i];
        }
        return null;
    }

    addToChecklist(title) {
        let item = new ChecklistItem(++this.checklistIdCnt, title);
        this.checklist.push(item);
    }
    removeFromChecklist(id) {
        for (let i = 0; i < this.checklist.length; i++) {
            if (this.checklist[i].id == id)
                this.checklist.splice(i, 1);
        }
    }
    markChecklistItem(id, state) {
        this.getChecklistItem(id).marked = state;
    }

    markSelf(state) {
        this.marked = state;
    }

}

class Project {
    constructor(id, name = "No Name") {
        this.id = id;
        this.name = name;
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
        let item = new ToDo(this.taskIdCount, title, desc, duedate, priority);

        this.allTasks.set(item.id, item);
    }

    RemoveItem(itemId) {
        this.allTasks.delete(itemId);
    }

    CreateProject(name = "No Name") {
        this.projectIdCount++;
        let newProject = new Project(this.projectIdCount, name);

        this.allProjects.set(newProject.id, newProject);
    }

    DeleteProject(projectId) {
        this.allProjects.delete(projectId);
    }
    
    getProject(projectId) {
        return this.allProjects.get(projectId);
    }

    AddTaskToProject(taskId, projectId) {
        this.getProject(projectId).addItem(taskId);
    }

    RemoveTaskFromProject(taskId, projectId) {
        (this.allProjects.get(projectId)).removeItem(taskId);
    }

    getCard(cardId) {
        return this.allTasks.get(cardId);
    }

}

export {ChecklistItem, ToDo, Project, ToDoList};