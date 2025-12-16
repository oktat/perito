import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {

  newtodo: any;
  todos: any[] = [];

  constructor() {}

  ngOnInit() {

  }

  addTodo() {
    this.todos.push(this.newtodo)
    this.newtodo = ""
  }

  renderTodos() {}
}
