import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthenticationRequest, AuthenticationResponse } from '../models/auth.model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators'; // Import tap from rxjs/operators
import { PasswordForgot } from '../models/PasswordForgot';

@Injectable({
  providedIn: 'root'
})
export class AutService {

  private url = 'http://localhost:9068/api/v1/users'
  constructor(private http: HttpClient) { }

  // Method to authenticate user with credentials
  authenticate(credentials: AuthenticationRequest): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.url}/authenticate`, credentials)
      .pipe(
        tap((response) => {
          if (response && response.token) {
            localStorage.setItem("token", response.token); // Store token in localStorage
          }
        })
      );
  }    

  // Method to fetch user data after successful authentication
  getUserData(): Observable<any> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get<any>(`${this.url}/profile`, { headers }); // Change endpoint to match backend
  }

  logout(): Observable<any> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get(`${this.url}/logout`, { headers }).pipe(
      tap(() => {
        localStorage.removeItem("token"); // Remove token after logout
      })
    );
  }

  requestPasswordForgot(credentials: PasswordForgot): Observable<string> {
    return this.http.post<string>(`http://localhost:9068/forgot-password`, credentials);
  }
}
