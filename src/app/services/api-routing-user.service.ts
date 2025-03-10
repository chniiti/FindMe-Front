import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiRoutingServiceUser {
  private apiUrl = 'http://localhost:9068'; 
  constructor(private http: HttpClient) { }
  requestApi(urlPath: string, body: any): Observable<string> {
    return this.http.post<string>(this.apiUrl + urlPath, body, { responseType: 'text' as 'json' });
  }
}
