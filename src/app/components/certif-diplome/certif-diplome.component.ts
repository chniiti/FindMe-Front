import { Component } from '@angular/core';

@Component({
  selector: 'app-certif-diplome',
  templateUrl: './certif-diplome.component.html',
  styleUrl: './certif-diplome.component.scss'
})
export class CertifDiplomeComponent {

  diplomaFilesSelected: File[] = [];
  certificateFilesSelected: File[] = [];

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
}