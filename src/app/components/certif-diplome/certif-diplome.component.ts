import { Component } from '@angular/core';
import { FileService } from '../../services/file.service';
import { FileData } from '../../_model/FileData';
import { AuthService } from '../../services/auth.service';
import { UserProfileDTO } from '../../_model/UserProfileDTO';
import { User } from '../../_model/User';

@Component({
  selector: 'app-certif-diplome',
  templateUrl: './certif-diplome.component.html',
  styleUrl: './certif-diplome.component.scss'
})
export class CertifDiplomeComponent {
  profilePictureSelected: File | null = null;
  diplomaFilesSelected: File[] = [];
  certificateFilesSelected: File[] = [];

  constructor(private fileService: FileService, private authService: AuthService){}

  onFileSelected(event: any, type: string): void {
    const files: FileList = event.target.files;
    const fileArray: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.isValidFileType(file)) {
        fileArray.push(file);
      } else {
        alert('Please select PDF files only.');
        event.target.value = '';
        return;
      }
    }

    if (type === 'diploma') {
      this.diplomaFilesSelected = [...this.diplomaFilesSelected, ...fileArray];
    } else if (type === 'certificate') {
      this.certificateFilesSelected = [...this.certificateFilesSelected, ...fileArray];
    }
    // Clear the input after selection
    event.target.value = '';
  }

  isValidFileType(file: File): boolean {
    return file.type === 'application/pdf';
  }
  onUploadDocuments(): void {
    const userId = this.authService.getUserId(); // Assurez-vous que cette méthode existe dans AuthService
  
    if (!userId) {
      alert("Utilisateur non identifié !");
      return;
    }
  
    const profilePicture = this.profilePictureSelected ?? null;
    const documents = this.diplomaFilesSelected.concat(this.certificateFilesSelected);
  
    if (!profilePicture && documents.length === 0) {
      alert("Aucun fichier sélectionné !");
      return;
    }
  
    this.fileService.uploadUserFile(userId, profilePicture, documents).subscribe({
      next: (response) => {
        console.log("Fichiers téléchargés avec succès :", response);
        alert("Fichiers téléchargés avec succès !");
      },
      error: (error) => {
        console.error("Erreur lors de l'upload :", error);
        alert("Erreur lors du téléchargement des fichiers.");
      }
    });
  }
  
  
  
}