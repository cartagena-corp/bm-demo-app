import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { BannerService } from 'src/app/shared/ui/banner/banner.service';
import { LoginRequest, LoginResponse } from '../interfaces/login.model';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly httpClient = inject(HttpClient);
  private readonly bannerService = inject(BannerService);

  private readonly url = environment.apiUrl;

  private nameSubject = new BehaviorSubject<string | null>(null);
  name$ = this.nameSubject.asObservable();

  constructor() {
    const token = this.getToken();
    if (token) {
      this.setNameFromToken(token);
    }
  }

  /**
   * Envía las credenciales al backend y retorna la respuesta del login.
   */
  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>(
      `${this.url}/auth/login`,
      payload
    );
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
    this.setNameFromToken(token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const name = payload?.name;

      const isExpired = payload?.exp ? Date.now() / 1000 > payload.exp : false;

      return !!name && !isExpired;
    } catch (e) {
      console.error('Error al validar token:', e);
      this.bannerService.show(
        'error',
        'Token inválido. Por favor, inicie sesión de nuevo.'
      );
      return false;
    }
  }

  private setNameFromToken(token: string): void {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const name = payload?.name || null;
      this.nameSubject.next(name);
    } catch (e) {
      console.error('Error al decodificar el token:', e);
      this.bannerService.show(
        'error',
        'Token inválido. Por favor, inicie sesión de nuevo.'
      );
      this.nameSubject.next(null);
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.nameSubject.next(null);
    window.postMessage({ type: 'LOGOUT' }, '*');
    this.router.navigate(['/login']);
  }
}
