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
 * Componente de inicio de sesión. Presenta un formulario reactivo para
 * ingresar nombre de usuario o correo y contraseña. En caso de éxito
 * redirige a la lista de tareas.
 */
@Component({
  selector: 'app-login',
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
        <h2>Iniciar Sesión</h2>
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Usuario o correo</mat-label>
            <input matInput formControlName="usernameOrEmail" required />
          </mat-form-field>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Contraseña</mat-label>
            <input matInput type="password" formControlName="password" required />
          </mat-form-field>
          <button mat-flat-button color="primary" type="submit" [disabled]="loginForm.invalid">Entrar</button>
        </form>
        <p class="mt-2">¿No tienes cuenta? <a routerLink="/auth/register">Regístrate</a></p>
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
export class LoginComponent {
  loginForm = this.fb.group({
    usernameOrEmail: ['', Validators.required],
    password: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (this.loginForm.invalid) return;
    const { usernameOrEmail, password } = this.loginForm.value;
    this.authService.login(usernameOrEmail!, password!).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: err => alert('Error al iniciar sesión: ' + err.error?.error ?? err.message)
    });
  }
}