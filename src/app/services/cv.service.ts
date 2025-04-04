import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cv } from '../_model/Cv';

@Injectable({ 
  providedIn: 'root'
})
export class CvService {
  // private apiUrl = 'https://find-me.2.1-cv.dpc.com.tn/api/v1'; 
  private apiUrl = 'http://localhost:9158/api/v1';
  constructor(private http: HttpClient) {}

    // 🔹 Récupérer un CV par userId
    getCvByUserId(userId: number): Observable<Cv | null> {
      return this.http.get<Cv | null>(`${this.apiUrl}/CVs/${userId}`); // ✅ Correction ici
    }
    
    // 🔹 Créer un CV
    createCv(userId: number, cvData: Cv): Observable<Cv> {
      return this.http.post<Cv>(`${this.apiUrl}/create/${userId}`, cvData);
    }

 // Méthode pour mettre à jour un CV
 updateCV(id: number, cv: Cv): Observable<Cv> {
  return this.http.put<Cv>(`${this.apiUrl}/update/${id}`, cv);
}

  //  Récupérer tous les CV
  getAllCvs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/read`);
  }
  // 🔹 Sauvegarder un CV (créer ou mettre à jour)
  saveCv(userId: number, cvData: Cv): Observable<Cv> {
    return this.http.post<Cv>(`${this.apiUrl}/save`, cvData);
  }
}
