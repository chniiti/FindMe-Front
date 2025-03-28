import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FileData } from '../_model/FileData';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  private apiUrl='http://localhost:9068/file'

  constructor(private http:HttpClient) {}

  uploadFile(fileData: FileData): Observable<string> {
    const formData = new FormData();
    formData.append('file', fileData.fichierData, fileData.name );

    // Envoi de la requête POST avec multipart/form-data
    return this.http.post<string>(this.apiUrl, formData);
  }
}
