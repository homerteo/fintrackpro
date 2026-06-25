import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private token: string | null = null;

  createToken(): string {
    this.token = Math.random().toString(36).substring(2, 25);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('token', this.token);
    }

    return this.token;
  }

  logout(): void {
    this.token = null;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
    this.router.navigate(['/login']);
  }


  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    this.token = localStorage.getItem('token');
    return this.token;
  }

}
