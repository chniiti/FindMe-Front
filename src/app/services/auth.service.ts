import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/User.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient){}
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

  // async getUserFullName(): Promise<string> {
  //   try {
  //     const userId = this.getUserId();
  //     console.log('User ID:', userId); // Debug 1
      
  //     if (!userId) return '';
      
  //     const user = await this.http.get<User>(`/api/users/${userId}`).toPromise();
  //     console.log('User data from API:', user); // Debug 2
      
  //     const fullName = `${user?.firstName || ''}${user?.lastName || ''}`;
  //     console.log('Generated full name:', fullName); // Debug 3
      
  //     return fullName;
  //   } catch (error) {
  //     console.error('Error fetching user data:', error);
  //     return '';
  //   }
  // }

  // auth.service.ts
async getUserFullName(): Promise<string> {
  try {
    // First try to get from token
    const token = this.getDecodedToken();
    if (token?.firstName && token?.lastName) {
      return `${token.firstName} ${token.lastName}`.trim();
    }

    // Fallback to API call
    const userId = this.getUserId();
    if (!userId) return '';
    
    // Use the correct API endpoint
    const user = await this.http.get<User>(`http://localhost:9068/api/v1/users/${userId}`).toPromise();
    
    if (!user) {
      throw new Error('User data not found');
    }
    
    return `${user.firstName || ''} ${user.lastName || ''}`.trim();
    
  } catch (error) {
    console.error('Error getting user full name:', error);
    
    // Final fallback - use email prefix
    const email = this.getEmailFromToken();
    return email?.split('@')[0] || 'CV';
  }
}

}
