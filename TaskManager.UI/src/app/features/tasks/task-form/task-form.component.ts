import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../core/models/task';

/**
 * Componente de formulario para crear y actualizar tareas. Utiliza un
 * formulario reactivo y selecciona valores predeterminados para estado y
 * prioridad. Al enviar, decide entre crear o actualizar según la presencia
 * del parámetro id en la ruta.
 */
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  template: `
    <mat-card>
      <h2>{{ editing ? 'Editar' : 'Crear' }} tarea</h2>
      <form [formGroup]="taskForm" (ngSubmit)="onSubmit()">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Título</mat-label>
          <input matInput formControlName="title" required />
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Descripción</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Estado</mat-label>
          <mat-select formControlName="status">
            <mat-option *ngFor="let s of statuses" [value]="s">{{ s }}</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Prioridad</mat-label>
          <mat-select formControlName="priority">
            <mat-option *ngFor="let p of priorities" [value]="p">{{ p }}</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Fecha límite</mat-label>
          <input matInput type="date" formControlName="dueDate" />
        </mat-form-field>
        <button mat-raised-button color="primary" type="submit" [disabled]="taskForm.invalid">Guardar</button>
        <button mat-button type="button" routerLink="/tasks">Cancelar</button>
      </form>
    </mat-card>
  `,
  styles: [
    `
      mat-card {
        max-width: 600px;
        margin: 0 auto;
      }
      .full-width {
        width: 100%;
      }
    `
  ]
})
export class TaskFormComponent implements OnInit {
  taskForm = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    status: ['Pending', Validators.required],
    priority: ['Medium', Validators.required],
    dueDate: ['']
  });

  statuses = ['Pending', 'InProgress', 'Completed'];
  priorities = ['Low', 'Medium', 'High'];
  editing = false;
  private taskId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.editing = true;
        this.taskId = +id;
        this.loadTask(this.taskId);
      }
    });
  }

  loadTask(id: number): void {
    this.taskService.getTask(id).subscribe({
      next: task => this.patchForm(task),
      error: err => alert('No se pudo cargar la tarea: ' + err.error?.error ?? err.message)
    });
  }

  patchForm(task: Task): void {
    this.taskForm.patchValue({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ''
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) return;
    const values = this.taskForm.value;
    const payload: Partial<Task> = {
      title: values.title!,
      description: values.description!,
      status: values.status!,
      priority: values.priority!,
      dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined
    };
    if (this.editing && this.taskId != null) {
      this.taskService.updateTask(this.taskId, payload).subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: err => alert('Error al actualizar la tarea: ' + err.error?.error ?? err.message)
      });
    } else {
      this.taskService.createTask(payload).subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: err => alert('Error al crear la tarea: ' + err.error?.error ?? err.message)
      });
    }
  }
}