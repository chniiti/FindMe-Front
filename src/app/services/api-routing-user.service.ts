import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiRoutingServiceUser {

  //private apiUrl = 'http://localhost:9068/api/v1/users';

  //private apiUrl = 'https://find-me.2.1-user.dpc.com.tn/api/v1/users';
  private apiUrl = 'http://localhost:9068';
  constructor(private http: HttpClient) { }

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
  requestGetApi(urlPath: string, params?: HttpParams): Observable<any> {
    return this.http.get(
      this.apiUrl + urlPath,
      {
        params: params,
        responseType: 'json'
      }
    );
}
getUserByEmail(email: string, token: string): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': '*/*'
  });
  const params = new HttpParams().set('email', email);
  return this.http.get(`${this.apiUrl}/by-email`, { headers, params });
}
requestLoginApi(urlPath: string, body: any, params?: HttpParams): Observable<any> {
  return this.http.post<any>(
    this.apiUrl + urlPath,
    body, 
    {
      params: params,
      responseType: 'json' // ✅ Garde la réponse au format JSON
    }
  );
}
}
