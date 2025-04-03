import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FileData } from '../_model/FileData';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { UserProfileDTO } from '../_model/UserProfileDTO';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  private apiUrl='http://localhost:9068/api/v1/users'

  constructor(private http:HttpClient, private authService: AuthService) {}

  // uploadFile(fileData: FileData): Observable<string> {
  //   const formData = new FormData();
  //   formData.append('file', fileData.fichierData, fileData.name );

  //   // Envoi de la requête POST avec multipart/form-data
  //   return this.http.post<string>(this.apiUrl, formData);
  // }

  uploadUserFile(userId: number, profilePicture: File | null, documents: File[] | null): Observable<UserProfileDTO> {
    const formData: FormData = new FormData();

    if (profilePicture) {
      formData.append('profilePicture', profilePicture, profilePicture.name);
    }

    if (documents) {
      documents.forEach((doc) => {
        formData.append('documents', doc, doc.name);
      });
    }

    formData.append('userId', userId.toString());

    const token = this.authService.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<UserProfileDTO>(`${this.apiUrl}/upload`, formData, { headers }).pipe(
      catchError(error => {
        console.error('Erreur lors de l\'upload du fichier:', error);
        return throwError(() => new Error('Échec du téléchargement du fichier.'));
      })
    );
  }

  getUserProfile(email: string): Observable<UserProfileDTO> {
    return this.http.get<UserProfileDTO>(`${this.apiUrl}/me/profile?email=${email}`);
  }
}
