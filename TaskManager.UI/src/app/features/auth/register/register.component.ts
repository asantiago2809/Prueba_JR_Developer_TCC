import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/services/auth.service';

/**
 * Componente de registro. Permite crear un nuevo usuario introduciendo
 * nombre de usuario, correo y contraseña. Tras registrarse se inicia
 * sesión automáticamente.
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <div class="auth-container">
      <mat-card>
        <h2>Crear Cuenta</h2>
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Nombre de usuario</mat-label>
            <input matInput formControlName="username" required />
          </mat-form-field>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Correo electrónico</mat-label>
            <input matInput type="email" formControlName="email" required />
          </mat-form-field>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Contraseña</matlabel>
            <input matInput type="password" formControlName="password" required />
          </mat-form-field>
          <button mat-flat-button color="primary" type="submit" [disabled]="registerForm.invalid">Registrarse</button>
        </form>
        <p class="mt-2">¿Ya tienes cuenta? <a routerLink="/auth/login">Inicia sesión</a></p>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }
      mat-card {
        width: 100%;
        max-width: 400px;
      }
      .full-width {
        width: 100%;
      }
      .mt-2 {
        margin-top: 1rem;
      }
    `
  ]
})
export class RegisterComponent {
  registerForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (this.registerForm.invalid) return;
    const { username, email, password } = this.registerForm.value;
    this.authService.register(username!, email!, password!).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: err => alert('Error al registrarse: ' + err.error?.error ?? err.message)
    });
  }
}