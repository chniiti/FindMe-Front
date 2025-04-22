import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DocumentServiceService } from '../../services/document-service.service';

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
          alert('Please select PDF files only.');
          event.target.value = ''; // Reset the file input if the type is not valid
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
  
    // Upload all selected documents
    onUpload(): void {
      // Prepare all files to upload
      if (this.diplomaFilesSelected.length > 0 || this.certificateFilesSelected.length > 0) {
        const allFiles = [...this.diplomaFilesSelected, ...this.certificateFilesSelected];
        
        allFiles.forEach(file => {
          const fileName = this.fileName ? this.fileName : file.name;  // Use the provided file name or the original one
          this.documentService.uploadDocument(file, fileName,"Diplome").subscribe(
            response => {
              console.log('Document uploaded successfully:', response);
            },
            error => {
              console.error('Error during document upload:', error);
            }
          );
        });
      } else {
        console.log('Please select at least one file to upload.');
      }
    }

    onUploadCertif(): void {
      // Prepare all files to upload
      if (this.diplomaFilesSelected.length > 0 || this.certificateFilesSelected.length > 0) {
        const allFiles = [...this.diplomaFilesSelected, ...this.certificateFilesSelected];
        
        allFiles.forEach(file => {
          const fileName = this.fileName ? this.fileName : file.name;  // Use the provided file name or the original one
          this.documentService.uploadDocument(file, fileName,"Certifcat").subscribe(
            response => {
              console.log('Document uploaded successfully:', response);
            },
            error => {
              console.error('Error during document upload:', error);
            }
          );
        });
      } else {
        console.log('Please select at least one file to upload.');
      }
    }
  }