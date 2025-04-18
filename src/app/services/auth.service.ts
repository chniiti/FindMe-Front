import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private jwtHelper = new JwtHelperService();

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  getRole(): string | null {
    console.log("role = ", this.getDecodedToken()?.role || null)
    return this.getDecodedToken()?.role || null;
  }

  private roleSubject = new BehaviorSubject<string | null>(null);
  role$ = this.roleSubject.asObservable();

  setRole(role: string | null) {
    console.log("role dans auth role", role)
    this.roleSubject.next(role);
  }

  getEmail(): string | null {
    return this.getDecodedToken()?.email || null;
  }

  getCvId(): number | null {
    return this.getDecodedToken()?.id_cv || null;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token ? !this.jwtHelper.isTokenExpired(token) : false;
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      this.setRole(null); // Reset role
    }
  }

  getUserId(): number | null {
    const token = this.getToken();
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken?.userId || null;
    }
    return null;
  }

  getEmailFromToken(): string {
    const token = this.getToken();
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken?.email || '';
    }
    return '';
  }

  getDecodedToken(): any {
    const token = this.getToken();
    if (!token) return null;
    return this.jwtHelper.decodeToken(token);
  }

  login(token: string, password: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      const role = this.getDecodedToken()?.role || null;
      this.setRole(role); // Update role
    }
  }
}
