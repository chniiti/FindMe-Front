import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cv } from '../_model/Cv';

@Injectable({ 
  providedIn: 'root'
})
export class MissionService {
  private apiUrl = 'http://localhost:8761/api/v1/missions/mission'; 
  // private apiUrl = 'https://find-me.2.1-mission.dpc.com.tn/api/v1/missions/mission';
  constructor(private http: HttpClient) {}

    //  Récupérer un Mission par userId
    getMissionById(userId: number): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/getMissionId/${userId}`); 
    }

  //  Récupérer tous les Mission
  getAllMissions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }
 
}
