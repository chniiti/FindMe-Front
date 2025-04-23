import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private jwtHelper = new JwtHelperService();

  // Observable for user role
  private roleSubject = new BehaviorSubject<string | null>(null);
  role$ = this.roleSubject.asObservable();

  // Observable for authentication state (logged in/out)
  private authStateSubject = new BehaviorSubject<boolean>(false);
  authStateChange = this.authStateSubject.asObservable();

  constructor() {
    // Initialize auth state and role on service startup
    if (this.isAuthenticated()) {
      this.authStateSubject.next(true);
      this.roleSubject.next(this.getRole());
    }
  }

  // Get JWT token from localStorage
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  // Get decoded JWT token payload
  getDecodedToken(): any {
    const token = this.getToken();
    if (!token) return null;
    return this.jwtHelper.decodeToken(token);
  }

  // Get user role from token
  getRole(): string | null {
    return this.getDecodedToken()?.role || null;
  }

  // Set role and notify subscribers
  setRole(role: string | null) {
    this.roleSubject.next(role);
  }

  // Get user email from token
  getEmail(): string | null {
    return this.getDecodedToken()?.email || null;
  }

  // Get user ID from token
  getUserId(): number | null {
    return this.getDecodedToken()?.userId || null;
  }

  // Get CV ID from token if available
  getCvId(): number | null {
    return this.getDecodedToken()?.id_cv || null;
  }

  // Check if user is authenticated (token exists and not expired)
  isAuthenticated(): boolean {
    const token = this.getToken();
    return token ? !this.jwtHelper.isTokenExpired(token) : false;
  }

  // Login method: save token, update auth state and role observables
  login(token: string, password: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      const role = this.getDecodedToken()?.role || null;
      this.setRole(role);
      this.authStateSubject.next(true); // Notify login
    }
  }

  getEmailFromToken(): string {
    const token = this.getToken();
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken?.email || '';
    }
    return '';
  }
  

  // Logout method: clear token and notify logout
  logout(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('firstName');
      sessionStorage.removeItem('lastName');
      sessionStorage.removeItem('imageProfile');
      localStorage.removeItem('token');
      this.setRole(null);
      this.authStateSubject.next(false); // Notify logout
    }
  }

  // Notify subscribers that profile data has been updated (e.g., image changed)
  notifyProfileUpdate(): void {
    // This can be used to trigger reloads in Navbar or other components
    this.authStateSubject.next(this.isAuthenticated());
  }
}
