import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task';

/**
 * Componente de dashboard. Muestra estadísticas simples sobre las tareas
 * del usuario: total, completadas, pendientes y próximas a vencerse.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="dashboard">
      <mat-card class="card" *ngIf="loaded">
        <h3>Total de tareas</h3>
        <p class="counter">{{ total }}</p>
      </mat-card>
      <mat-card class="card" *ngIf="loaded">
        <h3>Completadas</h3>
        <p class="counter">{{ completed }}</p>
      </mat-card>
      <mat-card class="card" *ngIf="loaded">
        <h3>Pendientes</h3>
        <p class="counter">{{ pending }}</p>
      </mat-card>
      <mat-card class="card" *ngIf="loaded">
        <h3>Próximas a vencer</h3>
        <p class="counter">{{ dueSoon }}</p>
      </mat-card>
      <p *ngIf="!loaded">Cargando datos...</p>
    </div>
  `,
  styles: [
    `
      .dashboard {
        display: grid;
        gap: 1rem;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      }
      .card {
        text-align: center;
      }
      .counter {
        font-size: 2rem;
        font-weight: bold;
      }
    `
  ]
})
export class DashboardComponent implements OnInit {
  total = 0;
  completed = 0;
  pending = 0;
  dueSoon = 0;
  loaded = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: tasks => this.calculateStats(tasks),
      error: err => {
        alert('Error al cargar el dashboard: ' + err.error?.error ?? err.message);
        this.loaded = true;
      }
    });
  }

  private calculateStats(tasks: Task[]): void {
    this.total = tasks.length;
    this.completed = tasks.filter(t => t.status === 'Completed').length;
    this.pending = tasks.filter(t => t.status !== 'Completed').length;
    const now = new Date();
    this.dueSoon = tasks.filter(t => {
      if (!t.dueDate) return false;
      const due = new Date(t.dueDate);
      const diff = (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= 3;
    }).length;
    this.loaded = true;
  }
}