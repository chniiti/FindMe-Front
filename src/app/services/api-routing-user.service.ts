import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiRoutingServiceUser {
  private apiUrl = 'https://find-me.2.1-user.dpc.com.tn/api/v1/users'; // Make sure this URL is correct for your API

  // private apiUrl = 'http://localhost:9068/api/v1/users';

  constructor(private http: HttpClient) { }

  // Implemented updateUserByEmail method
  updateUserByEmail(
    email: string,
    updatedUserData: {
      firstName: string;
      lastName: string;
      address: string;
      phone: string;
      linkedinUrl: string;
      dateOfBirth: string;
      sexe: string;
      nomSociete: string;
    },
    token: string
  ): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    // Assuming the backend expects a PUT request to update user by email
    const url = `${this.apiUrl}/updateByEmail/${email}`; // Update URL to match backend endpoint
    return this.http.put(url, updatedUserData, { headers });
  }

  // Request API POST method
  requestApi(urlPath: string, body: any, params?: HttpParams): Observable<string> {
    return this.http.post<string>(
      this.apiUrl + urlPath,
      body, 
      {
        params: params,
        responseType: 'text' as 'json'
      }
    );
  }

  // Request API GET method
  requestGetApi(urlPath: string, params?: HttpParams): Observable<any> {
    return this.http.get(
      this.apiUrl + urlPath,
      {
        params: params,
        responseType: 'json'
      }
    );
  }

  // Get user by email (uses token for authorization)
  getUserByEmail(email: string, token: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Accept': '*/*'
    });
    const params = new HttpParams().set('email', email);
    return this.http.get(`${this.apiUrl}/by-email`, { headers, params });
  }

  // Login API POST method
  requestLoginApi(urlPath: string, body: any, params?: HttpParams): Observable<any> {
    return this.http.post<any>(
      this.apiUrl + urlPath,
      body, 
      {
        params: params,
        responseType: 'json' // Keep response in JSON format
      }
    );
  }
}
