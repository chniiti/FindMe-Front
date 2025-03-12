import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ForgetPasswordService {

  private url = 'http://localhost:9068/forgot-password';
  constructor(private http: HttpClient) { }

  requestPasswordForgot(passwordForgot: any): Observable<string>{
    return this.http.post<string>(this.url, passwordForgot)
  }
}
