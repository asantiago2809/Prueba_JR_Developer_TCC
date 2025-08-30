import { Component } from '@angular/core';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

/**
 * Componente de diseño principal para las zonas autenticadas de la aplicación.
 * Incluye una barra de navegación superior con enlaces a las secciones
 * principales y un botón de cierre de sesión.
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <span class="title">Gestión de Tareas</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/tasks">Tareas</button>
      <button mat-button routerLink="/dashboard">Dashboard</button>
      <button mat-button (click)="logout()">Salir</button>
    </mat-toolbar>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    `
      .title { font-weight: 500; }
      .spacer { flex: 1 1 auto; }
      .container { padding: 1rem; }
    `
  ]
})
export class MainLayoutComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
  }
}