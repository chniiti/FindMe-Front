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

  @Output() filesAdded = new EventEmitter<File[]>();
  @Output() fileRemoved = new EventEmitter<number>();
  @Output() uploadClicked = new EventEmitter<void>();

  popupMessage: string = '';
  popupType: 'success' | 'error' | '' = '';

  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    const fileArray: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.isValidFileType(file)) {
        fileArray.push(file);
      } else {
        this.showPopup("Veuillez sélectionner uniquement des fichiers PDF.", 'error');
        event.target.value = '';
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
      this.showPopup("Veuillez sélectionner au moins un fichier avant d'importer.", 'error');
      return;
    }

    this.uploadClicked.emit();
    this.showPopup("Documents importés avec succès !", 'success');
  }

  private showPopup(message: string, type: 'success' | 'error') {
    this.popupMessage = message;
    this.popupType = type;

    setTimeout(() => {
      this.popupMessage = '';
      this.popupType = '';
    }, 2000);
  }
}
