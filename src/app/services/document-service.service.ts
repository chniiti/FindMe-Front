import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})  
export class DocumentServiceService {

  //private apiUrl='http://localhost:9068/api/document'
  private apiUrl = 'https://find-me.2.1-user.dpc.com.tn/api/document';
  constructor(private http: HttpClient, private authService: AuthService  ) { }

      // Upload document
      uploadDocument(file: File, fileName: string): Observable<any> {
        const formData: FormData = new FormData();
        formData.append('file', file);
        formData.append('fileName', fileName);
    
        // Récupérer l'ID de l'utilisateur à partir du service d'authentification
        const userId = this.authService.getUserId();
    
        if (userId !== null) {
          formData.append('idUser', userId.toString()); // Assurez-vous que l'ID utilisateur est une chaîne
    
          // Envoi de la requête POST au backend
          return this.http.post(this.apiUrl, formData);
        } else {
          // Si l'ID utilisateur est introuvable, vous pouvez renvoyer une erreur ou gérer le cas
          throw new Error('User is not authenticated');
        }
      }

  // Method to get documents by user ID
  getDocumentsByUser(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }

  deleteFile(fileUrl: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete?fileUrl=${encodeURIComponent(fileUrl)}`);
  }

  getDocumentByFileName(fileName: string): Observable<any> {
    const params = new HttpParams().set('fileName', fileName);
    return this.http.get(`${this.apiUrl}/by-filename`, { params });
  }
  
  
}
