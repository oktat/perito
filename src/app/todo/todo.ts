import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [ReactiveFormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  todos: any;
  todoForm: any;

  constructor(private builder: FormBuilder) {}

  ngOnInit() {
    
  }
}
