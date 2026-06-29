import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container d-flex justify-content-center align-items-center vh-100">
      <div class="card shadow-lg p-4 border-0" style="width: 25rem; border-radius: 1rem;">
        <div class="text-center mb-4">
          <div class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
              <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
            </svg>
          </div>
          <h3 class="fw-bold text-dark">Acceso al Sistema</h3>
          <p class="text-muted small">Por favor, ingrese sus credenciales para continuar</p>
        </div>
        <div class="mb-3">
          <label class="form-label text-secondary fw-semibold small">Usuario</label>
          <input [(ngModel)]="username" class="form-control form-control-lg bg-light" placeholder="admin">
        </div>
        <div class="mb-4">
          <label class="form-label text-secondary fw-semibold small">Contraseña</label>
          <input [(ngModel)]="password" type="password" class="form-control form-control-lg bg-light" placeholder="••••••••">
        </div>
        <button (click)="onLogin()" class="btn btn-primary btn-lg w-100 rounded-pill fw-bold shadow-sm">Ingresar</button>
        <div class="mt-3 text-center text-danger" *ngIf="errorMsg">
          <small><strong>{{ errorMsg }}</strong></small>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.authService.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: () => {
        this.errorMsg = 'Usuario o contraseña incorrectos';
      }
    });
  }
}
