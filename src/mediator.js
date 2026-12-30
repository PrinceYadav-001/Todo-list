class mediator {
    constructor(todoList) {
        this.list = todoList;
    }

    getAllTasks() {
        return this.list.allTasks;
    }

    getTaskInfo(cardId) {
        return this.list.getCard(id);
    }

    getAllProjects() {
        return this.list.allProjects;
    }

    getProjectInfo(projectId) {
        return this.list.getProject(projectId);
    }
}