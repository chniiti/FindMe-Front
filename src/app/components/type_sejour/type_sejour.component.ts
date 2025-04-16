import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-type_sejour',
  templateUrl: './type_sejour.component.html',
  styleUrls: ['./type_sejour.component.scss']
})
export class TypeSejourComponent {
  @Input() type!: string;
  @Input() text: string | undefined;

  @Input() externalFiles: File[] = [];

  @Output() filesAdded = new EventEmitter<File[]>();      // Emits newly selected files
  @Output() fileRemoved = new EventEmitter<number>();     // Emits index of file to remove
  @Output() uploadClicked = new EventEmitter<void>();     // Emits when upload button clicked

  uploadSuccess: boolean = false;

  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    const fileArray: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.isValidFileType(file)) {
        fileArray.push(file);
      } else {
        alert('Please select PDF files only.');
        event.target.value = ''; // Reset input
        return;
      }
    }

    this.filesAdded.emit(fileArray);
    event.target.value = '';
  }

  isValidFileType(file: File): boolean {
    return file.type === 'application/pdf';
  }

  removeFile(index: number): void {
    this.fileRemoved.emit(index);
  }

  onUpload(): void {
    if (!this.externalFiles || this.externalFiles.length === 0) {
      alert('Veuillez sélectionner au moins un fichier avant de télécharger.');
      return;
    }
    else{
        this.uploadSuccess = true;
    }
    this.uploadClicked.emit();
  }
}
