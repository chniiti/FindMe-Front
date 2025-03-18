import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cv } from '../_model/Cv';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = 'http://localhost:9158/api/v1'; 

  constructor(private http: HttpClient) {}

  //  Créer un CV
  createCv(userId: number, cvData: Cv): Observable<Cv> {
    return this.http.post<Cv>(`${this.apiUrl}/create/Cv/${userId}`, cvData);
  }
  

  
  //  Récupérer un CV par userId
  getCvByUserId(userId: number): Observable<Cv| null> {
    return this.http.get<Cv| null>(`${this.apiUrl}/CVs/${userId}`);
  }

  //  Mettre à jour un CV
  updateCv(cvId: number, cvData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${cvId}`, cvData);
  }

  //  Récupérer tous les CV
  getAllCvs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/read`);
  }
}
