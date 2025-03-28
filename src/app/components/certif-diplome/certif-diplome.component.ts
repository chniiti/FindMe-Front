import { Component } from '@angular/core';
import { FileService } from '../../services/file.service';
import { FileData } from '../../_model/FileData';

@Component({
  selector: 'app-certif-diplome',
  templateUrl: './certif-diplome.component.html',
  styleUrl: './certif-diplome.component.scss'
})
export class CertifDiplomeComponent {

  diplomaFilesSelected: File[] = [];
  certificateFilesSelected: File[] = [];

  constructor(private fileService: FileService){}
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
    // Upload diploma files
    if (this.diplomaFilesSelected.length > 0) {
      this.diplomaFilesSelected.forEach(file => {
        const fileData: FileData = {
          id: 0, // or generate an id if needed
          name: file.name,
          type: file.type,
          fichierData: file  // the actual File object is a Blob
        };
        
        this.fileService.uploadFile(fileData).subscribe(
          response => {
            console.log('Diploma file uploaded successfully:', response);
            alert('Diploma file uploaded successfully!');
          },
        );
      });
    }
  
    // Upload certificate files
    if (this.certificateFilesSelected.length > 0) {
      this.certificateFilesSelected.forEach(file => {
        const fileData: FileData = {
          id: 0, // or generate an id if needed
          name: file.name,
          type: file.type,
          fichierData: file
        };
  
        this.fileService.uploadFile(fileData).subscribe(
          response => {
            console.log('Certificate file uploaded successfully:', response);
            alert('Certificate file uploaded successfully!');
          },
          error => {
            console.error('Error uploading certificate file:', error);
            alert('Error uploading certificate file.');
          }
        );
      });
    }
  }
  
}