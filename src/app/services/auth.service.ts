import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private jwtHelper = new JwtHelperService();

  getToken(): string | null {
    return localStorage.getItem('token');
  }
  

  getRole(): string | null {
    return this.getDecodedToken()?.role || null;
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
    localStorage.removeItem('token'); 
  }

  getUserId(): number | null {
    const token = this.getToken();
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken?.userId || null; // Assurez-vous que `userId` est bien défini dans le token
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
    
    
    
}
