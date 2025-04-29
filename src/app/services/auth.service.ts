import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/User.model';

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

  constructor(private http: HttpClient) {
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

  // async getUserFullName(): Promise<string> {
  //   try {
  //     const userId = this.getUserId();
  //     console.log('User ID:', userId); // Debug 1
  //     
  //     if (!userId) return '';
  //     
  //     const user = await this.http.get<User>(`/api/users/${userId}`).toPromise();
  //     console.log('User data from API:', user); // Debug 2
  //     
  //     const fullName = `${user?.firstName || ''}${user?.lastName || ''}`;
  //     console.log('Generated full name:', fullName); // Debug 3
  //     
  //     return fullName;
  //   } catch (error) {
  //     console.error('Error fetching user data:', error);
  //     return '';
  //   }
  // }

  async getUserFullName(): Promise<string> {
    try {
      // First try to get from token
      const token = this.getDecodedToken();
      if (token?.firstName && token?.lastName) {
        return `${token.firstName} ${token.lastName}`.trim();
      }
  
      // Fallback to API call using email if name is not in token
      const email = this.getEmail();
      if (email) {
        // Use the correct API endpoint to fetch user by email
        const user = await this.http.get<User>(`https://find-me.2.1-user.dpc.com.tn/api/v1/users/email/${email}`).toPromise();
        
        if (!user) {
          throw new Error('User data not found');
        }
        
        return `${user.firstName || ''} ${user.lastName || ''}`.trim();
      }
  
      // If no email is found in the token, fallback to userId logic (for completeness)
      const userId = this.getUserId();
      if (!userId) return '';
      
      const user = await this.http.get<User>(`https://find-me.2.1-user.dpc.com.tn/api/v1/users/${userId}`).toPromise();
      
      if (!user) {
        throw new Error('User data not found');
      }
      
      return `${user.firstName || ''} ${user.lastName || ''}`.trim();
      
    } catch (error) {
      console.error('Error getting user full name:', error);
      
      // Final fallback - use email prefix if the API fails
      const email = this.getEmail();
      return email?.split('@')[0] || 'CV';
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
      sessionStorage.removeItem('TitreProfile');
      sessionStorage.removeItem('lastName');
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
