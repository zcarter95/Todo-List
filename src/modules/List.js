import ToDoProject from './Project.js';

export default class ToDoList {
    constructor () {
        this.id = crypto.randomUUID();
        this.projects = [];
    }
    addProject(project){
        this.projects.push(project);
        //project.list = this;
    }
    static fromData(data) {
        const list = new ToDoList();
        list.id = data.id;
        list.projects = data.projects.map(ToDoProject.fromData);
        return list;
    }
}