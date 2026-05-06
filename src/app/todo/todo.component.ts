import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,   // ✅ ADD THIS
  imports: [CommonModule, FormsModule], // ✅ REQUIRED
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.css']
})

export class TodoComponent {

  newTodo: string = '';
  selectedProject: string = 'Personal';

  todos = [
    {
      id: 1,
      title: 'Complete Angular UI implementation',
      project: 'Personal',
      due: 'Today',
      completed: false
    },
    {
      id: 2,
      title: 'Integrate Backend API',
      project: 'Work',
      due: 'Tomorrow',
      completed: false
    },
    {
      id: 3,
      title: 'Design database schema',
      project: 'Work',
      due: 'Yesterday',
      completed: true
    }
  ];

  addTodo() {
    if (!this.newTodo.trim()) return;

    this.todos.push({
      id: Date.now(),
      title: this.newTodo,
      project: this.selectedProject,
      due: 'Today',
      completed: false
    });

    this.newTodo = '';
  }

  toggleTodo(todo: any) {
    todo.completed = !todo.completed;
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
  }
}