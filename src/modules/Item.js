export default class ToDoItem {
    constructor (title, description, dueDate, priority) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.parentProject = null;
    }

    static fromData(data) {
        const item = new ToDoItem(data.title, data.description, data.dueDate, data.priority);
        item.id = data.id;
        return item;
    }
}