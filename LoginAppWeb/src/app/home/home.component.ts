import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#">Dashboard Principal</a>
        <div class="d-flex align-items-center">
          <span class="navbar-text me-3 text-white">Hola, <strong class="text-warning">{{ username }}</strong></span>
          <button class="btn btn-light btn-sm rounded-pill px-3 fw-semibold text-primary" (click)="logout()">Cerrar sesión</button>
        </div>
      </div>
    </nav>
    <div class="container mt-5">
      <div class="alert alert-success shadow-sm border-0 border-start border-5 border-success p-4 rounded-3" role="alert">
        <h4 class="alert-heading fw-bold">¡Bienvenido! Inicio de sesión exitoso</h4>
        <p class="mt-3">Has accedido correctamente al sistema seguro. Tu sesión ha sido validada en el backend y está protegida en el frontend por Angular Guards.</p>
        <hr>
        <p class="mb-0 text-muted small"><i class="bi bi-info-circle me-1"></i> Diseño alternativo (Semana 6) - Generado exitosamente.</p>
      </div>
    </div>
  `
})
export class HomeComponent {
  username = localStorage.getItem('currentUser');

  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
