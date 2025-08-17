import { Component } from '@angular/core';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
  // Kullanıcıdan alınan yeni todo
  newTask: string = '';

  // Liste tutulur
  tasks: { name: string, completed: boolean }[] = [];

  // Yeni görev ekle
  addTask() {
    if (this.newTask.trim() !== '') {
      this.tasks.push({ name: this.newTask, completed: false });
      this.newTask = ''; // input temizle
    }
  }

  // Görev sil
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  // Tamamlandı işaretle
  toggleTask(task: any) {
    task.completed = !task.completed;
  }
}
