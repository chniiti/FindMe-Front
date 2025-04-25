import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DocumentServiceService } from '../../services/document-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-certif-diplome',
  templateUrl: './certif-diplome.component.html',
  styleUrl: './certif-diplome.component.scss'
})
export class CertifDiplomeComponent {
  diplomaFilesSelected: File[] = [];
  certificateFilesSelected: File[] = [];
  fileName: string = '';

  constructor(
    private authService: AuthService,
    private documentService: DocumentServiceService
  ) {}

  onFileSelected(event: any, type: string): void {
    const files: FileList = event.target.files;
    const fileArray: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.isValidFileType(file)) {
        fileArray.push(file);
      } else {
        Swal.fire({
          title: 'Format invalide',
          text: 'Veuillez sélectionner uniquement des fichiers PDF ou des images (JPG, PNG, JPEG, etc.).',
          icon: 'warning',
          confirmButtonText: 'Compris',
          confirmButtonColor: '#6c63ff',
          background: '#fff8f0',
          showClass: {
            popup: 'animate__animated animate__fadeInDown'
          },
          hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
          }
        });
        event.target.value = '';
        return;
      }
    }

    if (type === 'diploma') {
      this.diplomaFilesSelected = [...this.diplomaFilesSelected, ...fileArray];
    } else if (type === 'certificate') {
      this.certificateFilesSelected = [...this.certificateFilesSelected, ...fileArray];
    }

    event.target.value = '';
  }

  isValidFileType(file: File): boolean {
    const allowedTypes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/webp',
      'image/gif',
      'image/bmp',
      'image/svg+xml'
    ];
    return allowedTypes.includes(file.type);
  }
  

  onUpload(): void {
    if (this.diplomaFilesSelected.length > 0) {
      const allFiles = [...this.diplomaFilesSelected];

      allFiles.forEach(file => {
        const fileName = this.fileName ? this.fileName : file.name;
        this.documentService.uploadDocument(file, fileName, "Diplome").subscribe(
          response => {
            Swal.fire({
              title: '🎓 Diplôme ajouté',
              text: 'Votre document a été importé avec succès.',
              icon: 'success',
              confirmButtonText: 'Parfait !',
              confirmButtonColor: '#6c63ff',
              background: '#f9f9f9',
              showClass: {
                popup: 'animate__animated animate__zoomIn'
              },
              hideClass: {
                popup: 'animate__animated animate__zoomOut'
              }
            });
          },
          error => {
            Swal.fire({
              title: '❌ Échec de l\'upload',
              text: 'Une erreur est survenue. Veuillez réessayer.',
              icon: 'error',
              confirmButtonText: 'Réessayer',
              confirmButtonColor: '#ff4e4e',
              background: '#fff0f0',
              showClass: {
                popup: 'animate__animated animate__shakeX'
              },
              hideClass: {
                popup: 'animate__animated animate__fadeOut'
              }
            });
          }
        );
      });
    }
  }

  onUploadCertif(): void {
    if (this.certificateFilesSelected.length > 0) {
      const allFiles = [...this.certificateFilesSelected];

      allFiles.forEach(file => {
        const fileName = this.fileName ? this.fileName : file.name;
        this.documentService.uploadDocument(file, fileName, "Certifcat").subscribe(
          response => {
            Swal.fire({
              title: '📜 Certificat ajouté',
              text: 'Votre certificat a bien été enregistré.',
              icon: 'success',
              confirmButtonText: 'Super !',
              confirmButtonColor: '#6c63ff',
              background: '#f9f9f9',
              showClass: {
                popup: 'animate__animated animate__zoomIn'
              },
              hideClass: {
                popup: 'animate__animated animate__zoomOut'
              }
            });
          },
          error => {
            Swal.fire({
              title: 'Oops...',
              text: 'Une erreur est survenue lors de l\'upload.',
              icon: 'error',
              confirmButtonText: 'OK',
              confirmButtonColor: '#ff4e4e',
              background: '#fff0f0',
              showClass: {
                popup: 'animate__animated animate__shakeX'
              },
              hideClass: {
                popup: 'animate__animated animate__fadeOut'
              }
            });
          }
        );
      });
    }
  }
}
