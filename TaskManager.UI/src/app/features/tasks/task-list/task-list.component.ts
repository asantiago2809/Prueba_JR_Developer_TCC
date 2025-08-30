import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../core/models/task';

/**
 * Componente que muestra la lista de tareas del usuario autenticado. Utiliza
 * una tabla de Angular Material y permite navegar a la creación/edición de
 * tareas, así como eliminar entradas.
 */
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="task-list">
      <div class="header">
        <h1>Tareas</h1>
        <button mat-raised-button color="primary" routerLink="/tasks/new">Nueva tarea</button>
      </div>
      <ng-container *ngIf="loading; else list">
        <div class="spinner-container">
          <mat-progress-spinner mode="indeterminate"></mat-progress-spinner>
        </div>
      </ng-container>
      <ng-template #list>
        <table mat-table [dataSource]="tasks" class="mat-elevation-z8 full-width-table">
          <!-- Title Column -->
          <ng-container matColumnDef="title">
            <th mat-header-cell *matHeaderCellDef>Título</th>
            <td mat-cell *matCellDef="let task">{{ task.title }}</td>
          </ng-container>

          <!-- Status Column -->
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Estado</th>
            <td mat-cell *matCellDef="let task">{{ task.status }}</td>
          </ng-container>

          <!-- Priority Column -->
          <ng-container matColumnDef="priority">
            <th mat-header-cell *matHeaderCellDef>Prioridad</th>
            <td mat-cell *matCellDef="let task">{{ task.priority }}</td>
          </ng-container>

          <!-- DueDate Column -->
          <ng-container matColumnDef="dueDate">
            <th mat-header-cell *matHeaderCellDef>Vencimiento</th>
            <td mat-cell *matCellDef="let task">{{ task.dueDate | date:'shortDate' }}</td>
          </ng-container>

          <!-- Actions Column -->
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Acciones</th>
            <td mat-cell *matCellDef="let task">
              <button mat-icon-button color="primary" [routerLink]="['/tasks', task.id, 'edit']">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deleteTask(task)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        <p *ngIf="tasks.length === 0" class="mt-2">No hay tareas registradas.</p>
      </ng-template>
    </div>
  `,
  styles: [
    `
      .task-list {
        max-width: 100%;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
      }
      .full-width-table {
        width: 100%;
        overflow-x: auto;
      }
      .spinner-container {
        display: flex;
        justify-content: center;
        padding: 2rem;
      }
      @media (max-width: 600px) {
        .full-width-table {
          display: block;
        }
      }
    `
  ]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;
  displayedColumns: string[] = ['title', 'status', 'priority', 'dueDate', 'actions'];

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: data => {
        this.tasks = data;
        this.loading = false;
      },
      error: err => {
        this.loading = false;
        alert('Error al obtener las tareas: ' + err.error?.error ?? err.message);
      }
    });
  }

  deleteTask(task: Task): void {
    if (!confirm(`¿Desea eliminar la tarea "${task.title}"?`)) return;
    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== task.id);
      },
      error: err => alert('Error al eliminar la tarea: ' + err.error?.error ?? err.message)
    });
  }
}